"use client";
// =============================================
// Smile White First – Meta Pixel Integration
// Pixel ID: 841920194847844
//
// IMPORTANT – Datenschutz / DSGVO:
//   - Keine personenbezogenen Daten an Meta senden.
//   - Kein Advanced Matching (keine E-Mails, Telefon, Namen).
//   - Kein Gesundheitsdaten-Tracking.
//   - Pixel darf nur geladen werden wenn Marketing-Consent vorliegt.
//
// TODO vor Livegang:
//   1. Cookie-/Consent-Banner implementieren (z. B. Cookiebot, CookieYes,
//      consentmanager.net oder eigene Lösung).
//   2. hasMarketingConsent() mit echtem Consent-Signal verbinden.
//   3. Datenschutzerklärung aktualisieren (Meta Pixel erwähnen).
//   4. Impressum prüfen.
//
// TODO Danke-Seite (später):
//   - Wenn Shore auf /danke redirected: metaTrack("Purchase", {...}) oder
//     metaTrack("CompleteRegistration", {...}) für echte Buchungsbestätigung.
// =============================================

const PIXEL_ID = "841920194847844";

// -----------------------------------------------
// Consent Gate
// DEVELOPMENT: always returns true.
// PRODUCTION: wire up to your consent management platform.
// -----------------------------------------------
export function hasMarketingConsent(): boolean {
  // TODO: Replace with real consent check before go-live.
  // Example: return window.__consentGiven?.marketing === true;
  return true;
}

// TypeScript: extend window with fbq
declare global {
  interface Window {
    fbq?: (
      action: string,
      event: string,
      data?: Record<string, unknown>
    ) => void;
    _fbq?: unknown;
  }
}

// -----------------------------------------------
// initMetaPixel
// The actual pixel base code is injected via <Script> in layout.tsx.
// This function just logs confirmation in development.
// Call once in a useEffect on the page component.
// -----------------------------------------------
export function initMetaPixel(): void {
  if (typeof window === "undefined") return;
  if (!hasMarketingConsent()) {
    if (process.env.NODE_ENV === "development") {
      console.log("[MetaPixel] Skipped – no marketing consent.");
    }
    return;
  }
  if (process.env.NODE_ENV === "development") {
    console.log("[MetaPixel] Ready. Pixel ID:", PIXEL_ID);
  }
}

// -----------------------------------------------
// metaPageView – Standard PageView event
// -----------------------------------------------
export function metaPageView(): void {
  if (typeof window === "undefined" || !window.fbq) return;
  if (!hasMarketingConsent()) return;
  window.fbq("track", "PageView");
  if (process.env.NODE_ENV === "development") {
    console.log("[MetaPixel] track → PageView");
  }
}

// -----------------------------------------------
// metaTrack – Standard Meta events
// e.g. "ViewContent", "Schedule", "CompleteRegistration"
// -----------------------------------------------
export function metaTrack(
  eventName: string,
  eventData?: Record<string, unknown>
): void {
  if (typeof window === "undefined" || !window.fbq) return;
  if (!hasMarketingConsent()) return;
  window.fbq("track", eventName, eventData ?? {});
  if (process.env.NODE_ENV === "development") {
    console.log("[MetaPixel] track →", eventName, eventData ?? {});
  }
}

// -----------------------------------------------
// metaTrackCustom – Custom Meta events
// e.g. "StartQuiz", "AnswerQuestion", "ClickRecommendedBooking"
// -----------------------------------------------
export function metaTrackCustom(
  eventName: string,
  eventData?: Record<string, unknown>
): void {
  if (typeof window === "undefined" || !window.fbq) return;
  if (!hasMarketingConsent()) return;
  window.fbq("trackCustom", eventName, eventData ?? {});
  if (process.env.NODE_ENV === "development") {
    console.log("[MetaPixel] trackCustom →", eventName, eventData ?? {});
  }
}
