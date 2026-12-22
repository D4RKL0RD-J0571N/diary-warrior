'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import {
  Shield,
  CheckCircle2,
  ArrowRight,
  Eye,
  Search,
  Compass,
  Play,
  Flame,
  PenTool,
  Sparkles,
  Award,
  User,
  Layers,
} from 'lucide-react';

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function SectionBuyButton({ label }: { label: string }) {
  return (
    <div className="mt-10 flex flex-col items-center justify-center gap-2">
      <Link
        href="/checkout"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#E5E7EB] text-[#0A0D0B] font-bold text-sm uppercase tracking-wider hover:bg-white shadow-lg shadow-black/30 transition-all group"
      >
        <span>{label}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}

export default function LandingPage() {
  const t = useTranslations('landing');
  const [mentorImageError, setMentorImageError] = useState(false);

  const philosophyPoints = [t('pain1'), t('pain2'), t('pain3'), t('pain4'), t('pain5')];

  const pauseSteps = [
    { letter: t('pauseLetterP'), title: t('pauseTitleP'), desc: t('pauseDescP'), icon: Eye },
    { letter: t('pauseLetterA'), title: t('pauseTitleA'), desc: t('pauseDescA'), icon: Search },
    { letter: t('pauseLetterU'), title: t('pauseTitleU'), desc: t('pauseDescU'), icon: Compass },
    { letter: t('pauseLetterS'), title: t('pauseTitleS'), desc: t('pauseDescS'), icon: Play },
    { letter: t('pauseLetterE'), title: t('pauseTitleE'), desc: t('pauseDescE'), icon: Flame },
  ];

  const day1Questions = [t('day1Q1'), t('day1Q2'), t('day1Q3'), t('day1Q4')];

  const ecosystemSteps = [
    { step: '01', title: t('ecosystemStep1Title'), desc: t('ecosystemStep1Desc') },
    { step: '02', title: t('ecosystemStep2Title'), desc: t('ecosystemStep2Desc') },
    { step: '03', title: t('ecosystemStep3Title'), desc: t('ecosystemStep3Desc') },
  ];

  const offerFeatures = [
    t('offerFeature1'),
    t('offerFeature2'),
    t('offerFeature3'),
    t('offerFeature4'),
    t('offerFeature5'),
  ];

  return (
    <div className="flex-1 flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32 border-b border-emerald-950/60">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[440px] bg-gradient-to-tr from-[#064E3B]/30 via-[#0B1F1A]/35 to-[#C9CED3]/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9CED3]/30 bg-[#0B1F1A]/85 px-4 py-1.5 text-xs text-[#E5E7EB] mb-7 shadow-sm">
            <Shield className="w-3.5 h-3.5 text-[#C9CED3]" />
            <span className="font-medium tracking-wider uppercase">{t('heroBadge')}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F4F5F6] leading-[1.06] mb-6">
            {t('heroTitle')}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-[#D1D5DB] font-normal leading-relaxed mb-4">
            {t('heroSubtitle')}
          </p>

          <p className="max-w-xl mx-auto text-sm text-[#C9CED3] font-medium tracking-wide mb-10">
            {t('heroTruthLine')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/checkout"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-xl bg-[#E5E7EB] text-[#0A0D0B] font-bold text-sm uppercase tracking-wider hover:bg-white shadow-xl shadow-black/30 transition-all group"
            >
              <span>{t('ctaBuy')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/dashboard/day/1"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#0B1F1A] hover:bg-[#064E3B]/70 text-[#F4F5F6] border border-[#C9CED3]/25 text-sm font-semibold transition-all"
            >
              <span>{t('tryDay1Free')}</span>
            </Link>
          </div>

          <p className="mt-5 text-xs text-[#A9B1B8] tracking-wide">
            {t('heroSubGuarantee')}
          </p>
        </div>
      </section>

      {/* 2. FILOSOFÍA E IDENTIDAD INCLUSIVA */}
      <section id="filosofia" className="py-20 bg-[#0B1F1A]/30 border-b border-emerald-950/60 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-[#C9CED3] font-semibold">
              {t('painBadge')}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4F5F6] mt-2 mb-4">
              {t('painTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#A9B1B8] leading-relaxed">
              {t('painSubtitle')}
            </p>
          </div>

          <div className="max-w-2xl mx-auto rounded-2xl border border-[#C9CED3]/15 bg-[#0A0D0B]/85 p-6 sm:p-8 space-y-3.5 shadow-xl">
            {philosophyPoints.map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#0B1F1A]/60 border border-emerald-950/80"
              >
                <CheckCircle2 className="w-5 h-5 text-[#C9CED3] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-[#F4F5F6] font-normal leading-snug">
                  {point}
                </span>
              </div>
            ))}

            <p className="pt-4 text-center text-sm sm:text-base font-medium text-[#E5E7EB]">
              {t('painClosing')}
            </p>
          </div>
        </div>
      </section>

      {/* 3. MÉTODO PAUSA */}
      <section className="py-20 border-b border-emerald-950/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-[#C9CED3] font-semibold">
              {t('pauseBadge')}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4F5F6] mt-2 mb-3">
              {t('pauseMethodTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#A9B1B8]">
              {t('pauseMethodSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {pauseSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-[#C9CED3]/15 bg-[#0B1F1A]/45 p-5 hover:border-[#C9CED3]/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-3xl font-bold text-[#E5E7EB]">
                        {step.letter}
                      </span>
                      <Icon className="w-4 h-4 text-[#C9CED3]" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#F4F5F6] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A9B1B8] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DÍA 1 — MUESTRA DE EXPERIENCIA */}
      <section className="py-20 bg-[#0B1F1A]/30 border-b border-emerald-950/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-[#C9CED3] font-semibold">
              {t('day1Badge')}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F4F5F6] mt-2 mb-4">
              {t('day1Title')}
            </h2>
            <p className="text-sm sm:text-base text-[#A9B1B8]">
              {t('day1Subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {day1Questions.map((question, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#C9CED3]/15 bg-[#0A0D0B]/90 p-5 flex items-start gap-3.5"
              >
                <span className="w-7 h-7 rounded-lg bg-[#064E3B] border border-[#C9CED3]/35 text-[#E5E7EB] font-serif font-bold text-sm flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <p className="font-serif text-lg text-[#F4F5F6] leading-snug">
                  {question}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-[#C9CED3]/20 bg-[#064E3B]/20 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#0B1F1A] border border-[#C9CED3]/35 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#E5E7EB]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#F4F5F6] mb-1">
                  {t('day1MirrorTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#A9B1B8] leading-relaxed">
                  {t('day1MirrorDesc')}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#C9CED3]/20 bg-[#064E3B]/20 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#0B1F1A] border border-[#C9CED3]/35 flex items-center justify-center shrink-0">
                <PenTool className="w-5 h-5 text-[#E5E7EB]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#F4F5F6] mb-1">
                  {t('day1ContractTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#A9B1B8] leading-relaxed">
                  {t('day1ContractDesc')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard/day/1"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#0B1F1A] hover:bg-[#064E3B]/70 text-[#F4F5F6] border border-[#C9CED3]/30 text-sm font-semibold transition-all"
            >
              <span>{t('tryDay1Free')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. ECOSISTEMA — RUTA DE CRECIMIENTO */}
      <section className="py-20 border-b border-emerald-950/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#C9CED3] font-semibold">
              <Layers className="w-3.5 h-3.5" />
              {t('ecosystemBadge')}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F4F5F6] mt-2 mb-3">
              {t('ecosystemTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#A9B1B8]">
              {t('ecosystemSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ecosystemSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#C9CED3]/15 bg-[#0B1F1A]/40 p-6"
              >
                <span className="font-serif text-2xl font-bold text-[#C9CED3]">{item.step}</span>
                <h3 className="font-serif text-xl font-bold text-[#F4F5F6] mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A9B1B8] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DIARIO DE 21 DÍAS — $15 USD (PRECIO ÚNICO SIN TACHADO) */}
      <section id="diario" className="py-20 bg-[#0B1F1A]/30 border-b border-emerald-950/60 scroll-mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C9CED3]/30 bg-[#0A0D0B]/90 p-7 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-2 flex justify-center">
              <div className="rounded-xl overflow-hidden border border-[#C9CED3]/20 bg-[#0B1F1A]/60 shadow-xl max-w-xs w-full">
                <Image
                  src="/assets/diary_warrior_mockup.png"
                  alt={t('offerTitle')}
                  width={420}
                  height={420}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-3 text-center lg:text-left">
              <span className="text-xs uppercase tracking-widest text-[#C9CED3] font-semibold">
                {t('offerBadge')}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F4F5F6] mt-2 mb-5">
                {t('offerTitle')}
              </h2>

              <div className="flex items-baseline justify-center lg:justify-start gap-2.5 mb-2">
                <span className="text-5xl sm:text-6xl font-serif font-bold text-[#F4F5F6]">
                  {t('price')}
                </span>
                <span className="text-sm font-semibold text-[#C9CED3]">
                  {t('priceCurrency')}
                </span>
              </div>
              <p className="text-xs text-[#A9B1B8] font-medium mb-7">
                {t('priceNote')}
              </p>

              <div className="space-y-3 text-left mb-8">
                {offerFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C9CED3] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#E5E7EB]">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3">
                <Link
                  href="/checkout"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#E5E7EB] text-[#0A0D0B] font-bold text-sm uppercase tracking-wider hover:bg-white shadow-lg transition-all group"
                >
                  <span>{t('ctaBuy')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ESPACIO EDITORIAL DEL FUNDADOR — JAFETH LÓPEZ */}
      <section id="fundador" className="py-20 border-b border-emerald-950/60 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C9CED3]/20 bg-[#0B1F1A]/55 p-7 sm:p-10 flex flex-col md:flex-row items-center gap-8 shadow-xl">
            <div className="shrink-0">
              {!mentorImageError ? (
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border border-[#C9CED3]/40 bg-[#064E3B]/40 flex items-center justify-center relative shadow-lg">
                  <Image
                    src="/assets/jafeth-mentor.jpg"
                    alt={t('mentorName')}
                    width={160}
                    height={160}
                    unoptimized
                    className="w-full h-full object-cover"
                    onError={() => setMentorImageError(true)}
                  />
                </div>
              ) : (
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl border border-[#C9CED3]/40 bg-gradient-to-br from-[#064E3B] to-[#0A0D0B] flex flex-col items-center justify-center shadow-lg">
                  <User className="w-10 h-10 text-[#C9CED3] mb-1" />
                  <span className="font-serif text-lg font-bold text-[#F4F5F6]">JL</span>
                </div>
              )}
            </div>

            <div className="text-center md:text-left">
              <span className="text-xs uppercase tracking-widest text-[#C9CED3] font-semibold">
                {t('mentorBadge')}
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#F4F5F6] mt-1">
                {t('mentorName')}
              </h2>
              <p className="text-xs text-[#A9B1B8] font-medium uppercase tracking-wider mb-4">
                {t('mentorRole')}
              </p>
              <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed mb-3">
                {t('mentorQuote')}
              </p>
              <p className="text-xs text-[#A9B1B8]/80 italic mb-5">
                {t('mentorPlaceholderNote')}
              </p>
              <a
                href="https://www.instagram.com/lamentedelguerreromt/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C9CED3]/35 bg-[#0A0D0B]/70 text-xs font-medium text-[#E5E7EB] hover:border-[#F4F5F6] hover:text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{t('mentorInstagramLabel')}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GARANTÍA Y CIERRE */}
      <section className="py-24 bg-gradient-to-b from-[#0A0D0B] via-[#064E3B]/25 to-[#0A0D0B]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#064E3B]/60 border border-[#C9CED3]/35 flex items-center justify-center mb-5 text-[#E5E7EB]">
            <Award className="w-7 h-7" />
          </div>

          <span className="text-xs uppercase tracking-widest text-[#C9CED3] font-semibold">
            {t('guaranteeBadge')}
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4F5F6] mt-2 mb-4">
            {t('guaranteeTitle')}
          </h2>

          <p className="text-sm sm:text-base text-[#A9B1B8] leading-relaxed mb-5">
            {t('guaranteeDesc')}
          </p>

          <p className="text-sm font-semibold text-[#E5E7EB] tracking-wide mb-10">
            {t('guaranteeTruth')}
          </p>

          <SectionBuyButton label={t('ctaFinal')} />

          <p className="mt-4 text-xs text-[#A9B1B8]">
            {t('heroSubGuarantee')}
          </p>
        </div>
      </section>
    </div>
  );
}
