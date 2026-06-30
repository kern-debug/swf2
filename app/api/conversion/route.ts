import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

// conversion_type values: quiz_completed | recommendation_viewed | booking_clicked
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { session_id, conversion_type, package_name, booking_url, ...rest } = body;

    if (!session_id || !conversion_type) {
      return NextResponse.json(
        { error: "session_id and conversion_type required" },
        { status: 400 }
      );
    }

    const supabase = createServerClient();
    const { error } = await supabase.from("funnel_conversions").insert({
      session_id,
      conversion_type,
      package_name: package_name ?? null,
      booking_url: booking_url ?? null,
      event_data: rest ?? {},
    });

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/conversion]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
