'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Shield } from 'lucide-react';

function InstagramIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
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

export function Footer() {
  const t = useTranslations('common');

  return (
    <footer className="border-t border-emerald-950/60 bg-[#0A0D0B] text-[#A9B1B8] text-xs py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded bg-[#064E3B] border border-[#C9CED3]/40 flex items-center justify-center">
            <Shield className="w-4 h-4 text-[#E5E7EB]" />
          </div>
          <div>
            <p className="font-serif font-bold text-[#F4F5F6] text-sm">{t('brand')}</p>
            <p className="text-[11px] text-[#A9B1B8]/80">{t('brandSubtitle')}</p>
          </div>
        </div>

        {/* Disclaimer highlight */}
        <p className="max-w-xl text-center md:text-left text-[11px] text-[#A9B1B8]/70 leading-relaxed">
          {t('disclaimer')}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
          <a
            href="https://www.instagram.com/lamentedelguerreromt/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#C9CED3] hover:text-[#F4F5F6] transition-colors"
            aria-label="Instagram de La Mente del Guerrero"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span>@lamentedelguerreromt</span>
          </a>
          <span className="text-emerald-900">·</span>
          <span>{t('copyright', { year: new Date().getFullYear() })}</span>
        </div>
      </div>
    </footer>
  );
}
