import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { getDeviceType, getBrowser } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      session_id,
      landing_page,
      referrer,
      first_touch_url,
      last_touch_url,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_adset,
      utm_ad,
      fbclid,
    } = body;

    if (!session_id) {
      return NextResponse.json({ error: "session_id required" }, { status: 400 });
    }

    const ua = req.headers.get("user-agent") ?? "";
    const supabase = createServerClient();

    // Upsert: update updated_at + last_touch_url on revisits
    const { error } = await supabase.from("funnel_sessions").upsert(
      {
        session_id,
        landing_page,
        referrer,
        first_touch_url,
        last_touch_url,
        utm_source,
        utm_medium,
        utm_campaign,
        utm_adset,
        utm_ad,
        fbclid,
        device_type: getDeviceType(ua),
        browser: getBrowser(ua),
        // user_agent stored optionally – strip before GDPR audit if needed
        user_agent: ua,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "session_id" }
    );

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/session]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
