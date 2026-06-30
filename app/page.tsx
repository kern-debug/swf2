"use client";

// =============================================
// Smile White First – Main Funnel Page
//
// TODO vor Livegang:
//   - Cookie Consent Banner aktivieren (Pflicht vor Meta Pixel)
//   - Datenschutzerklärung + Impressum verlinken
//   - Shore Redirect URL für Danke-Seite eintragen (lib/tracking.ts)
//   - /app/danke/page.tsx anlegen für booking_completed Tracking
// =============================================

import { useEffect, useRef, useState } from "react";
import { PACKAGES, type PackageKey } from "@/lib/data";
import { initSession, trackPageView, trackEvent } from "@/lib/tracking";
import { initMetaPixel, metaTrack } from "@/lib/meta-pixel";

import Hero from "@/components/Hero";
import QuizFunnel from "@/components/QuizFunnel";
import RecommendationResult from "@/components/RecommendationResult";
import Reviews from "@/components/Reviews";
import BeforeAfter from "@/components/BeforeAfter";
import ObjectionAccordion from "@/components/ObjectionAccordion";
import HowItWorks from "@/components/HowItWorks";
import StickyCTA from "@/components/StickyCTA";

export default function Page() {
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [recommendedPkg, setRecommendedPkg] = useState<PackageKey | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const quizRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  // Session + Meta Pixel + page view tracking (once on mount)
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    async function init() {
      // Init Meta Pixel (script already loaded via layout.tsx <Script>)
      initMetaPixel();

      // Supabase session
      await initSession();

      // Supabase page view
      await trackPageView();

      // Supabase + Meta ViewContent
      await trackEvent("ViewContent");
      metaTrack("ViewContent", { content_name: "Funnel – Hero" });
    }
    init();
  }, []);

  function scrollToQuiz() {
    quizRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleHeroCTA() {
    await trackEvent("CTA_Click", { location: "hero", target: "quiz" });
    scrollToQuiz();
  }

  function handleQuizComplete(
    pkg: PackageKey,
    answers: Record<number, string>
  ) {
    setRecommendedPkg(pkg);
    setQuizAnswers(answers);
    setQuizCompleted(true);
    // Scroll to recommendation after animation exit
    setTimeout(() => {
      document
        .getElementById("recommendation")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  }

  const pkg = recommendedPkg ? PACKAGES[recommendedPkg] : null;

  return (
    <main className="bg-bg min-h-screen pb-28">
      {/* 1. Hero */}
      <Hero onStartQuiz={handleHeroCTA} />

      {/* 2. How it works (pre-quiz trust builder) */}
      <HowItWorks />

      {/* 3. Quiz */}
      <div ref={quizRef}>
        <QuizFunnel onComplete={handleQuizComplete} />
      </div>

      {/* 4–7. Post-quiz sections – only visible after quiz completion */}
      {quizCompleted && pkg && (
        <>
          {/* 4. Recommendation – single package, single CTA */}
          <RecommendationResult pkg={pkg} quizAnswers={quizAnswers} />

          {/* 5. Social proof */}
          <Reviews pkg={pkg} />

          {/* 6. Before / After */}
          <BeforeAfter pkg={pkg} />

          {/* 7. FAQ / Objection handling */}
          <ObjectionAccordion pkg={pkg} />
        </>
      )}

      {/* Sticky bottom CTA – always visible */}
      <StickyCTA
        quizCompleted={quizCompleted}
        pkg={pkg}
        onScrollToQuiz={scrollToQuiz}
      />
    </main>
  );
}
