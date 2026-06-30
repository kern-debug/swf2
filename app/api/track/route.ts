import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { session_id, event_name, event_data, page_path } = body;

    if (!session_id || !event_name) {
      return NextResponse.json(
        { error: "session_id and event_name required" },
        { status: 400 }
      );
    }

    const supabase = createServerClient();
    const { error } = await supabase.from("funnel_events").insert({
      session_id,
      event_name,
      event_data: event_data ?? {},
      page_path: page_path ?? "/",
    });

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/track]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
