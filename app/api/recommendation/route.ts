import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { session_id, recommended_package, quiz_answers, booking_url } = body;

    if (!session_id || !recommended_package) {
      return NextResponse.json(
        { error: "session_id and recommended_package required" },
        { status: 400 }
      );
    }

    const supabase = createServerClient();
    const { error } = await supabase.from("funnel_recommendations").insert({
      session_id,
      recommended_package,
      quiz_answers: quiz_answers ?? {},
      booking_url: booking_url ?? "",
    });

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/recommendation]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
