'use client';

import React from 'react';
import { Smile, Cpu, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { LANGUAGE_OPTIONS, LanguageCode } from '@/i18n/translations';

interface KioskHeaderProps {
  activeStep: 1 | 2 | 3;
}

export function KioskHeader({ activeStep }: KioskHeaderProps) {
  const { language, setLanguage, t } = useLanguage();

  const steps = [
    { num: 1, label: t.step1Label },
    { num: 2, label: t.step2Label },
    { num: 3, label: t.step3Label },
  ] as const;

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 lg:flex-row lg:items-center lg:justify-between sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#142D52] text-white shadow-xs">
              <Smile className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-bold tracking-tight text-[#142D52]">
                  {t.brandTitle}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#D2E1F1] bg-[#EAF0F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#142D52]">
                  <Cpu className="h-3 w-3" />
                  {t.terminalBadge}
                </span>
              </div>
              <p className="text-xs text-slate-500">{t.brandSubtitle}</p>
            </div>
          </div>

          {/* Mobile Language Selector */}
          <div className="lg:hidden">
            <label htmlFor="kiosk-lang-mobile" className="sr-only">
              {t.languageLabel}
            </label>
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#D2E1F1] bg-[#EAF0F8] px-2.5 py-1.5 text-xs font-semibold text-[#142D52]">
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <select
                id="kiosk-lang-mobile"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-bold text-[#142D52] focus:outline-none"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.nativeName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          {/* 3-Step Flow Indicator */}
          <nav aria-label={t.brandTitle} className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {steps.map((step, idx) => {
              const isDone = step.num < activeStep;
              const isCurrent = step.num === activeStep;
              return (
                <React.Fragment key={step.num}>
                  <div
                    className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition sm:px-3 ${
                      isCurrent
                        ? 'bg-[#142D52] text-white'
                        : isDone
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                        isCurrent
                          ? 'bg-white text-[#142D52]'
                          : isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-300 text-slate-700'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span>{step.label}</span>
                  </div>
                  {idx < steps.length - 1 && (
                    <span className="text-slate-300 select-none">/</span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Desktop Language Selector */}
          <div className="hidden lg:inline-flex items-center gap-1.5 rounded-xl border border-[#D2E1F1] bg-[#EAF0F8] px-3 py-1.5 text-xs font-semibold text-[#142D52]">
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span>{t.languageLabel}:</span>
            <select
              aria-label={t.languageLabel}
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="cursor-pointer bg-transparent text-xs font-bold text-[#142D52] focus:outline-none"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
