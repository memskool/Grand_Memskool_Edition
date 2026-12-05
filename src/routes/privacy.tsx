import { createFileRoute } from "@tanstack/react-router";
import {
  Bullets,
  DataTable,
  Ext,
  LegalDocument,
  Note,
  Sub,
  type LegalSection,
} from "@/components/app/LegalDocument";

const UPDATED = "5 December 2026";
const CONTACT = "memskool@gmail.com";

export const Route = createFileRoute("/privacy")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Privacy Policy — Memskool" },
      {
        name: "description",
        content:
          "How Memskool collects, uses, shares and protects personal data of students, parents, teachers, schools and tutors, and the rights you have under Uganda's Data Protection and Privacy Act.",
      },
    ],
  }),
  component: PrivacyPage,
});

const mail = <Ext href={`mailto:${CONTACT}`}>{CONTACT}</Ext>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          Memskool (memskool.com) is a school platform for Uganda. It is a product of{" "}
          <strong>Mem-Industries</strong>, built and operated in partnership with{" "}
          <strong>Altrastate Technologies Ltd</strong>. In this policy, “Memskool”, “we”, “us” and
          “our” mean Mem-Industries and Altrastate Technologies Ltd acting together to provide the
          service.
        </p>
        <p>
          This policy explains what personal data we collect when you use Memskool, why, who we
          share it with, how long we keep it and the rights you have. It applies to the website, the
          web app and any service that links to this policy.
        </p>
        <Bullets
          items={[
            <>Email: {mail}</>,
            <>
              Phone: <Ext href="tel:+256765179900">+256 765 179 900</Ext>
            </>,
            <>Data protection contact: our Data Protection Officer, reachable at {mail}</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "laws",
    title: "Laws we follow",
    body: (
      <>
        <p>We handle personal data in line with:</p>
        <Bullets
          items={[
            <>
              Uganda’s <strong>Data Protection and Privacy Act, 2019</strong> and the{" "}
              <strong>Data Protection and Privacy Regulations, 2021</strong>, overseen by the
              Personal Data Protection Office (PDPO) under NITA-U;
            </>,
            <>
              the <strong>Children Act</strong> (as amended) and our duty to protect learners;
            </>,
            <>
              the <strong>Electronic Transactions Act, 2011</strong> and the{" "}
              <strong>Computer Misuse Act, 2011</strong> (as amended);
            </>,
            <>
              where they apply to you, other data protection laws such as the EU and UK General Data
              Protection Regulation (GDPR);
            </>,
            <>
              the{" "}
              <Ext href="https://developers.google.com/terms/api-services-user-data-policy">
                Google API Services User Data Policy
              </Ext>{" "}
              and the YouTube API Services terms for our YouTube features.
            </>,
          ]}
        />
        <p>
          We follow the data protection principles of those laws: we collect only what we need, use
          it for clear and lawful purposes, keep it accurate and secure, keep it no longer than
          necessary, and respect your rights.
        </p>
      </>
    ),
  },
  {
    id: "roles",
    title: "Schools and Memskool: who is responsible",
    body: (
      <>
        <p>
          Memskool is used in two ways, and who is responsible for your data depends on which one
          applies.
        </p>
        <Sub>School records</Sub>
        <p>
          When a school uses Memskool, the <strong>school decides</strong> who joins, what classes,
          lessons, assessments, attendance, marks and reports are recorded, and who can see them.
          For these school records the school is the <strong>data controller</strong> and Memskool
          is its <strong>data processor</strong>: we store and process them on the school’s behalf
          and on its instructions. Questions or requests about school records (for example, to
          correct a mark or remove a student) should go to the school first. We will help the school
          respond.
        </p>
        <Sub>Memskool’s own services</Sub>
        <p>
          Memskool is the <strong>data controller</strong> for your account itself, and for the
          services we run directly: Gold tutoring, Home videos, Dream School applications, the
          Marketplace, the AI Tutor, notifications, payments, security and support.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children and students",
    body: (
      <>
        <p>
          Many Memskool users are learners under 18. Uganda’s Data Protection and Privacy Act only
          allows personal data about a child to be collected and processed with the consent of a
          parent or guardian, or where the law otherwise allows it. We take that seriously.
        </p>
        <Bullets
          items={[
            <>
              <strong>Students in a school.</strong> Schools that add students to Memskool must have
              the consent of each student’s parent or guardian (for example, as part of admission)
              and must be able to show it on request. Schools agree to this in our Terms when they
              register.
            </>,
            <>
              <strong>Learners using Memskool independently</strong> (for example, Gold classes,
              Home or Dream School applications). A learner under 18 may only create an account and
              use these features with the permission of a parent or guardian, who should supervise
              their use. Children under 13 should use Memskool only through their school or with a
              parent or guardian setting up and supervising the account.
            </>,
            <>
              <strong>Parents and guardians</strong> can see only children that a school has linked
              to them, and only the results the school releases. A parent cannot link themselves to
              a student.
            </>,
            <>
              We do not sell children’s data, use it for advertising, or build advertising profiles
              of anyone.
            </>,
            <>
              Home videos must not show students who can be identified unless their parent or
              guardian has agreed. Every video is reviewed before it is published.
            </>,
          ]}
        />
        <p>
          If you believe a child’s data has been given to us without the required consent, email{" "}
          {mail}. We will investigate and, where appropriate, delete it.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "What personal data we collect",
    body: (
      <>
        <Sub>Data you give us</Sub>
        <Bullets
          items={[
            <>
              <strong>Account:</strong> name, email address, password (stored only in encrypted,
              hashed form by our authentication provider), role (student, parent, teacher,
              institution), optional phone number and profile photo, and the school you join or
              register.
            </>,
            <>
              <strong>Schools:</strong> school name, School ID, location, contact details,
              description, logo, fees and admissions information, staff and class lists, timetables
              and academic years.
            </>,
            <>
              <strong>Learning and school records:</strong> class membership, lessons, assignments,
              submissions, assessment attempts and answers, marks, gradebook entries, report cards
              and teacher comments, attendance and absence alerts, and missed-work records.
            </>,
            <>
              <strong>Files:</strong> documents, images and videos you upload to your Locker, the
              Library, lessons, submissions, applications or Home.
            </>,
            <>
              <strong>Messages:</strong> messages and announcements you send in Memskool, and in-app
              notifications sent to you.
            </>,
            <>
              <strong>Gold tutoring:</strong> tutor applications (subjects, biography,
              qualifications), classes, lesson schedules, materials, enrolments, attendance, reviews
              and tutor earnings records.
            </>,
            <>
              <strong>Dream School applications:</strong> applicant name, email, phone, class level,
              intended programme, personal statement and any documents you attach.
            </>,
            <>
              <strong>Home videos:</strong> the video, its title, description, subject, level,
              topic, optional captions and thumbnail, and your confirmations about rights and
              consent.
            </>,
            <>
              <strong>AI Tutor:</strong> the questions you ask, the tutor’s replies, and any
              learning notes you choose to save.
            </>,
            <>
              <strong>Purchases:</strong> what you bought or enrolled in, price, and payment status
              and reference. Card and mobile-money details are entered on our payment provider’s
              page; we never see or store them.
            </>,
            <>
              <strong>Support and reports:</strong> what you tell us when you contact us or report
              content.
            </>,
          ]}
        />
        <Sub>Data collected automatically</Sub>
        <Bullets
          items={[
            <>
              <strong>Live class presence:</strong> when you join and leave a live class, used for
              attendance. Audio and video are carried live and are{" "}
              <strong>not recorded or stored</strong>.
            </>,
            <>
              <strong>Assessment integrity events:</strong> during a timed assessment we note events
              such as starting, resuming, the tab being hidden or shown, and submitting. Teachers
              see these as context only; they never fail a student automatically. We do not use
              webcams, screen recording or keystroke monitoring.
            </>,
            <>
              <strong>Usage:</strong> views, likes and saves on Home videos, and a small set of
              product events (for example, opening a workspace or submitting an assessment). These
              events do not include lesson text, answers or email addresses.
            </>,
            <>
              <strong>Device and log data:</strong> IP address, browser and device type, pages
              requested, times and error details, recorded by our hosting and security providers to
              keep the service working and secure.
            </>,
            <>
              <strong>Push notification token:</strong> if you turn on alerts, a token that lets us
              send notifications to that browser.
            </>,
          ]}
        />
        <Sub>Data from others</Sub>
        <Bullets
          items={[
            <>
              <strong>Your school</strong> may add or update your details and school records.
            </>,
            <>
              <strong>Google</strong>, if you sign in with Google: your name, email address and
              profile picture.
            </>,
            <>
              <strong>Our payment provider</strong>: whether a payment succeeded, and its reference.
            </>,
          ]}
        />
        <Note>
          We do not ask for sensitive personal data such as religion, health, ethnicity or biometric
          data, and we ask you not to upload it. If a school needs to record any of it (for example,
          special needs), the school is responsible for having a lawful basis.
        </Note>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use it and why",
    body: (
      <>
        <p>
          We only use personal data where the law allows it. The table shows our main purposes and
          the lawful basis for each.
        </p>
        <DataTable
          head={["Purpose", "Lawful basis"]}
          rows={[
            [
              "Create and run your account; let you sign in; keep you signed in",
              "Performing our agreement with you (the Terms)",
            ],
            [
              "Run school features: classes, lessons, timetables, assessments, marking, gradebook, report cards, attendance, absence alerts to linked parents",
              "Performing our agreement with the school, on the school’s instructions; the school’s legal duties and the consent it holds",
            ],
            [
              "Run Gold, Home, Dream School, Marketplace, Locker, Library, messaging and the AI Tutor",
              "Performing our agreement with you",
            ],
            [
              "Review tutors and Home videos; keep learners safe; handle reports and takedowns",
              "Our legitimate interest in a safe platform; protecting children; legal obligations",
            ],
            [
              "Process payments, refunds and tutor earnings",
              "Performing our agreement; legal obligations (tax and accounting)",
            ],
            [
              "Send service messages by email, SMS and push (verification, password reset, results, alerts)",
              "Performing our agreement; your consent for push alerts",
            ],
            [
              "Measure and improve Memskool; fix errors; keep it fast",
              "Our legitimate interest; your consent where the law requires it",
            ],
            [
              "Prevent fraud, abuse and attacks; keep audit records",
              "Our legitimate interest; legal obligations",
            ],
            ["Comply with the law and answer lawful requests", "Legal obligations"],
          ]}
        />
        <p>
          We do not sell personal data. We do not show advertising in Memskool or use your data to
          build advertising profiles. We will not use your data for a new, unrelated purpose without
          telling you and, where needed, asking for your consent.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "AI features and automated decisions",
    body: (
      <>
        <Bullets
          items={[
            <>
              The <strong>AI Tutor</strong> is a study aid. When you ask it something, we send your
              question, the recent messages in that conversation and a short summary of relevant
              material you are allowed to see (for example, a lesson in your class) to our AI model
              provider to produce an answer. We never send other students’ data, passwords or your
              full files.
            </>,
            <>
              Your AI conversations and saved learning notes are visible only to you. You can delete
              saved notes at any time. Our logs record only technical details (such as timing and
              success), not what you wrote.
            </>,
            <>
              Optional <strong>learning insights</strong> on dashboards summarise your own activity
              (for example, topics to revise). They are suggestions only.
            </>,
            <>
              <strong>No automated decisions with legal or similar effects.</strong> AI is not used
              to mark exams, award grades, decide admissions, approve tutors or suspend accounts.
              Those decisions are made by people: teachers, schools and Memskool operators.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who can see your data",
    body: (
      <>
        <Sub>Inside Memskool</Sub>
        <Bullets
          items={[
            <>
              <strong>Students</strong> see their own work, results their teachers release, and
              their classes.
            </>,
            <>
              <strong>Teachers and school administrators</strong> see records for their own school
              only. Access is enforced by role and school on our servers, not just in the app.
            </>,
            <>
              <strong>Parents and guardians</strong> see only children a school has linked to them,
              and only released results.
            </>,
            <>
              <strong>Gold tutors</strong> see the names of learners enrolled in their classes,
              attendance and reviews. <strong>Schools you apply to</strong> through Dream School see
              your application.
            </>,
            <>
              <strong>Published Home videos</strong> are public, along with the creator’s name and
              school (if any).
            </>,
            <>
              <strong>Messages</strong> are seen by the people in the conversation.
            </>,
            <>
              <strong>Memskool operators</strong> review tutor applications, Home videos and
              reports. They cannot browse another school’s classrooms or marks from the operator
              dashboard. Our staff do not read your messages or records except where needed to
              investigate a reported safety or abuse issue, fix a problem you ask us to fix, or
              comply with the law.
            </>,
          ]}
        />
        <Sub>Service providers (processors)</Sub>
        <p>
          We use trusted providers to run Memskool. They may only use your data to provide their
          service to us, under contracts and security commitments. Some features only use a provider
          when that feature is switched on.
        </p>
        <DataTable
          head={["Provider", "What it does", "Data location"]}
          rows={[
            [
              "Google Firebase (Google LLC)",
              "Sign-in, database, notifications (push), analytics, abuse protection (App Check / reCAPTCHA)",
              "Database in South Africa (Johannesburg); other Google services may process data in other countries, including the USA",
            ],
            ["Vercel Inc.", "Hosting the website and servers", "USA (with a global network)"],
            ["Supabase Inc.", "Storing uploaded files", "Ireland (EU)"],
            [
              "LiveKit Inc.",
              "Carrying live class audio and video in real time (not recorded)",
              "Global network, nearest available region",
            ],
            ["Resend Inc.", "Sending emails (verification, password reset, notices)", "USA"],
            [
              "Africa’s Talking Ltd",
              "Sending SMS notifications",
              "Africa (Kenya and other markets)",
            ],
            ["YouTube (Google LLC)", "Hosting and playing approved Home videos", "Global (Google)"],
            [
              "AI model providers (Crane5 and our AI gateway)",
              "Answering AI Tutor questions; dashboard insights",
              "May be outside Uganda",
            ],
            [
              "Flutterwave",
              "Processing payments (when payments are switched on)",
              "Africa and other countries",
            ],
          ]}
        />
        <Sub>Other sharing</Sub>
        <Bullets
          items={[
            <>
              <strong>With your school</strong>, for school records.
            </>,
            <>
              <strong>For legal reasons</strong>: when required by law or a valid order of a Ugandan
              court or authority, or to protect someone’s safety, prevent fraud or defend legal
              claims.
            </>,
            <>
              <strong>Business changes</strong>: if Memskool is reorganised, merged or sold, data
              may pass to the new owner, who must keep protecting it under this policy. We will tell
              you first.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "transfers",
    title: "Data stored outside Uganda",
    body: (
      <>
        <p>
          Memskool’s database is in South Africa, uploaded files are stored in Ireland, and some
          providers (listed above) process data in the USA and other countries. Uganda’s Data
          Protection and Privacy Act allows personal data to be processed outside Uganda only where
          that country gives adequate protection at least equal to Uganda’s, or where you consent.
        </p>
        <p>
          We choose providers that offer strong security and contractual data protection commitments
          (such as data processing agreements and, where available, standard contractual clauses),
          we send only what each provider needs, and data is encrypted while it travels. By using
          Memskool you agree to this processing outside Uganda. You can ask us for more details at{" "}
          {mail}.
        </p>
      </>
    ),
  },
  {
    id: "youtube",
    title: "YouTube and Google API Services",
    body: (
      <>
        <p>
          Memskool uses the YouTube API Services to publish approved Home videos to Memskool’s own
          YouTube channel and to play them on memskool.com. By watching these videos or submitting a
          Home video you are also bound by the{" "}
          <Ext href="https://www.youtube.com/t/terms">YouTube Terms of Service</Ext>, and Google’s
          handling of data is described in the{" "}
          <Ext href="https://policies.google.com/privacy">Google Privacy Policy</Ext>.
        </p>
        <Bullets
          items={[
            <>
              <strong>Who grants access.</strong> Only the Memskool operator account that owns the
              Memskool channel connects YouTube. Students, parents, teachers and schools are never
              asked to sign in to YouTube or give Memskool access to their own YouTube or Google
              accounts.
            </>,
            <>
              <strong>What we access.</strong> For Memskool’s channel only: the channel’s ID, name,
              handle and picture, and the videos Memskool uploads, including their upload,
              processing and privacy status.
            </>,
            <>
              <strong>How we use it.</strong> To upload videos that a Memskool operator has approved
              (as unlisted videos), check their status, keep them unlisted, and delete them from
              YouTube when they are removed from Memskool. We do not use YouTube data for
              advertising, sell it, or share it with anyone else.
            </>,
            <>
              <strong>How we store it.</strong> The access token for the channel is kept only on
              Memskool’s servers in a store that no browser can read. YouTube video IDs and statuses
              are saved with the matching Home video.
            </>,
            <>
              <strong>Deletion and revoking access.</strong> Disconnecting YouTube in Memskool
              revokes and deletes the token. Access can also be removed at any time from the Google
              account’s{" "}
              <Ext href="https://security.google.com/settings/security/permissions">
                security settings
              </Ext>
              . When a Home video is taken down, its YouTube copy is deleted. To ask us to delete a
              video or related data, email {mail}.
            </>,
            <>
              <strong>Playback.</strong> Approved videos play in YouTube’s privacy-enhanced embedded
              player (youtube-nocookie.com). YouTube may collect viewing information under its own
              policies when a video plays.
            </>,
          ]}
        />
        <p>
          Memskool’s use and transfer of information received from Google APIs follows the{" "}
          <Ext href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </Ext>
          , including the Limited Use requirements.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    body: (
      <>
        <p>Memskool stores a small amount of information in your browser:</p>
        <DataTable
          head={["What", "Why", "Type"]}
          rows={[
            ["Sign-in session (Firebase Auth)", "Keeps you signed in", "Essential"],
            ["Cached profile and school", "Opens your workspace faster", "Essential"],
            [
              "Sign-up progress, exam mode",
              "Remembers where you are during sign-up or a timed assessment (cleared when the tab closes)",
              "Essential",
            ],
            [
              "Theme, sidebar, data-saver choice",
              "Remembers your display and live-class data settings",
              "Preference",
            ],
            [
              "App Check / reCAPTCHA (Google)",
              "Tells real users apart from bots and abuse",
              "Security",
            ],
            [
              "Google Analytics for Firebase",
              "Counts visits and a few product events so we can improve Memskool. Only runs if you choose “Accept analytics”",
              "Analytics (optional)",
            ],
            [
              "YouTube embedded player",
              "Plays approved Home videos (privacy-enhanced mode)",
              "Third party, when a video plays",
            ],
          ]}
        />
        <p>
          When you first visit, we ask whether you accept analytics. Google Analytics does not run
          unless you choose <strong>Accept analytics</strong>. You can change your choice at any
          time from <strong>Cookie settings</strong> at the bottom of every public page, or in{" "}
          <strong>Settings → Privacy &amp; data</strong> when signed in.
        </p>
        <p>
          You can clear or block cookies and site data in your browser settings. Blocking essential
          storage will stop sign-in from working. You can opt out of Google Analytics with Google’s{" "}
          <Ext href="https://tools.google.com/dlpage/gaoptout">opt-out browser add-on</Ext> or by
          blocking analytics in your browser. We do not use advertising cookies.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    body: (
      <>
        <Bullets
          items={[
            <>
              <strong>Account data:</strong> while your account is open. When an account is deleted,
              we delete or anonymise its personal data within 30 days, apart from the exceptions
              below.
            </>,
            <>
              <strong>School records:</strong> for as long as the school uses Memskool and instructs
              us to keep them, so the school can meet its own record-keeping duties. When a school
              leaves, we return or delete its records as agreed with the school.
            </>,
            <>
              <strong>Payments and earnings:</strong> for as long as tax and accounting laws
              require.
            </>,
            <>
              <strong>Home videos:</strong> until they are removed by the creator or by us. Removed
              videos are also deleted from YouTube.
            </>,
            <>
              <strong>Messages, AI conversations and files:</strong> until you or your school delete
              them, or the account is deleted.
            </>,
            <>
              <strong>Security and audit logs:</strong> for as long as needed to keep the service
              secure and to investigate incidents, then deleted.
            </>,
            <>
              <strong>Backups:</strong> deleted data may remain in encrypted backups for a short
              time until those backups are overwritten.
            </>,
          ]}
        />
        <p>
          We may keep data longer where the law requires it, or where it is needed for a legal claim
          or an investigation into abuse.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect data",
    body: (
      <>
        <Bullets
          items={[
            "Data is encrypted in transit (HTTPS) and at rest by our providers.",
            "Access is limited by role and school, and enforced by server-side security rules, not just the app.",
            "Privileged actions (marks, payments, approvals, family links) run only on our servers.",
            "Passwords are never stored by us in readable form; secret keys never reach your browser.",
            "Important actions by operators and administrators are recorded in audit logs.",
            "Live classes use short-lived, room-specific access tokens.",
          ]}
        />
        <p>
          No system is perfectly secure. Please use a strong, unique password and keep it private.
          If we learn of a data breach that affects your personal data, we will notify the Personal
          Data Protection Office and affected users (or their school) as the law requires, and tell
          you what we are doing about it.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Under Uganda’s Data Protection and Privacy Act, and similar laws, you have the right to:
        </p>
        <Bullets
          items={[
            <>
              <strong>Access</strong> the personal data we hold about you and get a copy;
            </>,
            <>
              <strong>Correct</strong> data that is wrong, incomplete or out of date (you can edit
              much of your profile yourself in Settings);
            </>,
            <>
              <strong>Delete</strong> data we no longer have a reason to keep, or{" "}
              <strong>delete your account</strong>;
            </>,
            <>
              <strong>Object to</strong> or ask us to <strong>stop or restrict</strong> processing,
              including for direct marketing;
            </>,
            <>
              <strong>Withdraw consent</strong> where we rely on it (for example, push alerts),
              without affecting what happened before;
            </>,
            <>
              <strong>Not be subject to decisions made only by automated means</strong> that
              significantly affect you;
            </>,
            <>
              <strong>Data portability</strong> where the law gives it;
            </>,
            <>
              <strong>Complain</strong> to the Personal Data Protection Office (
              <Ext href="https://pdpo.go.ug">pdpo.go.ug</Ext>) or the data protection authority
              where you live.
            </>,
          ]}
        />
        <Sub>How to use your rights</Sub>
        <p>
          When signed in, open <strong>Settings → Privacy &amp; data</strong> to{" "}
          <strong>download a copy of your data</strong> or <strong>delete your account</strong>{" "}
          yourself, straight away. Account deletion removes your sign-in and personal data; school
          records stay with your school and payment records are kept as tax law requires. (A school
          owner, or a tutor with learners currently enrolled, is asked to transfer the school or
          finish those classes first.)
        </p>
        <p>
          For anything else, email {mail} from the address on your account, saying what you would
          like. We may need to confirm your identity first. We respond within 30 days and do not
          charge for reasonable requests. For school records, we may pass your request to your
          school, which decides on it. Parents and guardians can make requests for their children.
        </p>
      </>
    ),
  },
  {
    id: "communications",
    title: "Emails, SMS and notifications",
    body: (
      <>
        <p>
          We send service messages you need to use Memskool: sign-up verification, password resets,
          results, assignment and live-class notices, absence alerts to linked parents, and Gold
          enrolment updates. These may arrive by email, SMS, push notification or inside the app.
        </p>
        <p>
          Push notifications are only sent if you turn them on, and you can turn them off in your
          browser settings at any time. We do not send marketing messages without your consent, and
          every marketing message will include a way to stop them.
        </p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Links and third-party services",
    body: (
      <p>
        Memskool may link to other websites (for example, a school’s website or a payment page).
        Their own privacy policies apply when you use them, and we are not responsible for them.
        When you pay, you do so on our payment provider’s page under its terms and privacy policy.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy as Memskool or the law changes. The date at the top shows the
        latest version. If we make important changes, we will tell you in the app or by email before
        they take effect. Earlier versions are available on request.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>For privacy questions, requests or complaints, contact our Data Protection Officer:</p>
        <Bullets
          items={[
            <>Email: {mail}</>,
            <>
              Phone: <Ext href="tel:+256765179900">+256 765 179 900</Ext>
            </>,
            <>
              Technology partner: Altrastate Technologies Ltd,{" "}
              <Ext href="mailto:altrastate@gmail.com">altrastate@gmail.com</Ext>
            </>,
          ]}
        />
        <p>
          If you are not satisfied with our answer, you can complain to the Personal Data Protection
          Office at <Ext href="https://pdpo.go.ug">pdpo.go.ug</Ext>.
        </p>
      </>
    ),
  },
];

function PrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Privacy Policy"
      updated={UPDATED}
      effective={UPDATED}
      intro={
        <p>
          Your privacy matters, especially because many of the people who use Memskool are children.
          This policy explains, in plain language, how we handle personal data and the choices and
          rights you have.
        </p>
      }
      summary={[
        {
          label: "What we collect",
          text: "Account details, school and learning records, files and messages you add, and basic technical data needed to run Memskool.",
        },
        {
          label: "Why",
          text: "To run your school workspace, tutoring, videos and applications, keep everyone safe, and improve the service.",
        },
        {
          label: "Never",
          text: "We do not sell personal data, show ads, or let AI decide marks, admissions or approvals.",
        },
        {
          label: "Children",
          text: "Students under 18 use Memskool with the consent of a parent or guardian, usually given through their school.",
        },
        {
          label: "Where",
          text: "Database in South Africa, files in Ireland, and trusted providers in the USA and elsewhere, under strong safeguards.",
        },
        {
          label: "Your rights",
          text: (
            <>
              Access, correct, delete, object, withdraw consent and complain to the PDPO. Email{" "}
              {mail}.
            </>
          ),
        },
      ]}
      sections={sections}
    />
  );
}
