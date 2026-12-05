/**
 * Cookie / analytics consent. Essential storage (sign-in, preferences, security) never
 * needs it; Google Analytics only starts after the visitor chooses "Accept analytics".
 */
export type AnalyticsConsent = "granted" | "denied";

const KEY = "memskool-cookie-consent";
const EVENT = "memskool:consent";
export const OPEN_CONSENT_EVENT = "memskool:open-consent";

export function readConsent(): AnalyticsConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: AnalyticsConsent): void {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    // Storage blocked: the choice lasts for this page view only.
  }
  window.dispatchEvent(new CustomEvent<AnalyticsConsent>(EVENT, { detail: value }));
}

export function onConsentChange(listener: (value: AnalyticsConsent) => void): () => void {
  const handler = (event: Event) => listener((event as CustomEvent<AnalyticsConsent>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

/** Re-open the cookie banner (footer "Cookie settings"). */
export function openConsentSettings(): void {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
