'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import {
  Shield,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Eye,
  Search,
  Compass,
  Play,
  Flame,
  PenTool,
  Sparkles,
  MessageSquareQuote,
  Award,
  Clock,
  User,
} from 'lucide-react';

function SectionBuyButton({ label }: { label: string }) {
  return (
    <div className="mt-10 flex flex-col items-center justify-center gap-2">
      <Link
        href="/checkout"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#C7A86A] text-[#0A0D0B] font-extrabold text-sm uppercase tracking-wider hover:bg-[#d8b97c] shadow-lg shadow-[#C7A86A]/15 transition-all hover:scale-[1.01] active:scale-[0.99] group"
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

  const painPoints = [t('pain1'), t('pain2'), t('pain3'), t('pain4'), t('pain5')];

  const pauseSteps = [
    { letter: t('pauseLetterP'), title: t('pauseTitleP'), desc: t('pauseDescP'), icon: Eye },
    { letter: t('pauseLetterA'), title: t('pauseTitleA'), desc: t('pauseDescA'), icon: Search },
    { letter: t('pauseLetterU'), title: t('pauseTitleU'), desc: t('pauseDescU'), icon: Compass },
    { letter: t('pauseLetterS'), title: t('pauseTitleS'), desc: t('pauseDescS'), icon: Play },
    { letter: t('pauseLetterE'), title: t('pauseTitleE'), desc: t('pauseDescE'), icon: Flame },
  ];

  const day1Questions = [t('day1Q1'), t('day1Q2'), t('day1Q3'), t('day1Q4')];

  const offerFeatures = [
    t('offerFeature1'),
    t('offerFeature2'),
    t('offerFeature3'),
    t('offerFeature4'),
    t('offerFeature5'),
  ];

  const testimonials = [
    {
      name: t('testimonial1Name'),
      text: t('testimonial1Text'),
      slot: t('testimonial1Placeholder'),
    },
    {
      name: t('testimonial2Name'),
      text: t('testimonial2Text'),
      slot: t('testimonial2Placeholder'),
    },
    {
      name: t('testimonial3Name'),
      text: t('testimonial3Text'),
      slot: t('testimonial3Placeholder'),
    },
  ];

  return (
    <div className="flex-1 flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 border-b border-emerald-950/50">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] bg-gradient-to-tr from-[#064E3B]/25 via-[#0B1F1A]/35 to-[#C7A86A]/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C7A86A]/35 bg-[#0B1F1A]/85 px-4 py-1.5 text-xs text-[#C7A86A] mb-6 shadow-sm">
            <Shield className="w-3.5 h-3.5" />
            <span className="font-semibold tracking-wider uppercase">{t('heroBadge')}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F4F1E8] leading-[1.06] mb-6">
            {t('heroTitle')}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-[#F4F1E8]/90 font-medium leading-relaxed mb-4">
            {t('heroSubtitle')}
          </p>

          <p className="max-w-xl mx-auto text-sm text-[#C7A86A] font-medium mb-10">
            {t('heroTruthLine')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/checkout"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-xl bg-[#C7A86A] text-[#0A0D0B] font-extrabold text-sm uppercase tracking-wider hover:bg-[#d8b97c] shadow-xl shadow-[#C7A86A]/15 transition-all hover:scale-[1.01] active:scale-[0.99] group"
            >
              <span>{t('ctaBuy')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/dashboard/day/1"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#0B1F1A] hover:bg-[#064E3B]/70 text-[#F4F1E8] border border-emerald-800/70 text-sm font-semibold transition-all"
            >
              <span>{t('tryDay1Free')}</span>
            </Link>
          </div>

          <p className="mt-4 text-xs text-[#A8B0AA] tracking-wide">
            {t('heroSubGuarantee')}
          </p>
        </div>
      </section>

      {/* 2. SECCIÓN DOLOR — "ESTO ES PARA TI SI..." */}
      <section className="py-20 bg-[#0B1F1A]/30 border-b border-emerald-950/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-[#C7A86A] font-semibold">
              {t('painBadge')}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4F1E8] mt-2 mb-4">
              {t('painTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#A8B0AA] leading-relaxed">
              {t('painSubtitle')}
            </p>
          </div>

          <div className="max-w-2xl mx-auto rounded-2xl border border-emerald-950/80 bg-[#0A0D0B]/80 p-6 sm:p-8 space-y-4 shadow-xl">
            {painPoints.map((pain, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-3 rounded-xl bg-[#0B1F1A]/60 border border-emerald-950/60"
              >
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-[#F4F1E8] font-medium leading-snug">
                  {pain}
                </span>
              </div>
            ))}

            <p className="pt-4 text-center text-sm sm:text-base font-semibold text-[#C7A86A]">
              {t('painClosing')}
            </p>
          </div>

          <SectionBuyButton label={t('ctaBuy')} />
        </div>
      </section>

      {/* 3. SECCIÓN MÉTODO PAUSA — LENGUAJE GUERRERO */}
      <section className="py-20 border-b border-emerald-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-[#C7A86A] font-semibold">
              {t('pauseBadge')}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4F1E8] mt-2 mb-3">
              {t('pauseMethodTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#A8B0AA]">
              {t('pauseMethodSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {pauseSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-emerald-950/80 bg-[#064E3B]/20 p-5 hover:border-[#C7A86A]/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-3xl font-bold text-[#C7A86A]">
                        {step.letter}
                      </span>
                      <Icon className="w-4 h-4 text-emerald-400" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#F4F1E8] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A8B0AA] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <SectionBuyButton label={t('ctaBuy')} />
        </div>
      </section>

      {/* 4. SECCIÓN DÍA 1 — LAS 4 PREGUNTAS REALES COMO GANCHO */}
      <section className="py-20 bg-[#0B1F1A]/30 border-b border-emerald-950/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-[#C7A86A] font-semibold">
              {t('day1Badge')}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F4F1E8] mt-2 mb-4">
              {t('day1Title')}
            </h2>
            <p className="text-sm sm:text-base text-[#A8B0AA]">
              {t('day1Subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {day1Questions.map((question, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-emerald-950/80 bg-[#0A0D0B]/90 p-5 flex items-start gap-3.5"
              >
                <span className="w-7 h-7 rounded-lg bg-[#064E3B] border border-[#C7A86A]/40 text-[#C7A86A] font-serif font-bold text-sm flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <p className="font-serif text-lg text-[#F4F1E8] leading-snug">
                  {question}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-[#C7A86A]/35 bg-[#064E3B]/20 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#0B1F1A] border border-[#C7A86A]/40 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#C7A86A]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#F4F1E8] mb-1">
                  {t('day1MirrorTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#A8B0AA] leading-relaxed">
                  {t('day1MirrorDesc')}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#C7A86A]/35 bg-[#064E3B]/20 p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#0B1F1A] border border-[#C7A86A]/40 flex items-center justify-center shrink-0">
                <PenTool className="w-5 h-5 text-[#C7A86A]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#F4F1E8] mb-1">
                  {t('day1ContractTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#A8B0AA] leading-relaxed">
                  {t('day1ContractDesc')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/checkout"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#C7A86A] text-[#0A0D0B] font-extrabold text-sm uppercase tracking-wider hover:bg-[#d8b97c] shadow-lg transition-all group"
            >
              <span>{t('ctaBuy')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard/day/1"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0B1F1A] hover:bg-[#064E3B]/70 text-[#F4F1E8] border border-emerald-800/70 text-sm font-semibold transition-all"
            >
              <span>{t('tryDay1Free')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN MENTOR + QUÉ RECIBES HOY POR $15 */}
      <section className="py-20 border-b border-emerald-950/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Mentor Jafeth López */}
          <div className="rounded-2xl border border-emerald-950/80 bg-[#0B1F1A]/70 p-6 sm:p-10 flex flex-col md:flex-row items-center gap-8 shadow-xl">
            <div className="shrink-0">
              {!mentorImageError ? (
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-2 border-[#C7A86A]/60 bg-[#064E3B]/40 flex items-center justify-center relative shadow-lg">
                  {/* Reemplazar public/assets/jafeth-mentor.jpg con la foto real de Jafeth */}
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
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl border-2 border-[#C7A86A]/60 bg-gradient-to-br from-[#064E3B] to-[#0A0D0B] flex flex-col items-center justify-center shadow-lg">
                  <User className="w-10 h-10 text-[#C7A86A] mb-1" />
                  <span className="font-serif text-lg font-bold text-[#F4F1E8]">JL</span>
                </div>
              )}
            </div>

            <div className="text-center md:text-left">
              <span className="text-xs uppercase tracking-widest text-[#C7A86A] font-semibold">
                {t('mentorBadge')}
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#F4F1E8] mt-1">
                {t('mentorName')}
              </h2>
              <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-4">
                {t('mentorRole')}
              </p>
              <p className="text-sm sm:text-base text-[#A8B0AA] leading-relaxed italic">
                {t('mentorQuote')}
              </p>
            </div>
          </div>

          {/* Qué recibes hoy por $15 */}
          <div className="max-w-3xl mx-auto text-center">
            <div className="rounded-2xl border border-[#C7A86A]/50 bg-[#0B1F1A]/90 p-8 sm:p-12 shadow-2xl">
              <span className="text-xs uppercase tracking-widest text-[#C7A86A] font-semibold">
                {t('offerBadge')}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4F1E8] mt-2 mb-6">
                {t('offerTitle')}
              </h2>

              <div className="flex items-baseline justify-center gap-4 mb-2">
                <span className="text-xl text-[#A8B0AA]/60 line-through font-serif">
                  {t('priceAnchor')}
                </span>
                <span className="text-5xl sm:text-6xl font-serif font-bold text-[#C7A86A]">
                  {t('price')}
                </span>
                <span className="text-sm font-bold text-[#A8B0AA]">
                  {t('priceCurrency')}
                </span>
              </div>
              <p className="text-xs text-emerald-400 font-medium mb-8">
                {t('priceNote')}
              </p>

              <div className="space-y-3.5 text-left max-w-md mx-auto mb-8">
                {offerFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-[#F4F1E8]">{feature}</span>
                  </div>
                ))}
              </div>

              <SectionBuyButton label={t('ctaBuy')} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECCIÓN PRUEBA SOCIAL — 3 TESTIMONIOS */}
      <section className="py-20 bg-[#0B1F1A]/30 border-b border-emerald-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-[#C7A86A] font-semibold">
              {t('socialBadge')}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F4F1E8] mt-2 mb-3">
              {t('socialTitle')}
            </h2>
            <p className="text-sm text-[#A8B0AA]">
              {t('socialSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-emerald-950/80 bg-[#0A0D0B]/85 p-6 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <MessageSquareQuote className="w-6 h-6 text-[#C7A86A] mb-4" />
                  <p className="text-sm text-[#F4F1E8]/90 leading-relaxed mb-5">
                    {item.text}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#C7A86A] mb-3">{item.name}</p>
                  <div className="rounded-lg border border-dashed border-emerald-800/60 bg-[#0B1F1A]/60 p-3 text-[11px] text-[#A8B0AA]/70 text-center">
                    {item.slot}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <SectionBuyButton label={t('ctaBuy')} />
        </div>
      </section>

      {/* 7. SECCIÓN GARANTÍA Y CIERRE */}
      <section className="py-24 bg-gradient-to-b from-[#0A0D0B] via-[#064E3B]/25 to-[#0A0D0B]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-950/30 px-4 py-1.5 text-xs text-amber-300 mb-6">
            <Clock className="w-3.5 h-3.5" />
            <span className="font-bold uppercase tracking-wider">{t('urgencyBadge')}</span>
          </div>

          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#064E3B]/60 border border-[#C7A86A]/40 flex items-center justify-center mb-5 text-[#C7A86A]">
            <Award className="w-7 h-7" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4F1E8] mb-4">
            {t('guaranteeTitle')}
          </h2>

          <p className="text-sm sm:text-base text-[#A8B0AA] leading-relaxed mb-4">
            {t('guaranteeDesc')}
          </p>

          <p className="text-sm font-bold text-[#C7A86A] uppercase tracking-wider mb-10">
            {t('guaranteeTruth')}
          </p>

          <Link
            href="/checkout"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-5 rounded-xl bg-[#C7A86A] text-[#0A0D0B] font-extrabold text-sm sm:text-base uppercase tracking-wider hover:bg-[#d8b97c] shadow-2xl shadow-[#C7A86A]/20 transition-all hover:scale-[1.01] active:scale-[0.99] group"
          >
            <span>{t('ctaFinal')}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <p className="mt-4 text-xs text-[#A8B0AA]">
            {t('heroSubGuarantee')}
          </p>
        </div>
      </section>
    </div>
  );
}
