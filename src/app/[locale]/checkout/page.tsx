'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useAppStore } from '@/context/AppStoreContext';
import { Shield, Lock, ArrowRight, Copy, Check, Mail } from 'lucide-react';

const SUPPORT_EMAIL = 'jafeth.empresarial@gmail.com';

export default function CheckoutPage() {
  const t = useTranslations('checkout');
  const tCommon = useTranslations('common');
  const { currentUser } = useAppStore();
  const [email, setEmail] = useState(currentUser?.email || '');
  const [name, setName] = useState(currentUser?.name || '');
  const [copied, setCopied] = useState(false);

  const rawCheckoutUrl =
    process.env.NEXT_PUBLIC_PAYPAL_CHECKOUT_URL ||
    process.env.NEXT_PUBLIC_ONVO_CHECKOUT_URL ||
    process.env.NEXT_PUBLIC_LEMON_SQUEEZY_CHECKOUT_URL ||
    '';

  const hasConfiguredCheckout =
    Boolean(rawCheckoutUrl) &&
    !rawCheckoutUrl.includes('SAMPLE_PAYPAL_LINK') &&
    !rawCheckoutUrl.includes('TU_LINK_DE_PAGO_AQUI');

  const handleCheckout = () => {
    if (!hasConfiguredCheckout) return;

    let targetUrl = rawCheckoutUrl;
    if (targetUrl.includes('lemonsqueezy.com')) {
      const sep = targetUrl.includes('?') ? '&' : '?';
      const params = new URLSearchParams();
      if (email.trim()) params.set('checkout[email]', email.trim());
      if (name.trim()) params.set('checkout[name]', name.trim());
      if (currentUser?.id) params.set('checkout[custom][user_id]', currentUser.id);
      targetUrl = `${targetUrl}${sep}${params.toString()}`;
    }

    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full rounded-2xl border border-emerald-950/80 bg-[#0B1F1A]/85 p-7 sm:p-10 shadow-2xl backdrop-blur-md">
        <div className="text-center mb-7">
          <div className="w-12 h-12 mx-auto rounded-xl bg-[#064E3B] border border-[#C7A86A]/40 flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-[#C7A86A]" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#F4F1E8] mb-2">{t('title')}</h1>
          <p className="text-sm text-[#A8B0AA]">{t('subtitle')}</p>
        </div>

        {/* Product Box */}
        <div className="rounded-xl border border-[#C7A86A]/35 bg-[#064E3B]/20 p-5 mb-6 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#F4F1E8]">{t('productName')}</h3>
            <p className="text-xs text-[#A8B0AA]">{t('productSub')}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="flex items-baseline justify-end gap-2">
              <span className="text-xs text-[#A8B0AA]/60 line-through">$47</span>
              <span className="font-serif text-3xl font-bold text-[#C7A86A]">$15</span>
            </div>
            <span className="text-xs text-[#A8B0AA] block">USD</span>
          </div>
        </div>

        {!currentUser && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 px-4 py-3 mb-5 text-xs text-amber-200 flex items-center justify-between gap-3">
            <span>{t('registerFirstNote')}</span>
            <Link href="/register" className="text-[#C7A86A] font-bold hover:underline shrink-0">
              {tCommon('register')}
            </Link>
          </div>
        )}

        {hasConfiguredCheckout ? (
          <>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-medium text-[#A8B0AA] mb-1">{t('nameLabel')}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('namePlaceholder')}
                  className="w-full rounded-lg border border-emerald-950 bg-[#0A0D0B] px-3.5 py-2.5 text-sm text-[#F4F1E8] focus:border-[#C7A86A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#A8B0AA] mb-1">{t('emailLabel')}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('emailPlaceholder')}
                  className="w-full rounded-lg border border-emerald-950 bg-[#0A0D0B] px-3.5 py-2.5 text-sm text-[#F4F1E8] focus:border-[#C7A86A] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#C7A86A] text-[#0A0D0B] font-extrabold text-sm uppercase tracking-wider hover:bg-[#d8b97c] shadow-xl shadow-[#C7A86A]/15 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              <span>{t('payWithPayPal')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <div className="rounded-xl border border-emerald-900/80 bg-[#0A0D0B]/90 p-6 text-center space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#F4F1E8]">{t('manualTitle')}</h3>
            <p className="text-xs sm:text-sm text-[#A8B0AA] leading-relaxed">{t('manualDesc')}</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Acceso Diario 21 Días ($15 USD)')}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C7A86A] text-[#0A0D0B] font-bold text-xs uppercase tracking-wider hover:bg-[#d8b97c] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{SUPPORT_EMAIL}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-emerald-900 bg-[#0B1F1A] hover:bg-[#064E3B]/60 text-xs text-[#F4F1E8] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#C7A86A]" />}
                <span>{copied ? t('copiedEmail') : t('copyEmailBtn')}</span>
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-center gap-2 text-[11px] text-[#A8B0AA]/80">
          <Lock className="w-3.5 h-3.5 text-[#C7A86A]" />
          <span>{t('securePayment')}</span>
        </div>
      </div>
    </div>
  );
}
