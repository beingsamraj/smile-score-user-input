'use client';

import React from 'react';
import { Smile, Cpu } from 'lucide-react';
import { KIOSK_DEVICE_ID } from '@/lib/api';

interface KioskHeaderProps {
  activeStep: 1 | 2 | 3;
}

const STEPS = [
  { num: 1, label: 'Biometric Login' },
  { num: 2, label: 'Mood & Smile' },
  { num: 3, label: 'Done' },
] as const;

export function KioskHeader({ activeStep }: KioskHeaderProps) {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142D52] text-white shadow-xs">
            <Smile className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-[#142D52]">
                Smile Score Kiosk
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D2E1F1] bg-[#EAF0F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#142D52]">
                <Cpu className="h-3 w-3" />
                {KIOSK_DEVICE_ID}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Touchless Attendance &amp; Workplace Wellbeing Check-In
            </p>
          </div>
        </div>

        {/* 3-Step Flow Indicator */}
        <nav aria-label="Check-in steps" className="flex items-center gap-2">
          {STEPS.map((step, idx) => {
            const isDone = step.num < activeStep;
            const isCurrent = step.num === activeStep;
            return (
              <React.Fragment key={step.num}>
                <div
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                    isCurrent
                      ? 'bg-[#142D52] text-white'
                      : isDone
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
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
                {idx < STEPS.length - 1 && (
                  <span className="text-slate-300 select-none">/</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
