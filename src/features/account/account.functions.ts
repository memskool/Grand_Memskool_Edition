import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireFirebaseAuth } from "@/lib/firebase/require-auth";

export const downloadMyData = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .handler(async ({ context }) => {
    const { exportMyData } = await import("./account.server");
    return exportMyData({ userId: context.userId, email: context.email });
  });

export const checkAccountDeletion = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .handler(async ({ context }) => {
    const { deletionBlocker } = await import("./account.server");
    return deletionBlocker({ userId: context.userId, role: context.role });
  });

export const deleteAccount = createServerFn({ method: "POST" })
  .middleware([requireFirebaseAuth])
  .inputValidator((data: unknown) =>
    z.object({ confirmEmail: z.string().trim().max(320) }).parse(data),
  )
  .handler(async ({ data, context }) => {
    // Typed confirmation: the person must enter the email address of the account.
    const expected = (context.email ?? "").trim().toLowerCase();
    if (!expected || data.confirmEmail.toLowerCase() !== expected) {
      throw new Error("Type the email address of this account to confirm.");
    }
    const { deleteMyAccount } = await import("./account.server");
    return deleteMyAccount({
      userId: context.userId,
      role: context.role,
      email: context.email,
      schoolId: context.schoolId,
    });
  });
