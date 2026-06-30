"use client";
// =============================================
// Smile White First – Client-side Tracking
// All data is anonymous. No PII collected.
//
// Active events:
//   ViewContent | StartQuiz | AnswerQuestion
//   CompleteQuiz | ViewRecommendation
//   ClickRecommendedBooking | CTA_Click | PageView
//
// NOT used (no such features in funnel):
//   SelectPackage | ClickWhatsApp | LeadStart | LeadSubmit
//
// TODO vor Livegang:
//   - Cookie Consent Banner vor Pixel-Init schalten
//   - Datenschutzerklärung + Impressum verlinken
//
// TODO Danke-Seite (später):
//   - booking_completed Conversion tracken wenn Shore zurück-redirected
//   - Meta Event für echte abgeschlossene Buchung feuern
// =============================================

import {
  metaTrack,
  metaTrackCustom,
  hasMarketingConsent,
} from "@/lib/meta-pixel";
import { buildBookingUrl, type TrackingParams } from "@/lib/utils";
import { type Package } from "@/lib/data";

const SESSION_KEY = "swf_session_id";
const UTM_KEY = "swf_utm";

// -----------------------------------------------
// Session ID – crypto.randomUUID(), no dependency
// -----------------------------------------------
export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
    if (process.env.NODE_ENV === "development") {
      console.log("[SWF] New session created:", id);
    }
  }
  return id;
}

// -----------------------------------------------
// UTM Params
// -----------------------------------------------
export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_adset?: string;
  utm_ad?: string;
  fbclid?: string;
}

export function getUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  return {
    utm_source: p.get("utm_source") ?? undefined,
    utm_medium: p.get("utm_medium") ?? undefined,
    utm_campaign: p.get("utm_campaign") ?? undefined,
    utm_adset: p.get("utm_adset") ?? undefined,
    utm_ad: p.get("utm_ad") ?? undefined,
    fbclid: p.get("fbclid") ?? undefined,
  };
}

export function persistUtmParams(): void {
  if (typeof window === "undefined") return;
  const utm = getUtmParams();
  if (Object.values(utm).some(Boolean)) {
    localStorage.setItem(UTM_KEY, JSON.stringify(utm));
    if (process.env.NODE_ENV === "development") {
      console.log("[SWF] UTM params persisted:", utm);
    }
  }
}

export function getStoredUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(UTM_KEY) ?? "{}");
  } catch {
    return {};
  }
}

// -----------------------------------------------
// Core fetch wrapper (silent fail – never breaks UX)
// -----------------------------------------------
async function post(
  path: string,
  body: Record<string, unknown>
): Promise<void> {
  try {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      if (process.env.NODE_ENV === "development") {
        const errBody = await res.json().catch(() => null);
        console.warn(
          `[SWF] ${path} → HTTP ${res.status}`,
          errBody ?? "(no JSON body)"
        );
      }
      return;
    }

    if (process.env.NODE_ENV === "development") {
      console.log(`[SWF] ${path} → OK`);
    }
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[SWF] Tracking post failed (network):", path, err);
    }
  }
}

// -----------------------------------------------
// Session init (call once on page load)
// -----------------------------------------------
export async function initSession(): Promise<void> {
  const sessionId = getOrCreateSessionId();
  persistUtmParams();
  const utm = getStoredUtmParams();

  await post("/api/session", {
    session_id: sessionId,
    landing_page:
      typeof window !== "undefined" ? window.location.pathname : "",
    referrer: typeof document !== "undefined" ? document.referrer : "",
    first_touch_url:
      typeof window !== "undefined" ? window.location.href : "",
    last_touch_url:
      typeof window !== "undefined" ? window.location.href : "",
    ...utm,
  });
}

// -----------------------------------------------
// trackEvent – Supabase funnel_events
// -----------------------------------------------
export async function trackEvent(
  eventName: string,
  eventData: Record<string, unknown> = {}
): Promise<void> {
  const sessionId = getOrCreateSessionId();
  if (process.env.NODE_ENV === "development") {
    console.log("[SWF] trackEvent →", eventName, eventData);
  }
  await post("/api/track", {
    session_id: sessionId,
    event_name: eventName,
    event_data: eventData,
    page_path:
      typeof window !== "undefined" ? window.location.pathname : "/",
  });
}

// -----------------------------------------------
// trackPageView
// -----------------------------------------------
export async function trackPageView(): Promise<void> {
  await trackEvent("PageView", {
    url: typeof window !== "undefined" ? window.location.href : "",
  });
}

// -----------------------------------------------
// trackConversion – Supabase funnel_conversions
// -----------------------------------------------
export async function trackConversion(
  conversionType: string,
  data: Record<string, unknown> = {}
): Promise<void> {
  const sessionId = getOrCreateSessionId();
  if (process.env.NODE_ENV === "development") {
    console.log("[SWF] trackConversion →", conversionType, data);
  }
  await post("/api/conversion", {
    session_id: sessionId,
    conversion_type: conversionType,
    ...data,
  });
}

// -----------------------------------------------
// saveRecommendation – Supabase funnel_recommendations
// -----------------------------------------------
export async function saveRecommendation(
  recommendedPackage: string,
  quizAnswers: Record<number, string>,
  bookingUrl: string
): Promise<void> {
  const sessionId = getOrCreateSessionId();
  await post("/api/recommendation", {
    session_id: sessionId,
    recommended_package: recommendedPackage,
    quiz_answers: quizAnswers,
    booking_url: bookingUrl,
  });
}

// -----------------------------------------------
// handleBookingClick – CENTRAL booking handler
//
// Call this from every "Jetzt Termin sichern" button.
// Sequence:
//   1. Supabase event
//   2. Supabase conversion
//   3. Meta Pixel Schedule (standard event – most important)
//   4. Meta Pixel custom event
//   5. Wait 300ms for events to fire
//   6. Redirect to Shore URL with UTM passthrough
//
// Never call window.location.href directly in components.
// -----------------------------------------------
export async function handleBookingClick(
  pkg: Package,
  source: string
): Promise<void> {
  const sessionId = getOrCreateSessionId();
  const utm = getStoredUtmParams();

  // Build Shore URL with original UTM params appended
  const trackingParams: TrackingParams = {
    original_utm_source: utm.utm_source,
    original_utm_medium: utm.utm_medium,
    original_utm_campaign: utm.utm_campaign,
    original_utm_adset: utm.utm_adset,
    original_utm_ad: utm.utm_ad,
    original_fbclid: utm.fbclid,
    session_id: sessionId,
  };
  const finalUrl = buildBookingUrl(pkg.bookingUrl, trackingParams);

  if (process.env.NODE_ENV === "development") {
    console.log("[SWF] Booking click →", pkg.name, "| source:", source);
    console.log("[SWF] Shore URL:", finalUrl);
  }

  // 1. Supabase: funnel event
  await trackEvent("ClickRecommendedBooking", {
    package: pkg.key,
    package_name: pkg.name,
    booking_url: finalUrl,
    source,
  });

  // 2. Supabase: conversion
  await trackConversion("booking_clicked", {
    package_name: pkg.name,
    booking_url: finalUrl,
    source,
  });

  // 3. Meta Pixel: Schedule (standard event – primary conversion signal)
  if (hasMarketingConsent()) {
    metaTrack("Schedule", {
      content_name: pkg.name,
      content_category: "Zahnbleaching",
      value: pkg.priceValue,
      currency: "EUR",
    });

    // 4. Meta Pixel: Custom event with more context
    metaTrackCustom("ClickRecommendedBooking", {
      package: pkg.key,
      package_name: pkg.name,
      source,
      session_id: sessionId,
    });
  }

  // 5. Short delay to allow Supabase + Meta events to fire
  //    before browser navigates away. 300ms is imperceptible to users.
  await new Promise((resolve) => setTimeout(resolve, 300));

  // TODO: Add Shore success redirect URL here once available.
  //   shore_redirect_url = "https://smilewhitefirst.de/danke"
  //   This would allow tracking booking_completed via /danke page.

  window.location.href = finalUrl;
}
