import "@tanstack/react-start/server-only";
import { adminDb } from "@/lib/firebase/admin.server";
import {
  adminCreate,
  adminDelete,
  adminGetById,
  adminSet,
  adminUpdate,
} from "@/lib/firebase/admin-repo";
import { COLLECTIONS } from "@/lib/firebase/collections";
import { toClientJson } from "@/lib/firebase/plain-data";
import type { AppRole } from "@/types/roles";

/**
 * Self-service data rights (Privacy Policy §Your rights; Uganda DPPA access + erasure).
 *
 * Export: everything keyed to the person, as JSON.
 * Delete: personal-only data is erased, the sign-in is removed, and the profile becomes a
 * tombstone. School records (attendance, marks, submissions) belong to the school and are
 * kept; payment records are kept for tax law. Both are stated in the Privacy Policy.
 */

type Source = { collection: string; field: string; label: string };

const PER_SOURCE_LIMIT = 1000;

/** Collections queried by the field that names the person. */
const SOURCES: Source[] = [
  { collection: COLLECTIONS.schoolMembers, field: "user_id", label: "school_memberships" },
  { collection: COLLECTIONS.classEnrollments, field: "student_id", label: "class_enrollments" },
  { collection: COLLECTIONS.attendance, field: "student_id", label: "attendance" },
  { collection: COLLECTIONS.submissions, field: "student_id", label: "assignment_submissions" },
  {
    collection: COLLECTIONS.assessmentSubmissions,
    field: "student_id",
    label: "assessment_submissions",
  },
  { collection: COLLECTIONS.missedWork, field: "student_id", label: "missed_work" },
  {
    collection: COLLECTIONS.disciplinaryActions,
    field: "student_id",
    label: "disciplinary_records",
  },
  {
    collection: COLLECTIONS.classroomParticipants,
    field: "user_id",
    label: "live_class_attendance",
  },
  { collection: COLLECTIONS.lockerFolders, field: "owner_id", label: "locker_folders" },
  { collection: COLLECTIONS.lockerItems, field: "owner_id", label: "locker_items" },
  { collection: COLLECTIONS.conversationMembers, field: "user_id", label: "conversations" },
  { collection: COLLECTIONS.messages, field: "sender_id", label: "messages_sent" },
  { collection: COLLECTIONS.notifications, field: "user_id", label: "notifications" },
  {
    collection: COLLECTIONS.notificationPreferences,
    field: "user_id",
    label: "notification_preferences",
  },
  { collection: COLLECTIONS.studyReminders, field: "user_id", label: "study_reminders" },
  { collection: COLLECTIONS.parentStudents, field: "parent_id", label: "children_linked" },
  { collection: COLLECTIONS.parentStudents, field: "student_id", label: "parents_linked" },
  { collection: COLLECTIONS.schoolApplications, field: "student_id", label: "school_applications" },
  { collection: COLLECTIONS.orders, field: "buyer_id", label: "orders" },
  { collection: COLLECTIONS.aiConversations, field: "owner_id", label: "ai_conversations" },
  { collection: COLLECTIONS.aiMessages, field: "owner_id", label: "ai_messages" },
  { collection: COLLECTIONS.aiLearningMemory, field: "owner_id", label: "ai_learning_notes" },
  { collection: COLLECTIONS.learningProfiles, field: "student_id", label: "learning_profiles" },
  { collection: COLLECTIONS.aiInsights, field: "user_id", label: "ai_insights" },
  { collection: COLLECTIONS.goldClasses, field: "tutor_id", label: "gold_classes_taught" },
  { collection: COLLECTIONS.goldEnrolments, field: "learner_id", label: "gold_enrolments" },
  { collection: COLLECTIONS.goldReviews, field: "learner_id", label: "gold_reviews_written" },
  { collection: COLLECTIONS.homeVideos, field: "creator_id", label: "home_videos" },
  { collection: COLLECTIONS.fcmTokens, field: "user_id", label: "push_devices" },
];

/** Never included in an export, even inside the person's own records. */
const REDACT = new Set(["token", "refresh_token", "password", "answer_key"]);

function redact(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = REDACT.has(k) ? "[removed]" : redact(v);
    }
    return out;
  }
  return value;
}

async function rowsFor(source: Source, uid: string) {
  const snap = await adminDb()
    .collection(source.collection)
    .where(source.field, "==", uid)
    .limit(PER_SOURCE_LIMIT)
    .get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function exportMyData(input: {
  userId: string;
  email: string | null;
}): Promise<string> {
  const { adminAuth } = await import("@/lib/firebase/admin.server");
  const authUser = await adminAuth()
    .getUser(input.userId)
    .catch(() => null);

  const [profile, tutor, interests] = await Promise.all([
    adminGetById(COLLECTIONS.users, input.userId),
    adminGetById(COLLECTIONS.goldTutors, input.userId),
    adminGetById(COLLECTIONS.homeInterests, input.userId),
  ]);

  const records: Record<string, unknown[]> = {};
  const results = await Promise.allSettled(SOURCES.map((s) => rowsFor(s, input.userId)));
  results.forEach((result, i) => {
    const label = SOURCES[i]!.label;
    if (result.status === "fulfilled" && result.value.length) records[label] = result.value;
  });

  // Returned as a ready-to-save JSON string (plain, serialisable, no Firestore types).
  return JSON.stringify(
    redact(
      toClientJson({
        format: "memskool-data-export/1",
        generated_at: new Date().toISOString(),
        notice:
          "This file contains the personal data Memskool holds about your account. School records are controlled by your school. Questions: memskool@gmail.com",
        account: {
          user_id: input.userId,
          email: authUser?.email ?? input.email,
          email_verified: authUser?.emailVerified ?? null,
          sign_in_methods: authUser?.providerData.map((p) => p.providerId) ?? [],
          created_at: authUser?.metadata.creationTime ?? null,
          last_sign_in_at: authUser?.metadata.lastSignInTime ?? null,
        },
        profile,
        gold_tutor_profile: tutor,
        home_interests: interests,
        records,
      }),
    ),
    null,
    2,
  );
}

export type DeletionBlocker = { blocked: true; reason: string } | { blocked: false };

/** Situations where deleting would harm others; the person is told what to do instead. */
export async function deletionBlocker(input: {
  userId: string;
  role: AppRole;
}): Promise<DeletionBlocker> {
  if (input.role === "superadmin") {
    return {
      blocked: true,
      reason: "Platform operator accounts cannot be deleted here. Ask another operator.",
    };
  }
  const owned = await adminDb()
    .collection(COLLECTIONS.schools)
    .where("owner_id", "==", input.userId)
    .limit(1)
    .get();
  const ownsById = await adminGetById(COLLECTIONS.schools, input.userId);
  if (!owned.empty || ownsById) {
    return {
      blocked: true,
      reason:
        "You own a school on Memskool. Its records belong to the school, so email memskool@gmail.com to transfer ownership or close the school first.",
    };
  }
  const classes = await adminDb()
    .collection(COLLECTIONS.goldClasses)
    .where("tutor_id", "==", input.userId)
    .limit(100)
    .get();
  // Filtered here rather than in the query, so no composite index is needed.
  if (
    classes.docs.some(
      (d) => d.get("status") === "published" && Number(d.get("enrolled_count") ?? 0) > 0,
    )
  ) {
    return {
      blocked: true,
      reason:
        "Learners are enrolled in your Gold classes. Finish or cancel those classes first so nobody loses a class they joined.",
    };
  }
  return { blocked: false };
}

async function deleteWhere(collection: string, field: string, uid: string): Promise<number> {
  let total = 0;
  // Batches of 400 until nothing is left (Firestore batch limit is 500).
  for (;;) {
    const snap = await adminDb().collection(collection).where(field, "==", uid).limit(400).get();
    if (snap.empty) return total;
    const batch = adminDb().batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
    total += snap.size;
    if (snap.size < 400) return total;
  }
}

async function deleteFile(path: unknown) {
  if (typeof path !== "string" || !path) return;
  try {
    const { deleteObject } = await import("@/lib/storage-provider.server");
    await deleteObject(path);
  } catch {
    // Best effort: a missing file must not stop the deletion.
  }
}

export async function deleteMyAccount(input: {
  userId: string;
  role: AppRole;
  email: string | null;
  schoolId: string | null;
}): Promise<{ ok: true }> {
  const blocker = await deletionBlocker(input);
  if (blocker.blocked) throw new Error(blocker.reason);
  const uid = input.userId;
  const now = new Date().toISOString();

  // 1. Files the person owns.
  const lockerItems = await adminDb()
    .collection(COLLECTIONS.lockerItems)
    .where("owner_id", "==", uid)
    .get();
  await Promise.all(lockerItems.docs.map((d) => deleteFile(d.get("file_path"))));

  // 2. Home videos: taken down everywhere (incl. the YouTube copy), media deleted.
  const videos = await adminDb()
    .collection(COLLECTIONS.homeVideos)
    .where("creator_id", "==", uid)
    .get();
  if (!videos.empty) {
    const catalog = await import("@/features/home/catalog.server");
    const youtube = await import("@/features/youtube/upload.server");
    for (const v of videos.docs) {
      await youtube.deleteHomeVideoFromYoutube(v.id).catch(() => undefined);
      await Promise.all([
        deleteFile(v.get("storage_path")),
        deleteFile(v.get("thumbnail_path")),
        deleteFile(v.get("caption_path")),
      ]);
      await catalog.forgetPublishedHomeVideo(v.id).catch(() => undefined);
      await catalog.forgetPendingHomeVideo(v.id).catch(() => undefined);
      await adminUpdate(COLLECTIONS.homeVideos, v.id, {
        status: "removed",
        creator_name: "Deleted user",
        title: "Removed video",
        description: "",
        storage_path: "",
        thumbnail_path: null,
        caption_path: null,
        updated_at: now,
      });
    }
  }

  // 3. Personal-only data.
  const personal: Array<[string, string]> = [
    [COLLECTIONS.lockerItems, "owner_id"],
    [COLLECTIONS.lockerFolders, "owner_id"],
    [COLLECTIONS.notifications, "user_id"],
    [COLLECTIONS.notificationPreferences, "user_id"],
    [COLLECTIONS.studyReminders, "user_id"],
    [COLLECTIONS.fcmTokens, "user_id"],
    [COLLECTIONS.aiConversations, "owner_id"],
    [COLLECTIONS.aiMessages, "owner_id"],
    [COLLECTIONS.aiLearningMemory, "owner_id"],
    [COLLECTIONS.learningProfiles, "student_id"],
    [COLLECTIONS.aiInsights, "user_id"],
    [COLLECTIONS.schoolApplications, "student_id"],
    [COLLECTIONS.goldReviews, "learner_id"],
    [COLLECTIONS.conversationMembers, "user_id"],
    [COLLECTIONS.parentStudents, "parent_id"],
  ];
  for (const [collection, field] of personal) {
    await deleteWhere(collection, field, uid).catch((error) =>
      console.error(`[account] delete ${collection} failed`, error),
    );
  }
  await adminDelete(COLLECTIONS.homeInterests, uid).catch(() => undefined);
  await adminDelete(COLLECTIONS.goldTutors, uid).catch(() => undefined);
  if (input.email) {
    const { emailDirectoryId } = await import("@/features/auth/services/session-account.server");
    await adminDelete(COLLECTIONS.userDirectory, emailDirectoryId(input.email)).catch(
      () => undefined,
    );
  }

  // 4. Profile becomes a tombstone. A school member keeps their name so the school's own
  //    records (marks, attendance) still make sense; everyone else becomes "Deleted user".
  const profile = await adminGetById<{ full_name?: string; school_id?: string | null }>(
    COLLECTIONS.users,
    uid,
  );
  const keepName = Boolean(profile?.school_id) && input.role !== "parent";
  await adminSet(
    COLLECTIONS.users,
    uid,
    {
      full_name: keepName ? (profile?.full_name ?? "Former member") : "Deleted user",
      email: null,
      phone: null,
      avatar_url: null,
      student_code: null,
      deleted: true,
      deleted_at: now,
      updated_at: now,
    },
    true,
  );

  // 5. Remove the sign-in itself, last, so a failure above can be retried.
  const { adminAuth } = await import("@/lib/firebase/admin.server");
  await adminAuth().deleteUser(uid);

  await adminCreate(COLLECTIONS.auditLogs, {
    type: "account_deleted",
    actor_id: uid,
    school_id: input.schoolId,
    target_id: uid,
    summary: "Account deleted by its owner",
    created_at: now,
  }).catch(() => undefined);

  return { ok: true };
}
