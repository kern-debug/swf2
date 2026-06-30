"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS, type Package } from "@/lib/data";
import { handleBookingClick } from "@/lib/tracking";

interface ObjectionAccordionProps {
  pkg: Package;
}

export default function ObjectionAccordion({ pkg }: ObjectionAccordionProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="px-5 py-10 max-w-md mx-auto">
      <div className="text-center mb-6">
        <span className="inline-block text-[0.75rem] font-700 text-primary-blue uppercase tracking-widest mb-3">
          Häufige Fragen
        </span>
        <h2 className="text-[1.625rem] font-800 text-deep-blue leading-tight">
          Deine Fragen – unsere Antworten
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {FAQ_ITEMS.map((item, i) => (
          <div
            key={i}
            className="bg-white border border-border-blue rounded-2xl overflow-hidden shadow-sm"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left"
              aria-expanded={open === i}
            >
              <span className="text-[0.9375rem] font-700 text-deep-blue pr-4">
                {item.question}
              </span>
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-soft-blue flex items-center justify-center">
                {open === i ? (
                  <Minus size={14} className="text-primary-blue" />
                ) : (
                  <Plus size={14} className="text-primary-blue" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-[0.9rem] leading-relaxed text-text-muted">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Single CTA */}
      <button
        onClick={() => handleBookingClick(pkg, "faq_section")}
        className="mt-7 w-full flex items-center justify-center gap-2 font-700 text-[1rem] text-white rounded-2xl py-[1.0625rem] active:scale-[0.98] transition-transform duration-150"
        style={{
          background: "linear-gradient(135deg, #102A43 0%, #1a3d5c 100%)",
          boxShadow: "0 8px 28px rgba(16,42,67,0.22)",
        }}
      >
        Jetzt Termin sichern
      </button>
    </section>
  );
}
