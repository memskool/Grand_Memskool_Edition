import { Checkbox } from "@/components/ui/checkbox";
import type { AccountType } from "@/features/auth/account-types";

/**
 * Signup consent: Terms + Privacy (with the under-18 parent/guardian condition), and
 * for schools the attestation that they hold parent/guardian consent for students.
 */
export function LegalConsent({
  role,
  termsAccepted,
  onTermsChange,
  schoolConsent,
  onSchoolConsentChange,
  idPrefix = "consent",
}: {
  role: AccountType;
  termsAccepted: boolean;
  onTermsChange: (value: boolean) => void;
  schoolConsent: boolean;
  onSchoolConsentChange: (value: boolean) => void;
  idPrefix?: string;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-border bg-muted/30 p-3">
      <label htmlFor={`${idPrefix}-terms`} className="flex cursor-pointer items-start gap-3">
        <Checkbox
          id={`${idPrefix}-terms`}
          checked={termsAccepted}
          onCheckedChange={(v) => onTermsChange(v === true)}
          className="mt-0.5"
        />
        <span className="text-xs leading-relaxed text-muted-foreground">
          I agree to the{" "}
          <a href="/terms" target="_blank" className="font-medium text-foreground underline">
            Terms of Use
          </a>{" "}
          and{" "}
          <a href="/privacy" target="_blank" className="font-medium text-foreground underline">
            Privacy Policy
          </a>
          .{" "}
          {role === "student"
            ? "I am 18 or older, or my parent or guardian has agreed to me using Memskool."
            : role === "institution"
              ? "I am authorised to register this school."
              : "I am 18 or older."}
        </span>
      </label>
      {role === "institution" ? (
        <label htmlFor={`${idPrefix}-school`} className="flex cursor-pointer items-start gap-3">
          <Checkbox
            id={`${idPrefix}-school`}
            checked={schoolConsent}
            onCheckedChange={(v) => onSchoolConsentChange(v === true)}
            className="mt-0.5"
          />
          <span className="text-xs leading-relaxed text-muted-foreground">
            The school will have the consent of a parent or guardian for every student under 18 it
            adds, and will handle student data as the{" "}
            <a
              href="/terms#schools"
              target="_blank"
              className="font-medium text-foreground underline"
            >
              terms for schools
            </a>{" "}
            require.
          </span>
        </label>
      ) : null}
    </div>
  );
}

/** Returns an error message, or null when the needed boxes are ticked. */
export function consentError(role: AccountType, terms: boolean, school: boolean): string | null {
  if (!terms) return "Please agree to the Terms of Use and Privacy Policy to continue.";
  if (role === "institution" && !school) {
    return "Please confirm the school will hold parent or guardian consent for its students.";
  }
  return null;
}
