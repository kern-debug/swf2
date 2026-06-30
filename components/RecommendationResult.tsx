"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, Clock, CheckCircle2, Tag } from "lucide-react";
import { type Package } from "@/lib/data";
import {
  trackEvent,
  saveRecommendation,
  trackConversion,
  handleBookingClick,
} from "@/lib/tracking";
import { metaTrack, metaTrackCustom } from "@/lib/meta-pixel";

interface RecommendationResultProps {
  pkg: Package;
  quizAnswers: Record<number, string>;
}

export default function RecommendationResult({
  pkg,
  quizAnswers,
}: RecommendationResultProps) {
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;

    async function track() {
      // Supabase
      await trackEvent("ViewRecommendation", {
        recommended_package: pkg.key,
        package_name: pkg.name,
      });
      await saveRecommendation(pkg.key, quizAnswers, pkg.bookingUrl);
      await trackConversion("recommendation_viewed", {
        recommended_package: pkg.key,
        package_name: pkg.name,
      });

      // Meta Pixel: ViewContent for recommendation screen
      metaTrack("ViewContent", {
        content_name: pkg.name,
        content_category: "Zahnbleaching",
        value: pkg.priceValue,
        currency: "EUR",
      });
      metaTrackCustom("ViewRecommendation", {
        package: pkg.key,
        package_name: pkg.name,
      });
    }
    track();
  }, [pkg, quizAnswers]);

  return (
    <section id="recommendation" className="px-5 py-10 max-w-md mx-auto">
      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-6"
      >
        <span className="inline-flex items-center gap-1.5 bg-soft-blue border border-border-blue text-primary-blue text-[0.75rem] font-700 tracking-widest uppercase px-3.5 py-1.5 rounded-full">
          <Sparkles size={11} />
          Deine Empfehlung
        </span>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="bg-white border border-border-blue rounded-3xl overflow-hidden shadow-lg"
      >
        {/* Card header gradient */}
        <div
          className="px-6 pt-7 pb-6"
          style={{
            background: "linear-gradient(145deg, #EAF7FF 0%, #ffffff 100%)",
          }}
        >
          {pkg.highlightBadge && (
            <span className="inline-block text-[0.7rem] font-700 bg-primary-blue text-white uppercase tracking-wider px-2.5 py-1 rounded-full mb-3">
              {pkg.highlightBadge}
            </span>
          )}
          <h2 className="text-[1.5rem] font-800 text-deep-blue leading-tight">
            {pkg.name}
          </h2>
          <p className="mt-2 text-[0.9375rem] text-text-muted leading-relaxed">
            {pkg.description}
          </p>
        </div>

        {/* Details */}
        <div className="px-6 py-5 border-t border-border-blue flex flex-col gap-3">
          <div className="flex items-center gap-2.5 text-[0.9rem] text-text-dark">
            <Clock size={16} className="text-primary-blue flex-shrink-0" />
            <span>
              <span className="font-600">{pkg.applications}</span>
              {" · "}
              {pkg.duration}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Tag size={16} className="text-primary-blue flex-shrink-0" />
            <div>
              <span className="text-[1.25rem] font-800 text-deep-blue">
                {pkg.price}
              </span>
              {pkg.originalPrice && (
                <span className="ml-2 text-[0.875rem] text-text-muted line-through">
                  {pkg.originalPrice}
                </span>
              )}
              <p className="text-[0.8rem] text-text-muted mt-0.5">
                {pkg.priceNote}
              </p>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="px-6 pb-3">
          <div className="flex flex-wrap gap-2">
            {pkg.trust.split(" · ").map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 text-[0.75rem] font-600 text-success-green bg-emerald-50 border border-emerald-100 rounded-full px-2.5 py-1"
              >
                <CheckCircle2 size={11} />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Single CTA – the only booking button on this card */}
        <div className="px-6 pt-4 pb-6">
          <button
            onClick={() => handleBookingClick(pkg, "recommendation_card")}
            className="w-full flex items-center justify-center gap-2 font-700 text-[1rem] text-white rounded-2xl py-[1.0625rem] active:scale-[0.98] transition-transform duration-150"
            style={{
              background: "linear-gradient(135deg, #7EC8EE 0%, #4AACDB 100%)",
              boxShadow: "0 8px 28px rgba(126,200,238,0.35)",
            }}
          >
            {pkg.ctaLabel}
          </button>
          <p className="mt-2.5 text-center text-[0.8125rem] text-text-muted">
            Direkt sichtbares Ergebnis · Termin jederzeit stornierbar
          </p>
        </div>
      </motion.div>
    </section>
  );
}
