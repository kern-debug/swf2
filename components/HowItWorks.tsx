import { MessageSquare, Sparkles, CalendarCheck } from "lucide-react";

const STEPS = [
  {
    icon: MessageSquare,
    title: "3 kurze Fragen",
    desc: "Du beantwortest 3 kurze Fragen zu deinen Wünschen.",
  },
  {
    icon: Sparkles,
    title: "Persönliche Empfehlung",
    desc: "Du erhältst sofort dein passendes Bleaching-Paket empfohlen.",
  },
  {
    icon: CalendarCheck,
    title: "Termin sichern",
    desc: "Du buchst direkt deinen Termin – einfach und unverbindlich.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-5 py-10 max-w-md mx-auto">
      <div className="text-center mb-7">
        <span className="inline-block text-[0.75rem] font-700 text-primary-blue uppercase tracking-widest mb-3">
          So einfach geht&apos;s
        </span>
        <h2 className="text-[1.625rem] font-800 text-deep-blue leading-tight">
          So funktioniert deine Empfehlung
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <div
              key={i}
              className="bg-white border border-border-blue rounded-2xl p-4 flex items-start gap-4 shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-soft-blue flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-primary-blue" />
              </div>
              <div>
                <span className="text-[0.7rem] font-700 text-text-muted uppercase tracking-wider">
                  Schritt {i + 1}
                </span>
                <p className="text-[0.9375rem] font-700 text-deep-blue leading-tight mt-0.5">
                  {step.title}
                </p>
                <p className="text-[0.875rem] text-text-muted leading-snug mt-1">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
