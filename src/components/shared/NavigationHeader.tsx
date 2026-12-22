'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useAppStore } from '@/context/AppStoreContext';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { Shield, BookOpen, User, ArrowRight, Menu, X } from 'lucide-react';

export function NavigationHeader() {
  const t = useTranslations('common');
  const { currentUser } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAdmin = currentUser?.role === 'ADMIN';

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-950/60 bg-[#0A0D0B]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0" onClick={closeMobile}>
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#064E3B] to-[#0B1F1A] border border-[#C9CED3]/40 flex items-center justify-center shadow-sm group-hover:border-[#E5E7EB] transition-colors">
            <Shield className="w-5 h-5 text-[#E5E7EB]" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-base sm:text-lg tracking-wide text-[#F4F5F6] font-bold leading-tight">
              {t('brand')}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#A9B1B8]/80 font-sans">
              {t('academySubtitle')}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/#filosofia" className="text-[#A9B1B8] hover:text-[#F4F5F6] transition-colors">
            {t('navPhilosophy')}
          </Link>
          <Link href="/#diario" className="text-[#A9B1B8] hover:text-[#F4F5F6] transition-colors">
            {t('navDiary')}
          </Link>
          <Link href="/#fundador" className="text-[#A9B1B8] hover:text-[#F4F5F6] transition-colors">
            {t('navFounder')}
          </Link>
          <Link
            href="/dashboard"
            className="text-[#C9CED3] hover:text-[#F4F5F6] transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            <span>{t('dashboard')}</span>
          </Link>

          {/* CRM / Backoffice link: Strictly visible ONLY if user is ADMIN */}
          {isAdmin && (
            <Link
              href="/admin/dashboard"
              className="text-[#E5E7EB] hover:text-white transition-colors flex items-center gap-1.5 font-medium px-2.5 py-1 rounded bg-[#064E3B]/50 border border-[#C9CED3]/35 text-xs"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{t('admin')}</span>
            </Link>
          )}
        </nav>

        {/* Right side controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          {currentUser ? (
            <Link
              href="/dashboard/profile"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#064E3B]/60 hover:bg-[#064E3B] text-[#F4F5F6] border border-emerald-700/50 text-xs font-medium transition-all shadow-sm"
            >
              <User className="w-3.5 h-3.5 text-[#E5E7EB]" />
              <span>{currentUser.name ? currentUser.name.split(' ')[0] : 'Guerrero'}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[#E5E7EB] text-[#0A0D0B] font-semibold text-xs hover:bg-white transition-colors"
            >
              <span>{t('login')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md border border-emerald-900/70 bg-[#0B1F1A]/80 text-[#E5E7EB] hover:border-[#C9CED3]/60 transition-colors"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-emerald-950/70 bg-[#0A0D0B]/95 px-4 py-4 space-y-2 text-sm">
          <Link href="/#filosofia" onClick={closeMobile} className="block py-2 text-[#A9B1B8] hover:text-[#F4F5F6]">
            {t('navPhilosophy')}
          </Link>
          <Link href="/#diario" onClick={closeMobile} className="block py-2 text-[#A9B1B8] hover:text-[#F4F5F6]">
            {t('navDiary')}
          </Link>
          <Link href="/#fundador" onClick={closeMobile} className="block py-2 text-[#A9B1B8] hover:text-[#F4F5F6]">
            {t('navFounder')}
          </Link>
          <Link href="/dashboard" onClick={closeMobile} className="flex items-center gap-2 py-2 text-[#C9CED3] hover:text-[#F4F5F6]">
            <BookOpen className="w-4 h-4" />
            <span>{t('dashboard')}</span>
          </Link>
          {isAdmin && (
            <Link
              href="/admin/dashboard"
              onClick={closeMobile}
              className="flex items-center gap-2 py-2 text-[#E5E7EB] font-medium"
            >
              <Shield className="w-4 h-4" />
              <span>{t('admin')}</span>
            </Link>
          )}
          <div className="pt-2 border-t border-emerald-950/70">
            {currentUser ? (
              <Link
                href="/dashboard/profile"
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-md bg-[#064E3B]/70 text-[#F4F5F6] border border-emerald-700/50 text-xs font-semibold"
              >
                <User className="w-3.5 h-3.5" />
                <span>{currentUser.name ? currentUser.name.split(' ')[0] : t('dashboard')}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-md bg-[#E5E7EB] text-[#0A0D0B] text-xs font-bold"
              >
                <span>{t('login')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
