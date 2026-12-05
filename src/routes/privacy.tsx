import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/app/PublicLayout";

export const Route = createFileRoute("/privacy")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Privacy — Memskool" },
      {
        name: "description",
        content: "How Memskool handles account, school, and learning data.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PublicLayout>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Privacy</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated 5 December 2026. This is a product notice, not legal advice.
      </p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-foreground">
        <p>
          Memskool is a school workspace. We store the information needed to run accounts, classes,
          assessments, live lessons, and school administration.
        </p>
        <h2 className="font-display text-lg font-semibold">What we store</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Account details you provide (name, email, role, optional phone and photo).</li>
          <li>School membership, classes, attendance, assignments, and assessment attempts.</li>
          <li>
            Files you upload to lockers, lessons, or submissions (size and type limits apply).
          </li>
          <li>Messages you send inside the product, and in-app notifications.</li>
          <li>AI Tutor prompts and replies for your own conversations, plus usage counters.</li>
          <li>
            Short educational videos you submit to Home, with their title, description, subject and
            review status.
          </li>
        </ul>
        <h2 className="font-display text-lg font-semibold">Who can see school data</h2>
        <p className="text-muted-foreground">
          Access is limited by school and role. Students see their own work. Teachers and school
          administrators see records for their school. Parents see only children a school
          administrator has linked, and only released assessment scores. Platform operators cannot
          browse another school’s classrooms or marks from the superadmin dashboard.
        </p>
        <h2 className="font-display text-lg font-semibold">Processors</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Google Firebase (Authentication, Firestore, Storage, optional Analytics and Cloud
            Messaging).
          </li>
          <li>Crane5 for the AI Tutor when that service is configured.</li>
          <li>LiveKit for live classroom audio and video when that service is configured.</li>
          <li>Flutterwave for marketplace payments when that service is configured.</li>
          <li>Supabase Storage for uploaded files, when it is selected as the file store.</li>
          <li>
            YouTube (Google) for hosting and playing approved Home videos, as described below.
          </li>
        </ul>
        <h2 id="youtube" className="font-display text-lg font-semibold">
          YouTube and Google API Services
        </h2>
        <p className="text-muted-foreground">
          Memskool uses the YouTube API Services to publish approved Home videos to Memskool’s own
          YouTube channel and to play them on memskool.com. By watching these videos or submitting a
          Home video you are also bound by the{" "}
          <a
            className="underline underline-offset-2 hover:text-foreground"
            href="https://www.youtube.com/t/terms"
            target="_blank"
            rel="noreferrer"
          >
            YouTube Terms of Service
          </a>
          , and Google’s handling of data is described in the{" "}
          <a
            className="underline underline-offset-2 hover:text-foreground"
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
          >
            Google Privacy Policy
          </a>
          .
        </p>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <span className="font-medium text-foreground">Who grants access.</span> Only the
            Memskool platform operator account that owns the Memskool channel connects YouTube.
            Students, parents, teachers and schools are never asked to sign in to YouTube or give
            Memskool access to their own YouTube or Google accounts.
          </li>
          <li>
            <span className="font-medium text-foreground">What we access.</span> For Memskool’s
            channel only: the channel’s ID, name, handle and picture, and the videos Memskool
            uploads, including their upload, processing and privacy status.
          </li>
          <li>
            <span className="font-medium text-foreground">How we use it.</span> To upload videos
            that a Memskool operator has approved (as unlisted videos), to check their status, to
            keep them unlisted, and to delete them from YouTube when they are removed from Memskool.
            We do not use YouTube data for advertising, sell it, or share it with anyone else.
          </li>
          <li>
            <span className="font-medium text-foreground">How we store it.</span> The access token
            for the channel is kept only on Memskool’s servers in a store that no browser can read.
            YouTube video IDs and statuses are saved with the matching Home video.
          </li>
          <li>
            <span className="font-medium text-foreground">Deletion and revoking access.</span>{" "}
            Disconnecting YouTube in Memskool revokes the token and deletes it. Access can also be
            removed at any time from the Google account’s{" "}
            <a
              className="underline underline-offset-2 hover:text-foreground"
              href="https://security.google.com/settings/security/permissions"
              target="_blank"
              rel="noreferrer"
            >
              security settings
            </a>
            . When a Home video is taken down, its YouTube copy is deleted. To ask us to delete a
            video or any related data, email memskool@gmail.com.
          </li>
          <li>
            <span className="font-medium text-foreground">Playback.</span> Approved videos play in
            YouTube’s privacy-enhanced embedded player (youtube-nocookie.com). YouTube may collect
            viewing information under its own policies when a video plays.
          </li>
        </ul>
        <p className="text-muted-foreground">
          Memskool’s use and transfer of information received from Google APIs follows the{" "}
          <a
            className="underline underline-offset-2 hover:text-foreground"
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
        <h2 className="font-display text-lg font-semibold">Analytics</h2>
        <p className="text-muted-foreground">
          If a Firebase measurement ID is configured, Memskool may record a small set of product
          events (workspace open, assessment submitted, classroom join). Events do not include
          lesson text, answers, or email addresses.
        </p>
        <h2 className="font-display text-lg font-semibold">Contact</h2>
        <p className="text-muted-foreground">
          Questions:{" "}
          <a className="underline-offset-2 hover:underline" href="mailto:memskool@gmail.com">
            memskool@gmail.com
          </a>
          .
        </p>
      </div>
    </PublicLayout>
  );
}
