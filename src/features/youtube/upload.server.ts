import "@tanstack/react-start/server-only";
import { adminCreate, adminGetById, adminUpdate } from "@/lib/firebase/admin-repo";
import { COLLECTIONS } from "@/lib/firebase/collections";
import type { HomeVideo, HomeYoutubeStatus } from "@/features/home/types";
import { loadHomeVideosByIds, loadPublishedHomeIds } from "@/features/home/catalog.server";
import { getYoutubeAccessToken } from "./youtube.server";

/**
 * Copies an approved Home video from our storage to Memskool's YouTube channel.
 *
 * - Uploaded as *unlisted* (hidden from YouTube search; plays only where embedded/linked).
 * - Google locks uploads from an unaudited API project to *private*. We detect that and keep
 *   playing from our own storage ("private_locked"); a later sync unlocks them once the
 *   audit passes. The player only switches to YouTube when status is "ready".
 */

const API = "https://www.googleapis.com/youtube/v3";
const UPLOAD_API = "https://www.googleapis.com/upload/youtube/v3";
const EDUCATION_CATEGORY = "27";
const SITE = "https://www.memskool.com";

function madeForKids(): boolean {
  return (process.env["YOUTUBE_MADE_FOR_KIDS"] ?? "true").trim().toLowerCase() !== "false";
}

/** YouTube rejects `<` and `>` in titles/descriptions; titles max 100 chars. */
function clean(text: string, max: number): string {
  const out = text.replace(/[<>]/g, "").replace(/\s+\n/g, "\n").trim();
  return out.length > max ? `${out.slice(0, max - 1).trimEnd()}…` : out;
}

function metadataFor(video: HomeVideo) {
  const by = [video.creator_name, video.school_name].filter(Boolean).join(" · ");
  const description = clean(
    [video.description, by ? `By ${by}` : "", `Watch more on Memskool: ${SITE}/home/${video.id}`]
      .filter(Boolean)
      .join("\n\n"),
    4900,
  );
  const tags = ["Memskool", video.subject, video.level, video.topic, video.curriculum]
    .filter((t): t is string => Boolean(t))
    .map((t) => t.replace(/[<>,"]/g, "").slice(0, 30));
  const snippet: Record<string, unknown> = {
    title: clean(video.title || "Memskool lesson", 100) || "Memskool lesson",
    description,
    tags,
    categoryId: EDUCATION_CATEGORY,
  };
  if (/^[a-z]{2}(-[A-Z]{2})?$/.test(video.language ?? "")) {
    snippet["defaultLanguage"] = video.language;
    snippet["defaultAudioLanguage"] = video.language;
  }
  return {
    snippet,
    status: {
      privacyStatus: "unlisted",
      embeddable: true,
      license: "youtube",
      selfDeclaredMadeForKids: madeForKids(),
    },
  };
}

async function googleError(res: Response): Promise<string> {
  const body = (await res.json().catch(() => null)) as {
    error?: { message?: string; errors?: Array<{ reason?: string }> };
  } | null;
  const reason = body?.error?.errors?.[0]?.reason;
  if (reason === "quotaExceeded" || reason === "uploadLimitExceeded") {
    return "YouTube's daily upload limit is reached. Try again tomorrow.";
  }
  if (reason === "youtubeSignupRequired") return "The connected Google account has no channel.";
  return body?.error?.message ?? `YouTube returned ${res.status}.`;
}

async function readStoredBytes(path: string): Promise<{ bytes: ArrayBuffer; type: string }> {
  const { createReadUrl } = await import("@/lib/storage-provider.server");
  const url = await createReadUrl(path, 15 * 60);
  if (!url) throw new Error("The video file could not be read from storage.");
  const res = await fetch(url);
  if (!res.ok) throw new Error(`The video file could not be read from storage (${res.status}).`);
  return {
    bytes: await res.arrayBuffer(),
    type: res.headers.get("content-type") || "video/mp4",
  };
}

type VideoResource = {
  id: string;
  status?: {
    uploadStatus?: string; // uploaded | processed | failed | rejected | deleted
    privacyStatus?: string; // private | unlisted | public
    embeddable?: boolean;
    failureReason?: string;
    rejectionReason?: string;
  };
};

function stateFrom(resource: VideoResource | null): {
  status: HomeYoutubeStatus;
  error: string | null;
} {
  if (!resource) return { status: "failed", error: "The video is no longer on YouTube." };
  const s = resource.status ?? {};
  if (
    s.uploadStatus === "failed" ||
    s.uploadStatus === "rejected" ||
    s.uploadStatus === "deleted"
  ) {
    return {
      status: "failed",
      error: `YouTube ${s.uploadStatus} it${s.failureReason || s.rejectionReason ? ` (${s.failureReason ?? s.rejectionReason})` : ""}.`,
    };
  }
  if (s.privacyStatus === "private") {
    return {
      status: "private_locked",
      error: "Google keeps API uploads private until the YouTube API audit is approved.",
    };
  }
  if (s.uploadStatus !== "processed") return { status: "processing", error: null };
  return { status: "ready", error: null };
}

async function fetchResource(token: string, id: string): Promise<VideoResource | null> {
  const res = await fetch(`${API}/videos?part=status&id=${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(await googleError(res));
  const json = (await res.json()) as { items?: VideoResource[] };
  return json.items?.[0] ?? null;
}

async function saveState(
  videoId: string,
  patch: {
    youtube_video_id?: string | null;
    youtube_status: HomeYoutubeStatus;
    youtube_error: string | null;
  },
) {
  await adminUpdate(COLLECTIONS.homeVideos, videoId, {
    ...patch,
    youtube_synced_at: new Date().toISOString(),
  });
}

export type HomeYoutubeRow = {
  id: string;
  title: string;
  creator_name: string;
  file_size: number;
  youtube_video_id: string | null;
  youtube_status: HomeYoutubeStatus | null;
  youtube_error: string | null;
  youtube_synced_at: string | null;
};

function toRow(video: HomeVideo): HomeYoutubeRow {
  return {
    id: video.id,
    title: video.title,
    creator_name: video.creator_name,
    file_size: video.file_size,
    youtube_video_id: video.youtube_video_id ?? null,
    youtube_status: video.youtube_status ?? null,
    youtube_error: video.youtube_error ?? null,
    youtube_synced_at: video.youtube_synced_at ?? null,
  };
}

/** Upload (or, if already uploaded, re-sync) one published Home video. */
export async function sendHomeVideoToYoutube(input: {
  videoId: string;
  actorId: string;
}): Promise<HomeYoutubeRow> {
  const video = await adminGetById<HomeVideo>(COLLECTIONS.homeVideos, input.videoId);
  if (!video) throw new Error("That video was not found.");
  if (video.status !== "published") throw new Error("Only approved videos go to YouTube.");
  if (video.youtube_video_id) return syncHomeVideoYoutube(input.videoId);
  if (video.youtube_status === "uploading" && video.youtube_synced_at) {
    const age = Date.now() - Date.parse(video.youtube_synced_at);
    if (age < 5 * 60 * 1000) throw new Error("This video is already being sent to YouTube.");
  }

  const token = await getYoutubeAccessToken();
  await saveState(video.id, { youtube_status: "uploading", youtube_error: null });
  try {
    const { bytes, type } = await readStoredBytes(video.storage_path);
    const contentType = type.startsWith("video/") ? type : video.mime_type || "video/mp4";

    // Resumable session: metadata first, then the bytes in one PUT (files are ≤ 50 MB).
    const init = await fetch(
      `${UPLOAD_API}/videos?uploadType=resumable&part=snippet,status&notifySubscribers=false`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json; charset=UTF-8",
          "X-Upload-Content-Type": contentType,
          "X-Upload-Content-Length": String(bytes.byteLength),
        },
        body: JSON.stringify(metadataFor(video)),
      },
    );
    if (!init.ok) throw new Error(await googleError(init));
    const session = init.headers.get("location");
    if (!session) throw new Error("YouTube did not open an upload session.");

    const put = await fetch(session, {
      method: "PUT",
      headers: { "Content-Type": contentType, "Content-Length": String(bytes.byteLength) },
      body: bytes,
    });
    if (!put.ok) throw new Error(await googleError(put));
    const resource = (await put.json()) as VideoResource;

    const state = stateFrom(resource);
    await saveState(video.id, {
      youtube_video_id: resource.id,
      youtube_status: state.status === "ready" ? "processing" : state.status,
      youtube_error: state.error,
    });
    await adminCreate(COLLECTIONS.auditLogs, {
      type: "home_youtube_upload",
      actor_id: input.actorId,
      school_id: null,
      target_id: video.id,
      summary: `Home video sent to YouTube (${resource.id})`,
      created_at: new Date().toISOString(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload to YouTube failed.";
    await saveState(video.id, { youtube_status: "failed", youtube_error: message });
    throw new Error(message);
  }
  const fresh = await adminGetById<HomeVideo>(COLLECTIONS.homeVideos, video.id);
  return toRow(fresh ?? video);
}

/**
 * Refresh one video's YouTube state. If Google locked it to private, try to make it unlisted
 * again — that succeeds once the API audit is approved, which unlocks old uploads too.
 */
export async function syncHomeVideoYoutube(videoId: string): Promise<HomeYoutubeRow> {
  const video = await adminGetById<HomeVideo>(COLLECTIONS.homeVideos, videoId);
  if (!video) throw new Error("That video was not found.");
  if (!video.youtube_video_id) return toRow(video);
  const token = await getYoutubeAccessToken();
  let resource = await fetchResource(token, video.youtube_video_id);

  if (resource?.status?.privacyStatus === "private" && video.status === "published") {
    const res = await fetch(`${API}/videos?part=status`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        id: resource.id,
        status: {
          privacyStatus: "unlisted",
          embeddable: true,
          license: "youtube",
          selfDeclaredMadeForKids: madeForKids(),
        },
      }),
    });
    if (res.ok) resource = await fetchResource(token, video.youtube_video_id);
  }

  const state = stateFrom(resource);
  await saveState(video.id, {
    ...(resource ? {} : { youtube_video_id: null }),
    youtube_status: state.status,
    youtube_error: state.error,
  });
  const fresh = await adminGetById<HomeVideo>(COLLECTIONS.homeVideos, video.id);
  return toRow(fresh ?? video);
}

/** Best effort: a video taken down on Memskool comes off YouTube too. */
export async function deleteHomeVideoFromYoutube(videoId: string): Promise<void> {
  const video = await adminGetById<HomeVideo>(COLLECTIONS.homeVideos, videoId);
  if (!video?.youtube_video_id) return;
  try {
    const token = await getYoutubeAccessToken();
    const res = await fetch(`${API}/videos?id=${encodeURIComponent(video.youtube_video_id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok || res.status === 404) {
      await saveState(video.id, {
        youtube_video_id: null,
        youtube_status: "removed",
        youtube_error: null,
      });
      return;
    }
    await saveState(video.id, {
      youtube_status: video.youtube_status ?? "failed",
      youtube_error: `Could not remove it from YouTube: ${await googleError(res)}`,
    });
  } catch (error) {
    console.error("[youtube] delete failed", error);
  }
}

/** Published videos with their YouTube state, newest first (operator view). */
export async function listHomeYoutubeRows(): Promise<HomeYoutubeRow[]> {
  const ids = await loadPublishedHomeIds();
  const videos = await loadHomeVideosByIds(ids.slice(0, 100));
  return videos
    .filter((v) => v.status === "published")
    .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""))
    .map(toRow);
}
