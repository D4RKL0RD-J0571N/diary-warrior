'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { Globe } from 'lucide-react';

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (nextLocale: 'es' | 'en') => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div className={`inline-flex items-center gap-1 rounded-full border border-emerald-900/60 bg-[#0B1F1A]/90 px-2 py-1 text-xs backdrop-blur-sm ${className}`}>
      <Globe className="w-3.5 h-3.5 text-[#C9CED3]" />
      <button
        type="button"
        onClick={() => handleLanguageChange('es')}
        className={`px-2 py-0.5 rounded-full transition-all duration-200 font-medium ${
          locale === 'es'
            ? 'bg-[#E5E7EB] text-[#0A0D0B] shadow-sm font-semibold'
            : 'text-[#A9B1B8] hover:text-[#F4F5F6]'
        }`}
      >
        ES
      </button>
      <span className="text-emerald-900/80">|</span>
      <button
        type="button"
        onClick={() => handleLanguageChange('en')}
        className={`px-2 py-0.5 rounded-full transition-all duration-200 font-medium ${
          locale === 'en'
            ? 'bg-[#E5E7EB] text-[#0A0D0B] shadow-sm font-semibold'
            : 'text-[#A9B1B8] hover:text-[#F4F5F6]'
        }`}
      >
        EN
      </button>
    </div>
  );
}
