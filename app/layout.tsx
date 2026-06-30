import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// =============================================
// TODO vor Livegang:
//   - Cookie Consent Banner VOR dem Pixel-Script schalten.
//     Meta Pixel darf laut DSGVO/ePrivacy nur mit Marketing-Consent laden.
//     Empfehlung: Cookiebot, CookieYes, consentmanager.net oder eigene Lösung.
//   - Datenschutzerklärung: Meta Pixel erwähnen, Link zu Meta Data Policy.
//   - Impressum prüfen.
//   - Microsoft Clarity: Snippet hier einfügen wenn Clarity-Projekt angelegt.
// =============================================

const PIXEL_ID = "841920194847844";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Zahnbleaching Mannheim | Smile White First Sommer-Special",
  description:
    "Professionelles Zahnbleaching in Mannheim. Schonend, modern und sofort sichtbar. Jetzt persönliche Empfehlung erhalten.",
  keywords: [
    "Zahnbleaching Mannheim",
    "Bleaching Mannheim",
    "weiße Zähne Mannheim",
    "Smile White First",
    "professionelles Bleaching",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Zahnbleaching Mannheim | Smile White First Sommer-Special",
    description:
      "Professionelles Zahnbleaching in Mannheim. Schonend, modern und sofort sichtbar.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={manrope.variable}>
      <body>
        {children}

        {/* Meta Pixel – loads after page is interactive.
            afterInteractive = after hydration, doesn't block render.
            Pixel fires only when hasMarketingConsent() = true (lib/meta-pixel.ts).
            TODO: Gate this entire Script block behind a consent check for strict DSGVO. */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window,document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init','${PIXEL_ID}');
              fbq('track','PageView');
            `,
          }}
        />
      </body>
    </html>
  );
}
