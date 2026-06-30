"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Zap } from "lucide-react";
import TrustBadge from "./TrustBadge";

interface HeroProps {
  onStartQuiz: () => void;
}

export default function Hero({ onStartQuiz }: HeroProps) {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center px-5 pt-12 pb-32 overflow-hidden">
      {/* Background decorations */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, #7EC8EE44 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-20 left-0 w-56 h-56 rounded-full opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at bottom left, #EAF7FF 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-md mx-auto w-full">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-1.5 bg-soft-blue border border-border-blue text-primary-blue text-[0.75rem] font-700 tracking-wide px-3.5 py-1.5 rounded-full uppercase">
            <Zap size={11} className="fill-primary-blue" />
            Sommer-Special in Mannheim
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="mt-5 text-[2.125rem] leading-[1.15] font-800 text-deep-blue text-balance"
        >
          Strahlend weiße Zähne.{" "}
          <span
            className="relative inline-block"
            style={{
              background: "linear-gradient(135deg, #7EC8EE 0%, #4AACDB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Schon nach einer Behandlung.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
          className="mt-4 text-[1rem] leading-relaxed text-text-muted"
        >
          Professionelles Zahnbleaching in Mannheim – schonend, modern und
          sofort sichtbar.
        </motion.p>

        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: "easeOut" }}
          className="mt-5"
        >
          <TrustBadge />
        </motion.div>

        {/* Highlight card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.32, ease: "easeOut" }}
          className="mt-6 bg-white border border-border-blue rounded-2xl p-4 shadow-sm flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-soft-blue flex items-center justify-center flex-shrink-0">
            <Sparkles size={20} className="text-primary-blue" />
          </div>
          <div>
            <p className="text-[0.7rem] font-600 text-text-muted uppercase tracking-wider">
              Sommer-Highlight
            </p>
            <p className="text-[0.9375rem] font-700 text-deep-blue leading-tight">
              VIP Bleaching:{" "}
              <span className="text-primary-blue">139 €</span>
              <span className="text-text-muted line-through font-500 text-[0.8125rem] ml-1.5">
                249 €
              </span>
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="mt-7"
        >
          <button
            onClick={onStartQuiz}
            className="w-full flex items-center justify-center gap-2 bg-deep-blue text-white font-700 text-[1rem] rounded-2xl py-[1.0625rem] shadow-lg active:scale-[0.98] transition-transform duration-150"
            style={{
              boxShadow: "0 8px 32px rgba(16,42,67,0.22)",
            }}
          >
            Jetzt Empfehlung erhalten
            <ArrowRight size={18} />
          </button>
          <p className="mt-2.5 text-center text-[0.8125rem] text-text-muted">
            Dauert weniger als 30 Sekunden
          </p>
        </motion.div>
      </div>
    </section>
  );
}
