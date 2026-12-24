import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import './globals.css'
import Providers from "./providers";
import WhatsAppButton from "./components/WhatsAppButton";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Bissa Environnement",
  url: "https://www.bissa-env.com",
  logo: "https://www.bissa-env.com/logo.png",
  image: "https://www.bissa-env.com/logo.png",
  email: "BissaEnvironnement@gmail.com",
  telephone: ["+213697228406", "+213540066989"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Zone B1, Chettia",
    addressLocality: "Chettia",
    addressRegion: "Chlef",
    addressCountry: "DZ",
  },
  areaServed: { "@type": "Country", name: "Algérie" },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "08:00",
    closes: "16:00",
  }],
  sameAs: [
    "https://www.facebook.com/p/Bissa-Environnement-61585942101961/",
    "https://www.instagram.com/bissa_environnement/",
    "https://www.linkedin.com/company/bissa-environnement/",
  ],
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bissa-env.com"),
  title: {
    default: "Bissa Environnement – Études environnementales, recyclage et traçabilité des déchets en Algérie",
    template: "%s | Bissa Environnement",
  },
  description:
    "Bureau d'études agréé (EIE, EDD, notices d'impact), collecte et valorisation des déchets industriels, plateforme de traçabilité. Basé à Chettia (Chlef), intervient partout en Algérie.",
  alternates: { canonical: "/", languages: { fr: "/", ar: "/ar" } },
  openGraph: {
    type: "website",
    locale: "fr_DZ",
    url: "https://www.bissa-env.com",
    siteName: "Bissa Environnement",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
        <WhatsAppButton />
      </body>
    </html>
  );
}
