import { createFileRoute } from "@tanstack/react-router";

/**
 * Google OAuth redirect for connecting the Memskool YouTube channel. Trusts nothing but
 * the one-time `state` that a verified superadmin created in beginYoutubeConnect.
 */
export const Route = createFileRoute("/api/public/youtube/callback")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const back = new URL("/home-admin", url.origin);
        try {
          const { completeYoutubeConnect } = await import("@/features/youtube/youtube.server");
          const result = await completeYoutubeConnect({
            code: url.searchParams.get("code"),
            state: url.searchParams.get("state"),
            error: url.searchParams.get("error"),
          });
          back.searchParams.set("youtube", result.ok ? "connected" : `error:${result.reason}`);
        } catch (error) {
          console.error("[youtube] callback failed", error);
          back.searchParams.set("youtube", "error:server");
        }
        return new Response(null, { status: 302, headers: { Location: back.toString() } });
      },
    },
  },
});
