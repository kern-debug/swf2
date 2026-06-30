// =============================================
// Smile White First – Central Data Store
// All content, quiz, packages & booking links
// managed here. Never hard-code links in components.
//
// TODO: Shore Redirect / Danke-Seite
//   - Wenn Shore eine Buchungsbestätigung-Redirect-URL unterstützt,
//     hier eintragen und /app/danke/page.tsx anlegen.
//   - booking_completed Event dann in /api/conversion tracken.
//   - Meta Event für echte abgeschlossene Buchung dann in meta-pixel.ts ergänzen.
// =============================================

export const BOOKING_LINKS: Record<string, string> = {
  premium:
    "https://connect.shore.com/bookings/smile-white-first-mannheim-98f29933-f258-467f-8c34-62b285562399/direct/3f950ec4-a68d-41f1-a0c4-0c1f1711cce8?utm_source=direct-booking-service-link",
  vip:
    "https://connect.shore.com/bookings/smile-white-first-mannheim-98f29933-f258-467f-8c34-62b285562399/direct/ca758b00-e998-493e-b48a-b0151e146a14?utm_source=direct-booking-service-link",
  brillant:
    "https://connect.shore.com/bookings/smile-white-first-mannheim-98f29933-f258-467f-8c34-62b285562399/direct/8a7634e2-ded2-4f6e-a87c-e4a99a4ab69a?utm_source=direct-booking-service-link",
  farbanalyse:
    "https://connect.shore.com/bookings/smile-white-first-mannheim-98f29933-f258-467f-8c34-62b285562399/direct/d3ef0033-05a3-411e-ae79-76ff0889506f?utm_source=direct-booking-service-link",
};

// -----------------------------------------------
// Packages
// -----------------------------------------------
export type PackageKey = "premium" | "vip" | "brillant" | "farbanalyse";

export interface Package {
  key: PackageKey;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  applications: string;
  price: string;
  priceValue: number; // numeric price for Meta Pixel value field
  originalPrice: string;
  priceNote: string;
  trust: string;
  bookingUrl: string;
  ctaLabel: string;
  highlightBadge?: string;
}

export const PACKAGES: Record<PackageKey, Package> = {
  premium: {
    key: "premium",
    name: "Premium Bleaching",
    tagline: "Natürlich heller – subtil & schonend.",
    description:
      "Ideal, wenn du deine Zähne dezent aufhellen möchtest, ohne einen drastischen Effekt. Schonend, natürlich und sofort sichtbar.",
    duration: "ca. 45 Minuten",
    applications: "2 Gelanwendungen",
    price: "99 €",
    priceValue: 99,
    originalPrice: "179 €",
    priceNote: "Sommer-Special: 99 € statt 179 €",
    trust: "Schonende Anwendung · natürliches Ergebnis · sofort sichtbar",
    bookingUrl: BOOKING_LINKS.premium,
    ctaLabel: "Jetzt Termin sichern",
  },
  vip: {
    key: "vip",
    name: "VIP Bleaching",
    tagline: "Sichtbar weißer – für besondere Momente.",
    description:
      "Ideal, wenn du sichtbar weißere Zähne möchtest — zum Beispiel vor Fotos, Urlaub, einem Date oder einem besonderen Anlass.",
    duration: "ca. 60 Minuten",
    applications: "3 Gelanwendungen",
    price: "139 €",
    priceValue: 139,
    originalPrice: "249 €",
    priceNote: "Sommer-Special: 139 € statt 249 €",
    trust: "Direkt sichtbares Ergebnis · schonende Anwendung · moderne Behandlung",
    bookingUrl: BOOKING_LINKS.vip,
    ctaLabel: "Jetzt Termin sichern",
    highlightBadge: "Beliebteste Wahl",
  },
  brillant: {
    key: "brillant",
    name: "Brilliant Bleaching",
    tagline: "Maximaler Wow-Effekt – Hollywood-Lächeln.",
    description:
      "Für alle, die das Maximum aus ihrer Behandlung herausholen möchten. Maximale Aufhellung, strahlend weißes Ergebnis.",
    duration: "ca. 75 Minuten",
    applications: "4 Gelanwendungen",
    price: "189 €",
    priceValue: 189,
    originalPrice: "329 €",
    priceNote: "Sommer-Special: 189 € statt 329 €",
    trust: "Maximaler Effekt · professionell · modernes Verfahren",
    bookingUrl: BOOKING_LINKS.brillant,
    ctaLabel: "Jetzt Termin sichern",
  },
  farbanalyse: {
    key: "farbanalyse",
    name: "Beratung / Farbanalyse",
    tagline: "Persönliche Einschätzung vor Ort.",
    description:
      "Du bist noch unsicher, welche Behandlung zu dir passt? Lass dich vor Ort beraten. Wir schauen gemeinsam auf deine aktuelle Zahnfarbe und empfehlen das passende Paket.",
    duration: "ca. 20 Minuten",
    applications: "Beratungsgespräch",
    price: "Kostenlos",
    priceValue: 0,
    originalPrice: "",
    priceNote: "Unverbindliche Beratung – ohne Mehrkosten",
    trust: "Persönlich · unverbindlich · inkl. Farbmessung",
    bookingUrl: BOOKING_LINKS.farbanalyse,
    ctaLabel: "Jetzt Beratungstermin sichern",
  },
};

// -----------------------------------------------
// Recommendation Logic
// Primary axis: Question 2 (effect intensity)
// -----------------------------------------------
export function getRecommendation(answers: Record<number, string>): PackageKey {
  const effect = answers[2];
  switch (effect) {
    case "natuerlich":
      return "premium";
    case "sichtbar":
      return "vip";
    case "maximal":
      return "brillant";
    case "unsicher":
    default:
      return "farbanalyse";
  }
}

// -----------------------------------------------
// Quiz
// -----------------------------------------------
export interface QuizOption {
  label: string;
  value: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Wofür möchtest du dein Lächeln aufhellen?",
    options: [
      { label: "Alltag & Selbstbewusstsein", value: "alltag" },
      { label: "Date / Fotos", value: "date_fotos" },
      { label: "Hochzeit / Event", value: "hochzeit_event" },
      { label: "Urlaub", value: "urlaub" },
      { label: "Bewerbung / Business", value: "business" },
    ],
  },
  {
    id: 2,
    question: "Wie stark soll der Effekt sein?",
    options: [
      { label: "Natürlich heller", value: "natuerlich" },
      { label: "Sichtbar weißer", value: "sichtbar" },
      { label: "Maximaler Wow-Effekt", value: "maximal" },
      { label: "Ich bin unsicher", value: "unsicher" },
    ],
  },
  {
    id: 3,
    question: "Was ist dir besonders wichtig?",
    options: [
      { label: "Schonende Behandlung", value: "schonend" },
      { label: "Schnelles Ergebnis", value: "schnell" },
      { label: "Natürlicher Look", value: "natuerlich_look" },
      { label: "Aktionspreis sichern", value: "preis" },
      { label: "Persönliche Einschätzung", value: "beratung" },
    ],
  },
];

// -----------------------------------------------
// Reviews
// -----------------------------------------------
export interface Review {
  text: string;
  author: string;
  rating: number;
}

export const REVIEWS: Review[] = [
  {
    text: "Ich bin mehr als glücklich nach der Behandlung. Das Ergebnis hat meine Erwartungen übertroffen.",
    author: "Laura M.",
    rating: 5,
  },
  {
    text: "Meine Zähne sind schön hell geworden – genau so, wie ich es mir erhofft hatte.",
    author: "Tobias R.",
    rating: 5,
  },
  {
    text: "Keine Schmerzen, bin echt beeindruckt. Sehr angenehme Atmosphäre und direkt sichtbares Ergebnis.",
    author: "Jana K.",
    rating: 5,
  },
];

// -----------------------------------------------
// FAQ / Objections
// -----------------------------------------------
export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Tut Bleaching weh?",
    answer:
      "Die Behandlung ist auf eine schonende Anwendung ausgelegt. Viele Kunden beschreiben sie als angenehm.",
  },
  {
    question: "Wie schnell sehe ich das Ergebnis?",
    answer: "Das Ergebnis ist direkt nach der Behandlung sichtbar.",
  },
  {
    question: "Wirkt das Ergebnis natürlich?",
    answer:
      "Ziel ist ein sichtbar helleres, aber natürlich wirkendes Lächeln.",
  },
  {
    question: "Welche Behandlung passt zu mir?",
    answer:
      "Der Funnel gibt dir eine erste Empfehlung. Vor Ort kann deine aktuelle Zahnfarbe zusätzlich eingeschätzt werden.",
  },
];
