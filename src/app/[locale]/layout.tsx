import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "@/app/globals.css";
import { AppProvider } from "@/context/AppStoreContext";
import { NavigationHeader } from "@/components/shared/NavigationHeader";
import { Footer } from "@/components/shared/Footer";
import { notFound } from "next/navigation";
import { locales, Locale } from "@/types/database";
import { NextIntlClientProvider } from 'next-intl';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import esMessages from '../../../messages/es.json';
import enMessages from '../../../messages/en.json';

const messagesMap: Record<Locale, typeof esMessages> = {
  es: esMessages,
  en: enMessages,
};

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://lamentedelguerreromt.com';

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: isEs
        ? "La Mente del Guerrero — Reprograma tu mente en 21 días ($15 USD)"
        : "The Warrior's Mind — Reprogram Your Mind in 21 Days ($15 USD)",
      template: isEs ? "%s | La Mente del Guerrero" : "%s | The Warrior's Mind",
    },
    description: isEs
      ? "¿Tu mente te está saboteando? Reprograma tu mente en 21 días. 15 minutos al día. Sin terapia, sin humo, sin excusas. Prueba el Día 1 gratis."
      : "Is your mind sabotaging you? Reprogram your mind in 21 days. 15 minutes a day. No therapy, no fluff, no excuses. Try Day 1 free.",
    keywords: isEs
      ? [
          "la mente del guerrero",
          "reprogramación mental",
          "método pausa",
          "diario de 21 días",
          "dejar de procrastinar",
          "ansiedad",
          "disciplina mental",
          "desarrollo personal",
          "jafeth lopez",
        ]
      : [
          "the warrior's mind",
          "mental reprogramming",
          "pause method",
          "21 day journal",
          "stop procrastinating",
          "anxiety drills",
          "mental discipline",
          "personal development",
          "jafeth lopez",
        ],
    authors: [{ name: "Jafeth López", url: baseUrl }],
    creator: "Jafeth López",
    publisher: "La Mente del Guerrero",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'es': '/es',
        'en': '/en',
      },
    },
    openGraph: {
      title: isEs ? "¿Tu mente te está saboteando? — La Mente del Guerrero" : "Is your mind sabotaging you? — The Warrior's Mind",
      description: isEs
        ? "Reprograma tu mente en 21 días. 15 minutos al día. Pago único $15 USD con garantía de 7 días."
        : "Reprogram your mind in 21 days. 15 minutes a day. One-time $15 USD with a 7-day guarantee.",
      url: `${baseUrl}/${locale}`,
      siteName: "La Mente del Guerrero",
      locale: isEs ? 'es_ES' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: isEs ? "¿Tu mente te está saboteando? — La Mente del Guerrero" : "Is your mind sabotaging you? — The Warrior's Mind",
      description: isEs
        ? "Reprograma tu mente en 21 días. 15 minutos al día. Sin terapia, sin humo, sin excusas."
        : "Reprogram your mind in 21 days. 15 minutes a day. No therapy, no fluff, no excuses.",
      creator: '@lamentedelguerrero',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const messages = messagesMap[currentLocale] || esMessages;

  return (
    <html
      lang={currentLocale}
      className={`${cormorant.variable} ${inter.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#0A0D0B] text-[#F4F1E8] font-sans selection:bg-[#C7A86A]/20 selection:text-[#C7A86A]">
        <NextIntlClientProvider messages={messages} locale={currentLocale}>
          <AppProvider>
            <NavigationHeader />
            <main className="flex-1 flex flex-col">{children}</main>
            <Footer />
          </AppProvider>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
