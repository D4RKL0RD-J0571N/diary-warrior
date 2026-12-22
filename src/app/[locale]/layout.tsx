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
  variable: "--font-inter",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';

  const rawBaseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://lamentedelguerreromt.com';
  const baseUrl = rawBaseUrl.trim().replace(/\/+$/, '');

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: isEs
        ? "La Mente del Guerrero — Domina tu mente. Construye tu identidad. Dirige tu vida."
        : "The Warrior's Mind — Master Your Mind. Build Your Identity. Direct Your Life.",
      template: isEs ? "%s | La Mente del Guerrero" : "%s | The Warrior's Mind",
    },
    description: isEs
      ? "Plataforma de desarrollo personal y entrenamiento mental. Comprende tus pensamientos, construye hábitos conscientes y conoce el Diario de 21 Días ($15 USD)."
      : "Personal development and mental training platform. Understand your thoughts, build conscious habits, and explore the 21-Day Journal ($15 USD).",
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
      title: isEs ? "La Mente del Guerrero — Transformación Personal" : "The Warrior's Mind — Personal Transformation",
      description: isEs
        ? "Domina tu mente. Construye tu identidad. Dirige tu vida. Diario de 21 Días ($15 USD)."
        : "Master your mind. Build your identity. Direct your life. 21-Day Journal ($15 USD).",
      url: `${baseUrl}/${locale}`,
      siteName: "La Mente del Guerrero",
      locale: isEs ? 'es_ES' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: isEs ? "La Mente del Guerrero — Transformación Personal" : "The Warrior's Mind — Personal Transformation",
      description: isEs
        ? "Domina tu mente. Construye tu identidad. Dirige tu vida. Entrenamiento mental y Diario de 21 Días ($15 USD)."
        : "Master your mind. Build your identity. Direct your life. Mental training and 21-Day Journal ($15 USD).",
      creator: '@lamentedelguerreromt',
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
      <body className="min-h-screen flex flex-col bg-[#0A0D0B] text-[#F4F5F6] font-sans selection:bg-[#C9CED3]/20 selection:text-[#F4F5F6]">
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
