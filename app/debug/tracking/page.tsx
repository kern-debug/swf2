"use client";
// =============================================
// Dev-only tracking debug page. Never shown in production.
// =============================================

import { useState } from "react";
import { notFound } from "next/navigation";

type Result = {
  label: string;
  status: number | "network-error";
  ok: boolean;
  body: unknown;
};

const SESSION_ID = "debug-session-fixed-id";

async function callApi(
  label: string,
  path: string,
  body: Record<string, unknown>
): Promise<Result> {
  try {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => null);
    return { label, status: res.status, ok: res.ok, body: json };
  } catch (err) {
    return {
      label,
      status: "network-error",
      ok: false,
      body: err instanceof Error ? err.message : String(err),
    };
  }
}

export default function TrackingDebugPage() {
  const [results, setResults] = useState<Result[]>([]);

  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  function pushResult(r: Result) {
    setResults((prev) => [r, ...prev]);
  }

  async function runSession() {
    pushResult(
      await callApi("POST /api/session", "/api/session", {
        session_id: SESSION_ID,
        landing_page: "/debug/tracking",
        referrer: "",
        first_touch_url: "http://localhost/debug",
        last_touch_url: "http://localhost/debug",
      })
    );
  }

  async function runEvent() {
    pushResult(
      await callApi("POST /api/track", "/api/track", {
        session_id: SESSION_ID,
        event_name: "DebugTestEvent",
        event_data: { source: "debug-page" },
        page_path: "/debug/tracking",
      })
    );
  }

  async function runRecommendation() {
    pushResult(
      await callApi("POST /api/recommendation", "/api/recommendation", {
        session_id: SESSION_ID,
        recommended_package: "premium",
        quiz_answers: { 0: "test", 1: "test", 2: "natuerlich" },
        booking_url: "https://example.com/debug-booking",
      })
    );
  }

  async function runConversion() {
    pushResult(
      await callApi("POST /api/conversion", "/api/conversion", {
        session_id: SESSION_ID,
        conversion_type: "debug_test",
        package_name: "premium",
        booking_url: "https://example.com/debug-booking",
      })
    );
  }

  async function runBookingClickSimulation() {
    const r1 = await callApi(
      "Booking → POST /api/track (ClickRecommendedBooking)",
      "/api/track",
      {
        session_id: SESSION_ID,
        event_name: "ClickRecommendedBooking",
        event_data: { package: "premium", source: "debug-page" },
        page_path: "/debug/tracking",
      }
    );
    pushResult(r1);

    const r2 = await callApi(
      "Booking → POST /api/conversion (booking_clicked)",
      "/api/conversion",
      {
        session_id: SESSION_ID,
        conversion_type: "booking_clicked",
        package_name: "premium",
        booking_url: "https://example.com/debug-booking",
        source: "debug-page",
      }
    );
    pushResult(r2);
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 p-6 font-mono text-sm">
      <h1 className="text-lg font-bold mb-1">Tracking Debug</h1>
      <p className="text-neutral-400 mb-6">
        Dev-only. Fixed session_id: <code>{SESSION_ID}</code>
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={runSession} className="px-3 py-2 bg-blue-600 rounded">
          Session erstellen/aktualisieren
        </button>
        <button onClick={runEvent} className="px-3 py-2 bg-blue-600 rounded">
          Test Event senden
        </button>
        <button
          onClick={runRecommendation}
          className="px-3 py-2 bg-blue-600 rounded"
        >
          Test Recommendation senden
        </button>
        <button
          onClick={runConversion}
          className="px-3 py-2 bg-blue-600 rounded"
        >
          Test Conversion senden
        </button>
        <button
          onClick={runBookingClickSimulation}
          className="px-3 py-2 bg-emerald-600 rounded"
        >
          Booking Click simulieren
        </button>
        <button
          onClick={() => setResults([])}
          className="px-3 py-2 bg-neutral-700 rounded"
        >
          Clear
        </button>
      </div>

      <div className="space-y-3">
        {results.length === 0 && (
          <p className="text-neutral-500">Noch keine Requests gesendet.</p>
        )}
        {results.map((r, i) => (
          <div
            key={i}
            className={`p-3 rounded border ${
              r.ok ? "border-emerald-700 bg-emerald-950/40" : "border-red-700 bg-red-950/40"
            }`}
          >
            <div className="flex justify-between mb-1">
              <span className="font-bold">{r.label}</span>
              <span>{r.ok ? "✅ erfolgreich" : "❌ fehlgeschlagen"}</span>
            </div>
            <div>Status: {r.status}</div>
            <pre className="mt-1 whitespace-pre-wrap break-all text-xs text-neutral-300">
              {JSON.stringify(r.body, null, 2)}
            </pre>
          </div>
        ))}
      </div>
    </main>
  );
}
