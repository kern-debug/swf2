// Lightweight className helper – no external dependency
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

// Detect device type from user agent
export function getDeviceType(ua: string): string {
  if (/mobile/i.test(ua)) return "mobile";
  if (/tablet|ipad/i.test(ua)) return "tablet";
  return "desktop";
}

// Detect browser from user agent
export function getBrowser(ua: string): string {
  if (/edg\//i.test(ua)) return "Edge";
  if (/chrome/i.test(ua)) return "Chrome";
  if (/safari/i.test(ua)) return "Safari";
  if (/firefox/i.test(ua)) return "Firefox";
  return "Other";
}

// -----------------------------------------------
// buildBookingUrl
//
// Appends funnel tracking params to a Shore booking
// URL without overwriting Shore's own utm_source.
// Empty values are ignored. URL-safe encoding applied.
//
// Shore links already carry: utm_source=direct-booking-service-link
// We prefix ours with "original_" to avoid collision.
// -----------------------------------------------
export interface TrackingParams {
  original_utm_source?: string;
  original_utm_medium?: string;
  original_utm_campaign?: string;
  original_utm_adset?: string;
  original_utm_ad?: string;
  original_fbclid?: string;
  session_id?: string;
}

export function buildBookingUrl(
  baseUrl: string,
  params: TrackingParams
): string {
  try {
    const url = new URL(baseUrl);
    Object.entries(params).forEach(([key, value]) => {
      if (value) url.searchParams.set(key, value);
    });
    return url.toString();
  } catch {
    // Fallback: return base URL if parsing fails
    return baseUrl;
  }
}
