import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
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
