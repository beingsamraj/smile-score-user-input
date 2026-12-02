'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { KioskHeader } from '@/components/KioskHeader';
import { BiometricFaceStep } from '@/components/BiometricFaceStep';
import { BiometricFingerprintStep } from '@/components/BiometricFingerprintStep';
import { useEmployeeSession } from '@/context/EmployeeSessionContext';
import { useLanguage } from '@/context/LanguageContext';
import { translateBackendError } from '@/i18n/translations';
import { kioskApi, KIOSK_DEVICE_ID } from '@/lib/api';
import { FingerprintCapturePayload } from '@/types/kiosk';

export default function BiometricLoginPage() {
  const router = useRouter();
  const { setCheckInSession, clearSession } = useEmployeeSession();
  const { t } = useLanguage();

  const [faceImageBase64, setFaceImageBase64] = useState<string | null>(null);
  const [fingerprint, setFingerprint] =
    useState<FingerprintCapturePayload | null>(null);

  const [isVerifying, setIsVerifying] = useState(false);
  const [rawErrorMsg, setRawErrorMsg] = useState<string | null>(null);

  const bothCaptured = Boolean(faceImageBase64 && fingerprint);

  const errorMsg = rawErrorMsg
    ? translateBackendError(rawErrorMsg, t, t.errGenericBiometric)
    : null;

  const handleFaceCapture = (img: string) => {
    setRawErrorMsg(null);
    setFaceImageBase64(img);
  };

  const handleFaceReset = () => {
    setRawErrorMsg(null);
    setFaceImageBase64(null);
    setFingerprint(null);
  };

  const handleVerifyAndLogin = async () => {
    if (!faceImageBase64 || !fingerprint || isVerifying) return;
    setRawErrorMsg(null);
    setIsVerifying(true);
    clearSession();

    try {
      const result = await kioskApi.biometricLogin({
        face_image_base64: faceImageBase64,
        fingerprint_image_base64: fingerprint.imageBase64,
        raw_template_data: fingerprint.rawTemplateData,
        device_id: KIOSK_DEVICE_ID,
      });

      setCheckInSession(result);
      router.push('/emotions');
    } catch (err: unknown) {
      setRawErrorMsg(
        err instanceof Error ? err.message : t.errGenericBiometric
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResetAll = () => {
    setRawErrorMsg(null);
    setFaceImageBase64(null);
    setFingerprint(null);
    clearSession();
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <KioskHeader activeStep={1} />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D2E1F1] bg-[#EAF0F8] px-3 py-1 text-xs font-semibold text-[#142D52]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.loginBadge}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#142D52] sm:text-3xl">
            {t.loginHeading}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">{t.loginSubheading}</p>
        </div>

        {/* Dual-Factor Biometric Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <BiometricFaceStep
            capturedFaceBase64={faceImageBase64}
            onCapture={handleFaceCapture}
            onReset={handleFaceReset}
          />

          <BiometricFingerprintStep
            isUnlocked={Boolean(faceImageBase64)}
            capturedFingerprint={fingerprint}
            onCapture={(payload) => {
              setRawErrorMsg(null);
              setFingerprint(payload);
            }}
            onReset={() => {
              setRawErrorMsg(null);
              setFingerprint(null);
            }}
          />
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div
            role="alert"
            className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={handleResetAll}
              className="shrink-0 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              {t.resetScans}
            </button>
          </div>
        )}

        {/* Primary Verify & Mark Attendance CTA */}
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            disabled={!bothCaptured || isVerifying}
            onClick={handleVerifyAndLogin}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142D52] px-8 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F2341] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 sm:w-auto sm:min-w-[280px]"
          >
            {isVerifying ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                {t.verifyingBiometrics}
              </>
            ) : !bothCaptured ? (
              <>
                <Lock className="h-4 w-4" />
                {t.completeBothSteps}
              </>
            ) : (
              <>
                {t.verifyAndLogin}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          {(faceImageBase64 || fingerprint) && !isVerifying && (
            <button
              type="button"
              onClick={handleResetAll}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              {t.startOver}
            </button>
          )}
        </div>
      </main>

      <footer className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        {t.footerText}
      </footer>
    </div>
  );
}
