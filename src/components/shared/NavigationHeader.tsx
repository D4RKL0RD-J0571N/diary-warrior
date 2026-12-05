'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useAppStore } from '@/context/AppStoreContext';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { Shield, BookOpen, User, ArrowRight } from 'lucide-react';

export function NavigationHeader() {
  const t = useTranslations('common');
  const { currentUser } = useAppStore();
  const isAdmin = currentUser?.role === 'ADMIN';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-950/60 bg-[#0A0D0B]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#064E3B] to-[#0B1F1A] border border-[#C7A86A]/40 flex items-center justify-center shadow-sm group-hover:border-[#C7A86A] transition-colors">
            <Shield className="w-5 h-5 text-[#C7A86A]" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-wide text-[#F4F1E8] font-bold">
              {t('brand')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#A8B0AA]/70 -mt-1 font-sans">
              {t('academySubtitle')}
            </span>
          </div>
        </Link>

        {/* Center / Navigation Links */}
        <nav className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm">
          <Link
            href="/dashboard"
            className="text-[#A8B0AA] hover:text-[#C7A86A] transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">{t('dashboard')}</span>
          </Link>

          {/* CRM / Backoffice link: Strictly visible ONLY if user is ADMIN */}
          {isAdmin && (
            <Link
              href="/admin/dashboard"
              className="text-[#C7A86A] hover:text-[#e4cf9d] transition-colors flex items-center gap-1.5 font-medium px-2 py-0.5 rounded bg-[#064E3B]/40 border border-[#C7A86A]/30"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('admin')}</span>
            </Link>
          )}
        </nav>

        {/* Right side controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          {currentUser ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard/profile"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md bg-[#064E3B]/60 hover:bg-[#064E3B] text-[#F4F1E8] border border-emerald-700/40 text-xs font-medium transition-all shadow-sm"
              >
                <User className="w-3.5 h-3.5 text-[#C7A86A]" />
                <span className="hidden sm:inline">{currentUser.name ? currentUser.name.split(' ')[0] : 'Guerrero'}</span>
              </Link>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[#C7A86A] text-[#0A0D0B] font-semibold text-xs hover:bg-[#d8b97c] transition-colors"
            >
              <span>{t('login')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
