"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { QUIZ_QUESTIONS, getRecommendation, type PackageKey } from "@/lib/data";
import { trackEvent, trackConversion } from "@/lib/tracking";
import { metaTrackCustom, metaTrack } from "@/lib/meta-pixel";

interface QuizFunnelProps {
  onComplete: (packageKey: PackageKey, answers: Record<number, string>) => void;
}

export default function QuizFunnel({ onComplete }: QuizFunnelProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [hasStarted, setHasStarted] = useState(false);

  const question = QUIZ_QUESTIONS[currentStep];

  // Fade + subtle Y shift – no horizontal overflow
  const variants = {
    enter: { opacity: 0, y: 16 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  async function handleAnswer(value: string) {
    if (!hasStarted) {
      setHasStarted(true);
      // Supabase
      await trackEvent("StartQuiz");
      // Meta Pixel
      metaTrackCustom("StartQuiz");
    }

    const nextAnswers = { ...answers, [question.id]: value };
    setAnswers(nextAnswers);

    // Supabase: every answer
    await trackEvent("AnswerQuestion", {
      step: currentStep + 1,
      question: question.question,
      answer: value,
    });
    // Meta Pixel: every answer
    metaTrackCustom("AnswerQuestion", {
      step: currentStep + 1,
      answer: value,
    });

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      // Quiz complete
      await trackEvent("CompleteQuiz", { answers: nextAnswers });
      await trackConversion("quiz_completed", { answers: nextAnswers });

      // Meta Pixel: CompleteRegistration as standard signal + custom event
      metaTrack("CompleteRegistration", { status: "quiz_completed" });
      metaTrackCustom("CompleteQuiz", { answers: nextAnswers });

      const pkg = getRecommendation(nextAnswers);
      onComplete(pkg, nextAnswers);
    }
  }

  return (
    <section id="quiz" className="px-5 py-12 max-w-md mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[0.8125rem] font-600 text-text-muted">
            Frage {currentStep + 1} von {QUIZ_QUESTIONS.length}
          </span>
          <span className="text-[0.8125rem] font-700 text-primary-blue">
            {Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100)}%
          </span>
        </div>
        <div className="h-2 bg-border-blue rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-primary-blue"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%`,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Question card */}
      <div>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <div className="bg-white border border-border-blue rounded-3xl p-6 shadow-sm">
              <p className="text-[0.75rem] font-700 text-primary-blue uppercase tracking-widest mb-3">
                Schritt {currentStep + 1}
              </p>
              <h3 className="text-[1.25rem] font-800 text-deep-blue leading-snug mb-6 text-balance">
                {question.question}
              </h3>

              <div className="flex flex-col gap-3">
                {question.options.map((opt) => {
                  const selected = answers[question.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleAnswer(opt.value)}
                      className={[
                        "w-full flex items-center justify-between text-left px-4 py-4 rounded-xl border font-600 text-[0.9375rem] transition-all duration-150 active:scale-[0.98]",
                        selected
                          ? "bg-soft-blue border-primary-blue text-deep-blue"
                          : "bg-white border-border-blue text-text-dark hover:border-primary-blue hover:bg-soft-blue",
                      ].join(" ")}
                    >
                      <span>{opt.label}</span>
                      {selected && (
                        <Check size={16} className="text-primary-blue flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="mt-5 text-center text-[0.8125rem] text-text-muted">
        Keine Kontaktdaten nötig · Kostenlos & unverbindlich
      </p>
    </section>
  );
}
