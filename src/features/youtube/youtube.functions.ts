import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireFirebaseAuth } from "@/lib/firebase/require-auth";

function assertOperator(role: string) {
  if (role !== "superadmin") throw new Error("Only platform operators can manage YouTube.");
}

export const loadYoutubeStatus = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .handler(async ({ context }) => {
    assertOperator(context.role);
    const { getYoutubeStatus } = await import("./youtube.server");
    return getYoutubeStatus();
  });

export const beginYoutubeConnect = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .handler(async ({ context }) => {
    assertOperator(context.role);
    const origin = new URL(getRequest().url).origin;
    const { startYoutubeConnect } = await import("./youtube.server");
    return startYoutubeConnect({ userId: context.userId, origin });
  });

export const testYoutubeConnection = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .handler(async ({ context }) => {
    assertOperator(context.role);
    const { checkYoutubeConnection } = await import("./youtube.server");
    return checkYoutubeConnection();
  });

export const removeYoutubeConnection = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .handler(async ({ context }) => {
    assertOperator(context.role);
    const { disconnectYoutube } = await import("./youtube.server");
    await disconnectYoutube(context.userId);
    return { ok: true };
  });

const VideoInput = z.object({ videoId: z.string().min(1).max(128) });

export const loadHomeYoutubeRows = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .handler(async ({ context }) => {
    assertOperator(context.role);
    const { listHomeYoutubeRows } = await import("./upload.server");
    return listHomeYoutubeRows();
  });

export const sendHomeVideoToYoutube = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .inputValidator((data: unknown) => VideoInput.parse(data))
  .handler(async ({ data, context }) => {
    assertOperator(context.role);
    const { sendHomeVideoToYoutube: send } = await import("./upload.server");
    return send({ videoId: data.videoId, actorId: context.userId });
  });

export const syncHomeVideoYoutube = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .inputValidator((data: unknown) => VideoInput.parse(data))
  .handler(async ({ data, context }) => {
    assertOperator(context.role);
    const { syncHomeVideoYoutube: sync } = await import("./upload.server");
    return sync(data.videoId);
  });
