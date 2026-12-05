import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setAnalyticsAllowed } from "@/lib/firebase/client";
import {
  OPEN_CONSENT_EVENT,
  readConsent,
  writeConsent,
  type AnalyticsConsent,
} from "@/lib/consent";

/**
 * Asks once whether Google Analytics may run. Essential storage (sign-in, preferences,
 * security) is used either way. Re-opened from the footer's "Cookie settings".
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Wait a moment so the banner never competes with the first paint.
    const timer = window.setTimeout(() => {
      if (readConsent() === null) setOpen(true);
    }, 1200);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
    };
  }, []);

  function choose(value: AnalyticsConsent) {
    writeConsent(value);
    void setAnalyticsAllowed(value === "granted");
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-lift)] sm:inset-x-6 sm:bottom-6 sm:p-5 print:hidden"
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex gap-3">
        <span className="mt-0.5 hidden size-9 shrink-0 items-center justify-center rounded-xl bg-secondary sm:flex">
          <Cookie className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold">Cookies on Memskool</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            We use essential storage to keep you signed in and secure. With your permission we also
            use Google Analytics to count visits and improve Memskool. No advertising cookies.{" "}
            <a href="/privacy#cookies" className="font-medium text-foreground underline">
              Learn more
            </a>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => choose("granted")}>
              Accept analytics
            </Button>
            <Button size="sm" variant="outline" onClick={() => choose("denied")}>
              Essential only
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
