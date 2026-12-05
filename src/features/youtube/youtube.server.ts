import { randomBytes } from "node:crypto";
import { adminDelete, adminGetById, adminSet } from "@/lib/firebase/admin-repo";
import { COLLECTIONS } from "@/lib/firebase/repo";

/**
 * Memskool's own YouTube channel, connected once by a platform operator (OAuth, offline
 * access). The refresh token lives only in `platform_secrets/youtube`, a collection the
 * Firestore rules never expose (catch-all deny), and is read through the Admin SDK.
 */

const SECRET_DOC = "youtube";
const STATE_TTL_MS = 10 * 60 * 1000;
// `youtube` covers upload, metadata/privacy updates and reading our own channel.
const SCOPES = ["https://www.googleapis.com/auth/youtube"];
const CALLBACK_PATH = "/api/public/youtube/callback";
const ALLOWED_ORIGINS = [
  "https://www.memskool.com",
  "https://memskool.com",
  "http://localhost:3000",
  "http://localhost:5173",
];

type StoredConnection = {
  refresh_token: string;
  scope: string;
  channel_id: string;
  channel_title: string;
  channel_handle: string | null;
  channel_thumbnail: string | null;
  connected_by: string;
  connected_at: string;
  status: "connected" | "needs_reconnect";
};

export type YoutubeStatus = {
  configured: boolean; // client id/secret present on the server
  connected: boolean;
  needsReconnect: boolean;
  channel: {
    id: string;
    title: string;
    handle: string | null;
    thumbnail: string | null;
    url: string;
  } | null;
  connectedAt: string | null;
};

function oauthClient() {
  const clientId = process.env["YOUTUBE_CLIENT_ID"]?.trim();
  const clientSecret = process.env["YOUTUBE_CLIENT_SECRET"]?.trim();
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

function requireClient() {
  const client = oauthClient();
  if (!client) {
    throw new Error(
      "YouTube is not set up on the server yet. Add YOUTUBE_CLIENT_ID and YOUTUBE_CLIENT_SECRET in Vercel, then redeploy.",
    );
  }
  return client;
}

function redirectUri(origin: string) {
  const safe = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]!;
  return `${safe}${CALLBACK_PATH}`;
}

export async function getYoutubeStatus(): Promise<YoutubeStatus> {
  const configured = oauthClient() !== null;
  const stored = await adminGetById<StoredConnection>(COLLECTIONS.platformSecrets, SECRET_DOC);
  if (!stored?.refresh_token) {
    return {
      configured,
      connected: false,
      needsReconnect: false,
      channel: null,
      connectedAt: null,
    };
  }
  return {
    configured,
    connected: stored.status === "connected",
    needsReconnect: stored.status === "needs_reconnect",
    channel: {
      id: stored.channel_id,
      title: stored.channel_title,
      handle: stored.channel_handle,
      thumbnail: stored.channel_thumbnail,
      url: `https://www.youtube.com/channel/${stored.channel_id}`,
    },
    connectedAt: stored.connected_at,
  };
}

/** Step 1: a verified superadmin asks to connect; we hand back Google's consent URL. */
export async function startYoutubeConnect(input: { userId: string; origin: string }) {
  const { clientId } = requireClient();
  const state = randomBytes(24).toString("hex");
  const uri = redirectUri(input.origin);
  await adminSet(COLLECTIONS.oauthStates, state, {
    purpose: "youtube",
    user_id: input.userId,
    redirect_uri: uri,
    expires_at: new Date(Date.now() + STATE_TTL_MS).toISOString(),
  });
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: uri,
    response_type: "code",
    scope: SCOPES.join(" "),
    access_type: "offline",
    // Always show consent so Google returns a refresh token, even on reconnect.
    prompt: "consent select_account",
    include_granted_scopes: "true",
    state,
  });
  return { url: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}` };
}

type TokenResponse = {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  scope?: string;
  error?: string;
  error_description?: string;
};

async function tokenRequest(body: Record<string, string>): Promise<TokenResponse> {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(body).toString(),
  });
  return (await res.json().catch(() => ({}))) as TokenResponse;
}

type ChannelInfo = {
  id: string;
  title: string;
  handle: string | null;
  thumbnail: string | null;
};

async function fetchOwnChannel(accessToken: string): Promise<ChannelInfo | null> {
  const res = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) return null;
  const json = (await res.json()) as {
    items?: Array<{
      id: string;
      snippet?: {
        title?: string;
        customUrl?: string;
        thumbnails?: Record<string, { url?: string }>;
      };
    }>;
  };
  const item = json.items?.[0];
  if (!item) return null;
  const thumbs = item.snippet?.thumbnails ?? {};
  return {
    id: item.id,
    title: item.snippet?.title ?? "YouTube channel",
    handle: item.snippet?.customUrl ?? null,
    thumbnail: thumbs["medium"]?.url ?? thumbs["default"]?.url ?? null,
  };
}

export type CallbackResult = { ok: true } | { ok: false; reason: string };

/** Step 2: Google redirects back with a code; exchange it and store the refresh token. */
export async function completeYoutubeConnect(input: {
  code: string | null;
  state: string | null;
  error: string | null;
}): Promise<CallbackResult> {
  if (!input.state) return { ok: false, reason: "missing_state" };
  const pending = await adminGetById<{
    purpose: string;
    user_id: string;
    redirect_uri: string;
    expires_at: string;
  }>(COLLECTIONS.oauthStates, input.state);
  // One-time use, whatever happens next.
  if (pending) await adminDelete(COLLECTIONS.oauthStates, input.state);
  if (!pending || pending.purpose !== "youtube") return { ok: false, reason: "invalid_state" };
  if (Date.parse(pending.expires_at) < Date.now()) return { ok: false, reason: "expired" };
  if (input.error)
    return { ok: false, reason: input.error === "access_denied" ? "denied" : "google" };
  if (!input.code) return { ok: false, reason: "missing_code" };

  const client = oauthClient();
  if (!client) return { ok: false, reason: "not_configured" };

  const token = await tokenRequest({
    code: input.code,
    client_id: client.clientId,
    client_secret: client.clientSecret,
    redirect_uri: pending.redirect_uri,
    grant_type: "authorization_code",
  });
  if (!token.access_token || !token.refresh_token) {
    console.error("[youtube] token exchange failed", token.error, token.error_description);
    return { ok: false, reason: "token" };
  }
  const channel = await fetchOwnChannel(token.access_token);
  if (!channel) return { ok: false, reason: "no_channel" };

  const record: StoredConnection = {
    refresh_token: token.refresh_token,
    scope: token.scope ?? SCOPES.join(" "),
    channel_id: channel.id,
    channel_title: channel.title,
    channel_handle: channel.handle,
    channel_thumbnail: channel.thumbnail,
    connected_by: pending.user_id,
    connected_at: new Date().toISOString(),
    status: "connected",
  };
  await adminSet(COLLECTIONS.platformSecrets, SECRET_DOC, record, false);
  await adminSet(COLLECTIONS.auditLogs, `youtube_connect_${Date.now()}`, {
    action: "youtube.connect",
    actor_id: pending.user_id,
    target: channel.id,
    created_at: record.connected_at,
  });
  cachedAccess = null;
  return { ok: true };
}

let cachedAccess: { token: string; expiresAt: number } | null = null;

/** Short-lived access token for API calls (uploads come next). */
export async function getYoutubeAccessToken(): Promise<string> {
  if (cachedAccess && cachedAccess.expiresAt - 60_000 > Date.now()) return cachedAccess.token;
  const client = requireClient();
  const stored = await adminGetById<StoredConnection>(COLLECTIONS.platformSecrets, SECRET_DOC);
  if (!stored?.refresh_token || stored.status !== "connected") {
    throw new Error("The Memskool YouTube channel is not connected.");
  }
  const token = await tokenRequest({
    refresh_token: stored.refresh_token,
    client_id: client.clientId,
    client_secret: client.clientSecret,
    grant_type: "refresh_token",
  });
  if (!token.access_token) {
    if (token.error === "invalid_grant") {
      // Revoked, password change, or a Testing-mode app's 7-day expiry.
      await adminSet(COLLECTIONS.platformSecrets, SECRET_DOC, { status: "needs_reconnect" });
    }
    throw new Error("YouTube access has expired. A platform operator needs to reconnect it.");
  }
  cachedAccess = {
    token: token.access_token,
    expiresAt: Date.now() + (token.expires_in ?? 3600) * 1000,
  };
  return token.access_token;
}

/** Confirms the stored connection still works (used by the "Test" button). */
export async function checkYoutubeConnection(): Promise<YoutubeStatus> {
  const access = await getYoutubeAccessToken();
  const channel = await fetchOwnChannel(access);
  if (channel) {
    await adminSet(COLLECTIONS.platformSecrets, SECRET_DOC, {
      channel_title: channel.title,
      channel_handle: channel.handle,
      channel_thumbnail: channel.thumbnail,
    });
  }
  return getYoutubeStatus();
}

export async function disconnectYoutube(userId: string) {
  const stored = await adminGetById<StoredConnection>(COLLECTIONS.platformSecrets, SECRET_DOC);
  if (stored?.refresh_token) {
    await fetch(
      `https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(stored.refresh_token)}`,
      { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" } },
    ).catch(() => undefined);
  }
  await adminDelete(COLLECTIONS.platformSecrets, SECRET_DOC);
  await adminSet(COLLECTIONS.auditLogs, `youtube_disconnect_${Date.now()}`, {
    action: "youtube.disconnect",
    actor_id: userId,
    target: stored?.channel_id ?? null,
    created_at: new Date().toISOString(),
  });
  cachedAccess = null;
}
