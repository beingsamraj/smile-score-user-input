'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  Clock,
  Smile,
  Building2,
  IdCard,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import { KioskHeader } from '@/components/KioskHeader';
import { useEmployeeSession } from '@/context/EmployeeSessionContext';
import { useLanguage } from '@/context/LanguageContext';
import { translateEmotionName } from '@/i18n/translations';
import { kioskApi } from '@/lib/api';

const COUNTDOWN_SECONDS = 5;

function formatLocalTime(isoStr: string, locale: string): string {
  const normalized =
    isoStr.endsWith('Z') || isoStr.includes('+') ? isoStr : `${isoStr}Z`;
  const dt = new Date(normalized);
  if (Number.isNaN(dt.getTime())) return isoStr;
  return dt.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function ThankYouPage() {
  const router = useRouter();
  const { session, isHydrated, clearSession } = useEmployeeSession();
  const { locale, t } = useLanguage();

  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
  const [todayCheckins, setTodayCheckins] = useState<number | null>(null);

  const finishAndReset = useCallback(() => {
    clearSession();
    router.replace('/');
  }, [clearSession, router]);

  useEffect(() => {
    if (isHydrated && !session) {
      router.replace('/');
    }
  }, [isHydrated, session, router]);

  useEffect(() => {
    if (!session?.accessToken) return;
    let cancelled = false;
    kioskApi
      .getMySummary(session.accessToken)
      .then((summary) => {
        if (!cancelled) {
          setTodayCheckins(summary.today_checkins);
        }
      })
      .catch(() => {
        // Optional summary — ignore network hiccups on Thank You screen
      });
    return () => {
      cancelled = true;
    };
  }, [session?.accessToken]);

  useEffect(() => {
    if (!isHydrated || !session) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isHydrated, session]);

  useEffect(() => {
    if (isHydrated && session && secondsLeft === 0) {
      finishAndReset();
    }
  }, [isHydrated, session, secondsLeft, finishAndReset]);

  if (!isHydrated || !session) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white text-[#142D52]">
        <RefreshCw className="mb-3 h-7 w-7 animate-spin text-[#142D52]" />
        <p className="text-sm font-medium text-slate-500">
          {t.returningToLogin}
        </p>
      </div>
    );
  }

  const smileScore = session.emotionResult?.smile_score;
  const dominantEmotion = session.emotionResult?.dominant_emotion;

  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const progressRatio = secondsLeft / COUNTDOWN_SECONDS;
  const dashOffset = ringCircumference * (1 - progressRatio);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <KioskHeader activeStep={3} />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full rounded-3xl border border-[#E2E8F0] bg-white p-6 text-center shadow-sm sm:p-8">
          {/* Success Checkmark */}
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {t.checkinMoodRecordedBadge}
          </span>

          <h1 className="mt-3 text-2xl font-extrabold text-[#142D52] sm:text-3xl">
            {t.thankYouPrefix} {session.employee.full_name}!
          </h1>
          <p className="mt-1 text-sm text-slate-500">{t.haveGreatShift}</p>

          {/* Employee Meta */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF0F8] px-3 py-1 text-[#142D52]">
              <IdCard className="h-3.5 w-3.5" />
              {t.employeeIdLabel} {session.employee.employee_id}
            </span>
            {(session.employee.factory_name ||
              session.employee.department_name) && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                <Building2 className="h-3.5 w-3.5" />
                {[
                  session.employee.factory_name,
                  session.employee.department_name,
                ]
                  .filter(Boolean)
                  .join(' • ')}
              </span>
            )}
            {todayCheckins !== null && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700">
                {t.todayCheckinsLabel} {todayCheckins}
              </span>
            )}
          </div>

          {/* Summary Cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Clock className="h-4 w-4" />
                {t.attendanceMarkedTitle}
              </div>
              <p className="mt-2 text-lg font-extrabold text-[#142D52]">
                {formatLocalTime(session.checkInAt, locale)}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {t.faceShort} {(session.faceConfidence * 100).toFixed(0)}% &bull;{' '}
                {t.fingerShort}{' '}
                {(session.fingerprintConfidence * 100).toFixed(0)}%
              </p>
            </div>

            <div className="rounded-2xl border border-[#D2E1F1] bg-[#EAF0F8]/70 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D52]">
                <Smile className="h-4 w-4" />
                {t.smileScoreRecordedTitle}
              </div>
              <p className="mt-2 text-lg font-extrabold text-[#142D52]">
                {smileScore !== undefined
                  ? `${smileScore.toFixed(1)}%`
                  : t.recordedFallback}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                {t.moodLabel}{' '}
                {dominantEmotion
                  ? translateEmotionName(dominantEmotion, t)
                  : t.recordedFallback}
              </p>
            </div>
          </div>

          {/* 5-Second Countdown Ring + Immediate Reset */}
          <div className="mt-7 flex flex-col items-center gap-4 border-t border-slate-100 pt-6">
            <div className="flex items-center gap-3">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="5"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="#142D52"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={dashOffset}
                    className="transition-all duration-700 ease-linear"
                  />
                </svg>
                <span className="absolute text-sm font-extrabold text-[#142D52]">
                  {secondsLeft}
                  {t.secondsUnitShort}
                </span>
              </div>
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t.autoResetLabel}
                </p>
                <p className="text-sm font-semibold text-[#142D52]">
                  {t.returningInPrefix} {secondsLeft}{' '}
                  {secondsLeft === 1 ? t.secondsSingular : t.secondsPlural}...
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={finishAndReset}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142D52] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F2341] sm:w-auto sm:min-w-[260px]"
            >
              <LogOut className="h-4 w-4" />
              {t.doneNextEmployee}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
