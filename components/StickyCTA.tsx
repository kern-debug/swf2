"use client";

import { motion } from "framer-motion";
import { type Package } from "@/lib/data";
import { trackEvent, handleBookingClick } from "@/lib/tracking";

interface StickyCTAProps {
  quizCompleted: boolean;
  pkg: Package | null;
  onScrollToQuiz: () => void;
}

export default function StickyCTA({
  quizCompleted,
  pkg,
  onScrollToQuiz,
}: StickyCTAProps) {
  async function handleClick() {
    if (!quizCompleted) {
      // Pre-quiz: scroll to quiz
      await trackEvent("CTA_Click", {
        location: "sticky_bottom",
        state: "pre_quiz",
        target: "quiz",
      });
      onScrollToQuiz();
    } else if (pkg) {
      // Post-quiz: delegate to central booking handler
      // (Supabase + Meta Pixel + redirect all handled there)
      await handleBookingClick(pkg, "sticky_bottom");
    }
  }

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-auto max-w-md px-4 pb-4">
        <div className="bg-white border border-border-blue rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            {!quizCompleted ? (
              <>
                <p className="text-[0.75rem] font-700 text-text-muted uppercase tracking-wider">
                  Kostenlose Empfehlung
                </p>
                <p className="text-[0.875rem] font-700 text-deep-blue truncate">
                  30 Sek. Empfehlung erhalten
                </p>
              </>
            ) : pkg ? (
              <>
                <p className="text-[0.7rem] font-700 text-text-muted uppercase tracking-wider truncate">
                  Deine Empfehlung
                </p>
                <p className="text-[0.875rem] font-700 text-deep-blue truncate">
                  {pkg.name} · {pkg.price}
                </p>
              </>
            ) : null}
          </div>

          <button
            onClick={handleClick}
            className="flex-shrink-0 font-700 text-[0.875rem] text-white px-4 py-2.5 rounded-xl active:scale-[0.97] transition-transform duration-150"
            style={{
              background: quizCompleted
                ? "linear-gradient(135deg, #7EC8EE 0%, #4AACDB 100%)"
                : "linear-gradient(135deg, #102A43 0%, #1a3d5c 100%)",
              boxShadow: quizCompleted
                ? "0 4px 16px rgba(126,200,238,0.35)"
                : "0 4px 16px rgba(16,42,67,0.22)",
            }}
          >
            {quizCompleted ? "Termin sichern" : "Empfehlung starten"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
