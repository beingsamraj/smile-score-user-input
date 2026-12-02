'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Building2,
  CheckCircle2,
  Clock,
  Fingerprint,
  IdCard,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import { KioskHeader } from '@/components/KioskHeader';
import { EmotionCapturePanel } from '@/components/EmotionCapturePanel';
import { useEmployeeSession } from '@/context/EmployeeSessionContext';
import { SubmitEmotionResponse } from '@/types/kiosk';

function formatCheckInTime(isoStr: string): string {
  const normalized =
    isoStr.endsWith('Z') || isoStr.includes('+') ? isoStr : `${isoStr}Z`;
  const dt = new Date(normalized);
  if (Number.isNaN(dt.getTime())) return isoStr;
  return dt.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function EmotionsPage() {
  const router = useRouter();
  const { session, isHydrated, setEmotionResult, clearSession } =
    useEmployeeSession();

  useEffect(() => {
    if (isHydrated && !session) {
      router.replace('/');
    }
  }, [isHydrated, session, router]);

  if (!isHydrated || !session) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white text-[#142D52]">
        <RefreshCw className="mb-3 h-7 w-7 animate-spin text-[#142D52]" />
        <p className="text-sm font-medium text-slate-500">
          Verifying active check-in session...
        </p>
      </div>
    );
  }

  const handleSubmitted = (result: SubmitEmotionResponse) => {
    setEmotionResult(result);
    router.push('/thank-you');
  };

  const handleSessionExpired = () => {
    clearSession();
    router.replace('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <KioskHeader activeStep={2} />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-8">
        {/* Welcome & Attendance Confirmation Banner */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-bold text-white">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Attendance Marked
            </div>
            <h1 className="text-xl font-extrabold text-[#142D52] sm:text-2xl">
              Welcome, {session.employee.full_name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1">
                <IdCard className="h-3.5 w-3.5 text-[#142D52]" />
                ID: {session.employee.employee_id}
              </span>
              {(session.employee.factory_name ||
                session.employee.department_name) && (
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5 text-[#142D52]" />
                  {[
                    session.employee.factory_name,
                    session.employee.department_name,
                  ]
                    .filter(Boolean)
                    .join(' • ')}
                </span>
              )}
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                <Clock className="h-3.5 w-3.5" />
                Checked in at {formatCheckInTime(session.checkInAt)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800">
              <Fingerprint className="h-3.5 w-3.5 text-emerald-600" />
              Face {(session.faceConfidence * 100).toFixed(0)}% &bull; Finger{' '}
              {(session.fingerprintConfidence * 100).toFixed(0)}%
            </div>
            <button
              type="button"
              onClick={handleSessionExpired}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-rose-600"
            >
              <LogOut className="h-3.5 w-3.5" />
              Cancel / Switch User
            </button>
          </div>
        </div>

        <EmotionCapturePanel
          accessToken={session.accessToken}
          onSubmitted={handleSubmitted}
          onSessionExpired={handleSessionExpired}
        />
      </main>
    </div>
  );
}
