import { createFileRoute } from "@tanstack/react-router";
import {
  Bullets,
  Ext,
  LegalDocument,
  Note,
  Sub,
  type LegalSection,
} from "@/components/app/LegalDocument";

const UPDATED = "5 December 2026";
const CONTACT = "memskool@gmail.com";

export const Route = createFileRoute("/terms")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Terms of Use — Memskool" },
      {
        name: "description",
        content:
          "The terms for using Memskool: accounts, schools, students and parents, live classes, assessments, Gold tutoring, Home videos, payments, acceptable use and your rights.",
      },
    ],
  }),
  component: TermsPage,
});

const mail = <Ext href={`mailto:${CONTACT}`}>{CONTACT}</Ext>;

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "About these Terms",
    body: (
      <>
        <p>
          These Terms of Use (“Terms”) are an agreement between you and{" "}
          <strong>Mem-Industries</strong>, which provides Memskool in partnership with{" "}
          <strong>Altrastate Technologies Ltd</strong> (together, “Memskool”, “we”, “us”). They
          cover the Memskool website at memskool.com, the web app and related services (the
          “Service”).
        </p>
        <p>
          By ticking the box to accept them when you create an account, or by using the Service, you
          agree to these Terms and to our <Ext href="/privacy">Privacy Policy</Ext>. Under Uganda’s
          Electronic Transactions Act, 2011, this electronic agreement is as valid as a signed paper
          one. If you do not agree, do not use the Service.
        </p>
        <p>
          If you use Memskool on behalf of a school or organisation, you confirm that you are
          authorised to accept these Terms for it, and “you” includes that school or organisation.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Who can use Memskool",
    body: (
      <>
        <Bullets
          items={[
            <>
              <strong>Adults</strong> (18 and over) can use Memskool on their own behalf.
            </>,
            <>
              <strong>Learners under 18</strong> may use Memskool only with the consent of a parent
              or guardian. For students added by a school, the school obtains that consent. A
              learner using Gold, Home or Dream School independently must have a parent’s or
              guardian’s permission, and the parent or guardian accepts these Terms on the learner’s
              behalf and is responsible for supervising their use.
            </>,
            <>
              <strong>Children under 13</strong> should use Memskool only through their school or
              with an account set up and supervised by a parent or guardian.
            </>,
            <>
              You must not use Memskool if we have suspended or removed you, or if the law prevents
              you.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    body: (
      <>
        <Bullets
          items={[
            "Give accurate information and keep it up to date. Use your real name.",
            "Keep your password secret and do not share your account. You are responsible for what happens under your account.",
            "Tell us at once if you think someone else has used your account.",
            "One person, one account. Do not create accounts for other people without their permission (or, for a child, their parent’s or guardian’s).",
          ]}
        />
        <Sub>Roles and approval</Sub>
        <p>
          Your role (student, parent, teacher or institution) decides what you can see and do. Roles
          and school membership are confirmed by the school and enforced by our systems; you must
          not try to obtain a role you are not entitled to. Teachers may need school approval before
          school tools unlock. Parents cannot link themselves to a student; a school administrator
          makes that link.
        </p>
      </>
    ),
  },
  {
    id: "schools",
    title: "Additional terms for schools",
    body: (
      <>
        <p>
          These terms apply to any school, institution or administrator that registers a school on
          Memskool or adds people to it.
        </p>
        <Sub>Your responsibilities</Sub>
        <Bullets
          items={[
            <>
              <strong>Lawful basis and consent.</strong> You are the data controller for your school
              records. You must have a lawful basis under Uganda’s Data Protection and Privacy Act
              for adding staff, students and parents, and the{" "}
              <strong>consent of a parent or guardian</strong> for every student under 18, and be
              able to show it on request.
            </>,
            <>
              <strong>Accuracy and access.</strong> Keep your school details, staff, class lists and
              parent links accurate, and give access only to people who need it.
            </>,
            <>
              <strong>Your users.</strong> Make sure your staff use Memskool in line with these
              Terms, and tell students and parents how your school uses Memskool.
            </>,
            <>
              <strong>Requests.</strong> Handle requests from students and parents about school
              records (for example, to correct a mark). We will help you.
            </>,
            <>
              <strong>Listings.</strong> Information you publish about your school (fees,
              admissions, description) must be accurate and not misleading.
            </>,
          ]}
        />
        <Sub>What we do for you (data processing terms)</Sub>
        <Bullets
          items={[
            "We process your school records only to provide the Service and on your instructions, and not for any other purpose.",
            "Everyone at Memskool who can access school records is bound by confidentiality.",
            "We keep appropriate technical and organisational security measures in place.",
            <>
              We use the service providers listed in our{" "}
              <Ext href="/privacy#sharing">Privacy Policy</Ext>, under contracts that protect your
              data, and will update that list if it changes.
            </>,
            "We will tell you without undue delay if we become aware of a breach affecting your school records, and help you meet your own notification duties.",
            "We help you respond to data subject requests and regulators.",
            "When you stop using Memskool, we return or delete your school records as agreed with you, unless the law requires us to keep them.",
          ]}
        />
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>Use Memskool only for genuine education. You must not:</p>
        <Bullets
          items={[
            "bully, harass, threaten, groom or exploit anyone, or share sexual, violent, hateful or discriminatory content;",
            "share content that endangers children, or images of students without the consent the law requires;",
            "upload content you do not have the right to share, or that breaks copyright or other laws;",
            "pretend to be someone else, or misrepresent your role, school or qualifications;",
            "share other people’s personal data without permission, or contact learners for anything other than legitimate learning;",
            "cheat, help others cheat, share exam content, or try to change marks outside the school’s marking tools;",
            "hack, probe, overload or disrupt the Service, bypass security or access controls, or access accounts or data that are not yours (this can also be an offence under the Computer Misuse Act);",
            "scrape, copy or resell the Service or its content using automated tools;",
            "send spam, advertising or chain messages, or use Memskool for unrelated business;",
            "upload viruses or harmful code.",
          ]}
        />
        <p>
          We may remove content and suspend accounts that break these rules, and report illegal
          activity, including any risk to a child, to the appropriate authorities.
        </p>
      </>
    ),
  },
  {
    id: "safeguarding",
    title: "Safeguarding and live classes",
    body: (
      <>
        <Bullets
          items={[
            "Teachers and tutors must behave professionally with learners at all times, keep communication to learning matters, and use Memskool (not private channels) for contact with learners they teach through Memskool.",
            "Live classes are for the class or tutoring group they are scheduled for. Do not share join links, record, photograph or stream a live class without the permission of the teacher and, for children, the consent the law requires.",
            "Memskool does not record live classes. Your camera and microphone are only used when you allow them in your browser, and only while you are in the class.",
            "If a host drops out briefly, the class may stay open for a short reconnect window. Attendance is based on when people join and leave.",
            <>
              If you see anything that worries you about a child’s safety, report it in the app or
              email {mail} straight away. If a child is in immediate danger, contact the police or
              child helpline (Sauti 116 in Uganda) first.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "assessments",
    title: "Assessments and school records",
    body: (
      <>
        <p>
          Assignments, timed assessments, marks, gradebooks and report cards are school records
          controlled by the school. Teachers mark and decide results; Memskool provides the tools.
          Timers are kept by our servers, and integrity events (such as the tab being hidden) are
          shown to teachers as context only. They do not fail anyone automatically.
        </p>
        <p>
          If you think a mark or record is wrong, raise it with your teacher or school. Memskool
          does not change school results on its own.
        </p>
      </>
    ),
  },
  {
    id: "content",
    title: "Your content",
    body: (
      <>
        <p>
          You keep ownership of what you create and upload: files, messages, lessons, assessment
          questions, answers, videos and reviews (“your content”). Schools own their school
          materials and records.
        </p>
        <p>
          You give Memskool a non-exclusive, royalty-free, worldwide licence to host, store, copy,
          process, display and share your content <strong>only as needed to run the Service</strong>
          : for example, to show a lesson to your class, deliver a message, publish an approved Home
          video, or make a backup. This licence ends when your content is deleted, except for copies
          kept in backups for a short time or where the law requires us to keep them.
        </p>
        <p>
          You are responsible for your content and confirm that you have the rights to share it. We
          may review, refuse or remove content that breaks these Terms or the law, but we are not
          obliged to monitor everything.
        </p>
      </>
    ),
  },
  {
    id: "home-videos",
    title: "Home videos and YouTube",
    body: (
      <>
        <p>
          When you submit a Home video you confirm that you own it or have permission to share it,
          that it is educational, and that it does not show students who can be identified unless
          their parent or guardian has agreed. Every video is reviewed by a Memskool operator before
          it is published, and we may decline or remove any video.
        </p>
        <p>
          By submitting a Home video you allow Memskool to publish it on memskool.com, where
          published videos are public, and to upload it, as an unlisted video, to Memskool’s YouTube
          channel so it can be played on Memskool. You keep ownership of your video. If a video is
          removed from Memskool, whether by you or by an operator, its YouTube copy is deleted too.
        </p>
        <p>
          Videos played from YouTube are also covered by the{" "}
          <Ext href="https://www.youtube.com/t/terms">YouTube Terms of Service</Ext>. See our{" "}
          <Ext href="/privacy#youtube">Privacy Policy</Ext> for how YouTube data is handled.
        </p>
      </>
    ),
  },
  {
    id: "gold",
    title: "Gold tutoring",
    body: (
      <>
        <p>Gold is a marketplace where approved independent tutors offer classes to learners.</p>
        <Sub>For tutors</Sub>
        <Bullets
          items={[
            "Anyone can apply. Memskool reviews applications and may approve, reject or suspend a tutor profile. Information in your application (qualifications, experience) must be true.",
            "Tutors are independent. You are not an employee, agent or partner of Memskool or of any school, and you are responsible for your own taxes and legal obligations.",
            "You set your class details and price. Deliver the lessons you advertise, start on time, and keep class materials accurate and lawful.",
            "Memskool keeps a platform commission from each paid enrolment. The current rate is shown in Gold and may change; changes apply only to enrolments made after we announce them.",
            "Your earnings are shown as pending until they are settled. Payouts are currently arranged by Memskool and are not paid automatically by the payment provider.",
            "Do not ask learners to pay outside Memskool for Gold classes.",
          ]}
        />
        <Sub>For learners</Sub>
        <Bullets
          items={[
            "Your agreement for a Gold class is with the tutor. Memskool provides the platform, reviews tutors and processes payments, but does not guarantee results.",
            "Paid classes give access once payment is confirmed by our payment provider. While online payments are not yet switched on, paid classes may be offered free of charge for a time.",
            "Reviews must be honest, based on lessons you attended, and follow the acceptable use rules.",
          ]}
        />
      </>
    ),
  },
  {
    id: "marketplace",
    title: "Marketplace and Dream School",
    body: (
      <>
        <Sub>Marketplace</Sub>
        <p>
          Schools and institutions may sell books, resources or services in the Marketplace. The
          seller is responsible for its listing, the item and delivering it. Memskool facilitates
          the listing and payment.
        </p>
        <Sub>Dream School</Sub>
        <p>
          Dream School lets you discover schools and send them applications. Schools provide their
          own listings, fees and admission decisions; Memskool does not guarantee a listing’s
          accuracy or any admission. When you apply, your application and attached documents are
          shared with that school.
        </p>
      </>
    ),
  },
  {
    id: "payments",
    title: "Payments, fees and refunds",
    body: (
      <>
        <Bullets
          items={[
            "Prices are shown before you pay, in the listed currency (usually Uganda shillings, UGX), and include any taxes the seller must charge unless stated otherwise.",
            "Payments are processed by our payment provider (Flutterwave) on its secure page. Memskool does not see or store your card or mobile-money details.",
            "Access to a paid class or item is granted only after the payment provider confirms payment.",
            "Gold classes: cancellations made more than 24 hours before the first lesson can be refunded. If a tutor cancels or does not deliver a class, you can ask for a refund. Contact us and we will review it.",
            "Marketplace items: ask the seller first; if you cannot resolve it, contact us and we will help.",
            "Approved refunds are returned to the original payment method where possible. Payment provider fees may not be refundable where the law allows.",
            "Nothing in these Terms removes any refund right you have under the law.",
          ]}
        />
      </>
    ),
  },
  {
    id: "ai",
    title: "AI Tutor",
    body: (
      <p>
        The AI Tutor is a study aid. It can be wrong, incomplete or out of date. It is not an
        official mark, a teacher, or a source to rely on without checking, and it must not be used
        to cheat. During tests and exams, schools may hide it. Do not share personal information
        about other people in your questions. How AI data is handled is explained in our{" "}
        <Ext href="/privacy#ai">Privacy Policy</Ext>.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Memskool’s rights",
    body: (
      <p>
        The Service, including its software, design, logos, the Memskool name and crest, and our own
        content, belongs to Mem-Industries and its partners and licensors and is protected by
        copyright and trademark law. We give you a personal, non-transferable, revocable right to
        use the Service under these Terms. You must not copy, modify, reverse-engineer or resell it,
        or use our name or logo without written permission. If you send us ideas or feedback, we may
        use them without obligation to you.
      </p>
    ),
  },
  {
    id: "complaints",
    title: "Copyright and content complaints",
    body: (
      <>
        <p>
          If you believe content on Memskool infringes your copyright (including under Uganda’s
          Copyright and Neighbouring Rights Act) or is otherwise unlawful or harmful, use the Report
          button or email {mail} with:
        </p>
        <Bullets
          items={[
            "your name and contact details;",
            "a link to, or description of, the content;",
            "what work or right you believe is infringed, and why;",
            "a statement that the information you give is accurate and that you own the right or are authorised to act for the owner.",
          ]}
        />
        <p>
          We will review the complaint promptly and may remove the content. The person who posted it
          may respond, and we may restore content that was removed by mistake. We remove accounts of
          people who repeatedly infringe.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    body: (
      <p>
        Some features rely on other companies, such as Google (sign-in and YouTube), our live-video,
        email, SMS, storage and payment providers. Their terms may also apply when you use those
        features. Some features only work when the school or Memskool has switched them on.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Availability and changes to the Service",
    body: (
      <p>
        We work to keep Memskool available and secure, but we do not promise it will always be
        uninterrupted or error-free. Live video needs a working internet connection, and we will
        tell you when a feature is not available instead of pretending it works. We may change, add
        or remove features, or pause the Service for maintenance. If we plan to stop a significant
        paid feature, we will give reasonable notice.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and ending your account",
    body: (
      <>
        <p>
          You can stop using Memskool at any time and delete your account yourself in{" "}
          <strong>Settings → Privacy &amp; data</strong>, or by emailing {mail}. School records
          belong to your school and may be kept by it.
        </p>
        <p>
          We may suspend or close an account, or remove content, if you seriously or repeatedly
          break these Terms, if the law requires it, or to protect learners or the Service. Where it
          is safe and lawful, we will tell you why and give you a chance to respond. Sections that
          by their nature should continue (such as content licences already used, payments owed,
          disclaimers, liability and disputes) survive after your account ends.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    body: (
      <p>
        The Service is provided “as is” and “as available”. To the extent the law allows, we do not
        give warranties that it will meet every need, that content from schools, tutors or other
        users is accurate, or that it will lead to particular results. Teachers, schools and tutors
        are responsible for their own teaching, marking and decisions.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limits on our liability",
    body: (
      <>
        <p>To the extent the law allows:</p>
        <Bullets
          items={[
            "we are not liable for indirect or consequential loss, such as loss of profit, opportunity or data you could have backed up, or for events outside our reasonable control (such as power or internet outages);",
            "our total liability to you for any claim about the Service is limited to the amount you paid to Memskool in the 12 months before the claim, or UGX 100,000 if you have not paid anything.",
          ]}
        />
        <Note>
          Nothing in these Terms limits liability for death or personal injury caused by negligence,
          for fraud, or for anything else that cannot be limited by law, and nothing removes rights
          you have as a consumer or data subject.
        </Note>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Your responsibility for misuse",
    body: (
      <p>
        If you break these Terms or the law, or upload content you had no right to share, and this
        causes a claim against Memskool, you agree to cover the reasonable losses and costs that
        result, to the extent the law allows. This does not apply to individual consumers where the
        law does not allow it.
      </p>
    ),
  },
  {
    id: "disputes",
    title: "Governing law and disputes",
    body: (
      <>
        <p>
          These Terms are governed by the laws of the Republic of Uganda. If you have a concern,
          please contact us first at {mail}; most issues can be solved quickly. If we cannot resolve
          it within 30 days, either side may refer it to mediation in Uganda, and if mediation does
          not resolve it, to the courts of Uganda, which will have jurisdiction.
        </p>
        <p>
          If you live outside Uganda, you keep any rights your local law gives you that cannot be
          taken away by agreement.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these Terms",
    body: (
      <p>
        We may update these Terms as Memskool or the law changes. The date at the top shows the
        current version. For important changes we will give at least 14 days’ notice in the app or
        by email before they take effect, unless a change is needed sooner for legal or safety
        reasons. If you keep using Memskool after a change takes effect, the new Terms apply. If you
        do not agree, you can stop using Memskool and close your account.
      </p>
    ),
  },
  {
    id: "general",
    title: "General",
    body: (
      <Bullets
        items={[
          "These Terms and the Privacy Policy are the whole agreement between you and us about the Service.",
          "If any part is found invalid, the rest still applies.",
          "If we do not enforce a right straight away, we can still enforce it later.",
          "You may not transfer your rights under these Terms. We may transfer ours to a successor that continues the Service under these Terms.",
          "We may contact you by email, SMS or in the app, and these count as written notices.",
          "If these Terms are translated, the English version applies if there is any difference.",
        ]}
      />
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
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
    ),
  },
];

function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Terms of Use"
      updated={UPDATED}
      effective={UPDATED}
      intro={
        <p>
          These Terms explain the rules for using Memskool, what you can expect from us, and what we
          expect from you, whether you are a student, parent, teacher, school or tutor.
        </p>
      }
      summary={[
        {
          label: "Use it for learning",
          text: "Memskool is for genuine education. Be respectful, honest and safe, especially with children.",
        },
        {
          label: "Children",
          text: "Under-18s use Memskool with a parent’s or guardian’s consent, usually given through their school.",
        },
        {
          label: "Schools",
          text: "Schools control their records and must hold parent consent for students. We process records only on their instructions.",
        },
        {
          label: "Your content",
          text: "You own what you upload. You let us use it only to run Memskool, including approved Home videos on our YouTube channel.",
        },
        {
          label: "Payments",
          text: "Paid through Flutterwave; access after payment is confirmed. Gold refunds if you cancel more than 24 hours before the first lesson.",
        },
        {
          label: "Law",
          text: "Ugandan law applies. Talk to us first if something goes wrong.",
        },
      ]}
      sections={sections}
    />
  );
}
