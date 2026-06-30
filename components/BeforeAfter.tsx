"use client";

import Image from "next/image";
import { type Package } from "@/lib/data";
import { handleBookingClick } from "@/lib/tracking";

interface BeforeAfterProps {
  pkg: Package;
}

// TODO: Replace gradient placeholders with real before/after photos.
// Place images at:
//   public/images/before.jpg  (Vorher-Foto)
//   public/images/after.jpg   (Nachher-Foto)

export default function BeforeAfter({ pkg }: BeforeAfterProps) {
  return (
    <section className="px-5 py-10 max-w-md mx-auto">
      <div className="text-center mb-6">
        <span className="inline-block text-[0.75rem] font-700 text-primary-blue uppercase tracking-widest mb-3">
          Ergebnisse
        </span>
        <h2 className="text-[1.625rem] font-800 text-deep-blue leading-tight text-balance">
          Echte Ergebnisse. Direkt sichtbar.
        </h2>
        <p className="mt-3 text-[0.9375rem] text-text-muted leading-relaxed">
          Das Ergebnis ist sofort nach der Behandlung sichtbar. Die genaue
          Aufhellung kann individuell variieren.
        </p>
      </div>

      {/* Split card with real photos */}
      <div className="relative rounded-3xl overflow-hidden border border-border-blue shadow-md">
        <div className="flex">
          {/* Before */}
          <div className="relative w-1/2 aspect-[3/4]">
            <Image
              src="/images/before.jpg"
              alt="Vor dem Bleaching"
              fill
              className="object-cover object-top"
              sizes="50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <span className="absolute bottom-3 left-3 text-[0.7rem] font-700 text-white bg-black/30 px-2.5 py-1 rounded-full backdrop-blur-sm">
              Vorher
            </span>
          </div>

          {/* Divider + handle */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-white z-10" />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-border-blue"
            aria-hidden
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M6 5L2 9l4 4M12 5l4 4-4 4"
                stroke="#7EC8EE"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* After */}
          <div className="relative w-1/2 aspect-[3/4]">
            <Image
              src="/images/after.jpg"
              alt="Nach dem Bleaching"
              fill
              className="object-cover object-top"
              sizes="50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <span className="absolute bottom-3 right-3 text-[0.7rem] font-700 text-white bg-black/30 px-2.5 py-1 rounded-full backdrop-blur-sm">
              Nachher
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-[0.75rem] text-text-muted">
        Ergebnisse können individuell variieren.
      </p>

      {/* Single CTA */}
      <button
        onClick={() => handleBookingClick(pkg, "before_after_section")}
        className="mt-7 w-full flex items-center justify-center gap-2 font-700 text-[1rem] text-white rounded-2xl py-[1.0625rem] active:scale-[0.98] transition-transform duration-150"
        style={{
          background: "linear-gradient(135deg, #7EC8EE 0%, #4AACDB 100%)",
          boxShadow: "0 8px 28px rgba(126,200,238,0.3)",
        }}
      >
        Empfohlenes Paket buchen
      </button>
    </section>
  );
}
