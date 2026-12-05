import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Loader2, RefreshCw, Upload } from "lucide-react";
import { toast } from "sonner";
import { ListSkeleton, Panel } from "@/components/app/primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { authErrorMessage } from "@/lib/errors/auth-errors";
import {
  loadHomeYoutubeRows,
  loadYoutubeStatus,
  sendHomeVideoToYoutube,
  syncHomeVideoYoutube,
} from "@/features/youtube/youtube.functions";
import type { YoutubeStatus } from "@/features/youtube/youtube.server";
import type { HomeYoutubeRow } from "@/features/youtube/upload.server";
import type { HomeYoutubeStatus } from "@/features/home/types";

const ROWS_KEY = ["home-youtube-rows"];

export function useYoutubeConnected(): boolean {
  const status = useQuery({
    queryKey: ["youtube-status"],
    queryFn: async () => (await loadYoutubeStatus()) as YoutubeStatus,
  });
  return Boolean(status.data?.connected);
}

/** Sends one approved video to the channel (also used right after Approve). */
export function useSendToYoutube() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (videoId: string) =>
      (await sendHomeVideoToYoutube({ data: { videoId } })) as HomeYoutubeRow,
    onSuccess: (row) => {
      if (row.youtube_status === "private_locked") {
        toast.message("Uploaded to YouTube as private", {
          description:
            "Google keeps API uploads private until the audit is approved. Memskool keeps playing it from our storage.",
        });
      } else {
        toast.success("Sent to YouTube — it plays from YouTube once processing finishes");
      }
    },
    onError: (error) => toast.error(authErrorMessage(error)),
    onSettled: () => void qc.invalidateQueries({ queryKey: ROWS_KEY }),
  });
}

const LABEL: Record<HomeYoutubeStatus, { text: string; tone: string }> = {
  uploading: {
    text: "Uploading",
    tone: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300",
  },
  processing: {
    text: "Processing",
    tone: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  },
  ready: {
    text: "On YouTube",
    tone: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  private_locked: {
    text: "Private until audit",
    tone: "bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300",
  },
  failed: { text: "Failed", tone: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300" },
  removed: { text: "Removed", tone: "bg-secondary text-muted-foreground" },
};

export function YoutubeVideosPanel() {
  const qc = useQueryClient();
  const connected = useYoutubeConnected();
  const rows = useQuery({
    queryKey: ROWS_KEY,
    enabled: connected,
    queryFn: async () => (await loadHomeYoutubeRows()) as HomeYoutubeRow[],
  });
  const send = useSendToYoutube();
  const sync = useMutation({
    mutationFn: async (videoId: string) =>
      (await syncHomeVideoYoutube({ data: { videoId } })) as HomeYoutubeRow,
    onSuccess: (row) =>
      toast.success(
        row.youtube_status ? `Status: ${LABEL[row.youtube_status].text}` : "Status refreshed",
      ),
    onError: (error) => toast.error(authErrorMessage(error)),
    onSettled: () => void qc.invalidateQueries({ queryKey: ROWS_KEY }),
  });

  if (!connected) return null;
  const list = rows.data ?? [];

  return (
    <Panel
      title="Approved videos on YouTube"
      description="Approved clips are copied to the channel as unlisted. Memskool switches to YouTube playback once a copy is ready."
      className="mt-6"
    >
      {rows.isLoading ? (
        <ListSkeleton rows={3} />
      ) : list.length === 0 ? (
        <p className="text-sm text-muted-foreground">No approved videos yet.</p>
      ) : (
        <ul className="divide-y divide-border">
          {list.map((row) => {
            const label = row.youtube_status ? LABEL[row.youtube_status] : null;
            const working =
              (send.isPending && send.variables === row.id) ||
              (sync.isPending && sync.variables === row.id);
            const canSend =
              !row.youtube_video_id &&
              (row.youtube_status == null ||
                row.youtube_status === "failed" ||
                row.youtube_status === "removed" ||
                row.youtube_status === "uploading");
            return (
              <li key={row.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{row.title}</p>
                  <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>{row.creator_name}</span>
                    {label ? (
                      <Badge variant="secondary" className={label.tone}>
                        {label.text}
                      </Badge>
                    ) : (
                      <Badge variant="outline">Not sent</Badge>
                    )}
                  </p>
                  {row.youtube_error ? (
                    <p className="mt-1 text-xs text-muted-foreground">{row.youtube_error}</p>
                  ) : null}
                </div>
                <div className="flex flex-wrap gap-2">
                  {canSend ? (
                    <Button size="sm" disabled={working} onClick={() => send.mutate(row.id)}>
                      {working ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Upload className="size-4" />
                      )}
                      {row.youtube_status === "failed" ? "Retry" : "Send"}
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={working || !row.youtube_video_id}
                      onClick={() => sync.mutate(row.id)}
                    >
                      {working ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <RefreshCw className="size-4" />
                      )}
                      Check
                    </Button>
                  )}
                  {row.youtube_video_id ? (
                    <Button size="sm" variant="ghost" asChild>
                      <a
                        href={`https://studio.youtube.com/video/${row.youtube_video_id}/edit`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink className="size-4" /> Studio
                      </a>
                    </Button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
