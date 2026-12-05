import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Loader2, RefreshCw, Unplug, Youtube } from "lucide-react";
import { toast } from "sonner";
import { Panel } from "@/components/app/primitives";
import { Button } from "@/components/ui/button";
import { authErrorMessage } from "@/lib/errors/auth-errors";
import {
  beginYoutubeConnect,
  loadYoutubeStatus,
  removeYoutubeConnection,
  testYoutubeConnection,
} from "@/features/youtube/youtube.functions";
import type { YoutubeStatus } from "@/features/youtube/youtube.server";

const KEY = ["youtube-status"];

const CALLBACK_ERRORS: Record<string, string> = {
  denied: "YouTube access was not granted.",
  expired: "That sign-in took too long. Try connecting again.",
  invalid_state: "That sign-in link was already used. Try connecting again.",
  missing_state: "That sign-in link was incomplete. Try connecting again.",
  no_channel:
    "That Google account has no YouTube channel. Pick the account that owns the Memskool channel.",
  token:
    "Google did not return access. Remove Memskool under your Google account's third-party access, then connect again.",
  not_configured: "YouTube is not set up on the server yet.",
};

/** Platform operator: connect Memskool's own YouTube channel (uploads build on this). */
export function YoutubeChannelPanel() {
  const qc = useQueryClient();
  const status = useQuery({
    queryKey: KEY,
    queryFn: async () => (await loadYoutubeStatus()) as YoutubeStatus,
  });

  // Result of the Google redirect: /home-admin?youtube=connected | error:<reason>
  useEffect(() => {
    const url = new URL(window.location.href);
    const result = url.searchParams.get("youtube");
    if (!result) return;
    if (result === "connected") toast.success("YouTube channel connected");
    else {
      const reason = result.replace(/^error:/, "");
      toast.error(CALLBACK_ERRORS[reason] ?? "Could not connect YouTube. Try again.");
    }
    url.searchParams.delete("youtube");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    void qc.invalidateQueries({ queryKey: KEY });
  }, [qc]);

  const connect = useMutation({
    mutationFn: async () => (await beginYoutubeConnect()) as { url: string },
    onSuccess: ({ url }) => window.location.assign(url),
    onError: (error) => toast.error(authErrorMessage(error)),
  });
  const test = useMutation({
    mutationFn: async () => (await testYoutubeConnection()) as YoutubeStatus,
    onSuccess: (next) => {
      qc.setQueryData(KEY, next);
      toast.success("YouTube connection works");
    },
    onError: (error) => {
      toast.error(authErrorMessage(error));
      void qc.invalidateQueries({ queryKey: KEY });
    },
  });
  const disconnect = useMutation({
    mutationFn: async () => removeYoutubeConnection(),
    onSuccess: () => {
      toast.success("YouTube disconnected");
      void qc.invalidateQueries({ queryKey: KEY });
    },
    onError: (error) => toast.error(authErrorMessage(error)),
  });

  const s = status.data;
  const busy = connect.isPending || test.isPending || disconnect.isPending;

  return (
    <Panel
      title="YouTube channel"
      description="Memskool's channel for hosting Home videos"
      className="mb-6"
    >
      {status.isLoading ? (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Checking connection…
        </p>
      ) : status.isError ? (
        <p className="text-sm text-destructive">{authErrorMessage(status.error)}</p>
      ) : !s?.configured ? (
        <p className="text-sm text-muted-foreground">
          Not set up on the server yet: add <code>YOUTUBE_CLIENT_ID</code> and{" "}
          <code>YOUTUBE_CLIENT_SECRET</code> in Vercel, then redeploy.
        </p>
      ) : s.channel ? (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {s.channel.thumbnail ? (
              <img
                src={s.channel.thumbnail}
                alt=""
                className="size-12 shrink-0 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
                <Youtube className="size-6" />
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate font-semibold">{s.channel.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {s.channel.handle ?? s.channel.id}
                {" · "}
                {s.needsReconnect ? (
                  <span className="font-medium text-destructive">Needs reconnecting</span>
                ) : (
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">
                    Connected
                  </span>
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {s.needsReconnect ? (
              <Button size="sm" disabled={busy} onClick={() => connect.mutate()}>
                Reconnect
              </Button>
            ) : (
              <Button size="sm" variant="outline" disabled={busy} onClick={() => test.mutate()}>
                <RefreshCw className="size-4" /> Test
              </Button>
            )}
            <Button size="sm" variant="outline" asChild>
              <a href={s.channel.url} target="_blank" rel="noreferrer">
                <ExternalLink className="size-4" /> Open
              </a>
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={busy}
              onClick={() => {
                if (window.confirm("Disconnect the Memskool YouTube channel?")) disconnect.mutate();
              }}
            >
              <Unplug className="size-4" /> Disconnect
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Sign in with the Google account that owns the Memskool YouTube channel.
          </p>
          <Button disabled={busy} onClick={() => connect.mutate()}>
            {connect.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Youtube className="size-4" />
            )}
            Connect YouTube
          </Button>
        </div>
      )}
    </Panel>
  );
}
