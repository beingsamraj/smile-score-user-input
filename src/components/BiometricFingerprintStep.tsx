'use client';

import React, { useRef, useState } from 'react';
import {
  Fingerprint,
  Lock,
  CheckCircle2,
  Usb,
  Upload,
  Cpu,
  RefreshCw,
  AlertTriangle,
} from 'lucide-react';
import {
  captureFromUsbSdk,
  DEFAULT_USB_SCANNER_URL,
  kioskApi,
} from '@/lib/api';
import { useLanguage } from '@/context/LanguageContext';
import { FingerprintCapturePayload } from '@/types/kiosk';

interface BiometricFingerprintStepProps {
  isUnlocked: boolean;
  capturedFingerprint: FingerprintCapturePayload | null;
  onCapture: (payload: FingerprintCapturePayload) => void;
  onReset: () => void;
}

const IS_DEV = process.env.NODE_ENV === 'development';

export function BiometricFingerprintStep({
  isUnlocked,
  capturedFingerprint,
  onCapture,
  onReset,
}: BiometricFingerprintStepProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [sdkUrl, setSdkUrl] = useState(DEFAULT_USB_SCANNER_URL);
  const [simSeed, setSimSeed] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [errorKey, setErrorKey] = useState<
    null | 'empty_payload' | 'bridge_unreachable' | 'sim_failed'
  >(null);

  const isCaptured = Boolean(capturedFingerprint);

  const errorMsg = errorKey
    ? {
        empty_payload: t.errEmptyScannerPayload,
        bridge_unreachable: t.errUsbBridgeUnreachable,
        sim_failed: t.errFpSimulationFailed,
      }[errorKey]
    : null;

  const sourceBadgeLabel = capturedFingerprint
    ? capturedFingerprint.sourceLabel === 'usb'
      ? t.sourceUsbScanner
      : capturedFingerprint.sourceLabel === 'upload'
      ? t.sourceUploadedScan
      : capturedFingerprint.sourceLabel === 'simulate'
      ? t.sourceSimulatedScan
      : capturedFingerprint.sourceLabel
    : '';

  const handleUsbScan = async () => {
    if (!isUnlocked || isScanning) return;
    setErrorKey(null);
    setIsScanning(true);
    try {
      const result = await captureFromUsbSdk(sdkUrl);
      if (!result.imageBase64 && !result.rawTemplateData) {
        setErrorKey('empty_payload');
        return;
      }
      onCapture({
        imageBase64: result.imageBase64,
        rawTemplateData: result.rawTemplateData,
        sourceLabel: 'usb',
      });
    } catch {
      setErrorKey('bridge_unreachable');
    } finally {
      setIsScanning(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !isUnlocked) return;
    setErrorKey(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onCapture({
          imageBase64: reader.result,
          sourceLabel: 'upload',
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSimulatedScan = async () => {
    if (!isUnlocked || isScanning) return;
    setErrorKey(null);
    setIsScanning(true);
    try {
      const cap = await kioskApi.simulateScannerCapture(
        simSeed.trim() || '00064164'
      );
      onCapture({
        imageBase64: cap.image_base64,
        rawTemplateData: cap.raw_template_data,
        sourceLabel: 'simulate',
      });
    } catch {
      setErrorKey('sim_failed');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <section
      className={`flex flex-col rounded-2xl border-2 p-5 transition-all ${
        !isUnlocked
          ? 'border-slate-200 bg-slate-50/80 opacity-75'
          : isCaptured
          ? 'border-emerald-500 bg-emerald-50/30 shadow-sm'
          : 'border-[#E2E8F0] bg-white shadow-xs'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/bmp,image/webp"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Step Header */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              !isUnlocked
                ? 'bg-slate-200 text-slate-500'
                : isCaptured
                ? 'bg-emerald-600 text-white'
                : 'bg-[#EAF0F8] text-[#142D52]'
            }`}
          >
            {!isUnlocked ? (
              <Lock className="h-4 w-4" />
            ) : isCaptured ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <Fingerprint className="h-5 w-5" />
            )}
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.step2Of2}
            </p>
            <h2 className="text-base font-bold text-[#142D52]">
              {t.fingerprintScanTitle}
            </h2>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            !isUnlocked
              ? 'bg-slate-200 text-slate-600'
              : isCaptured
              ? 'border border-emerald-200 bg-emerald-100 text-emerald-800'
              : 'border border-[#D2E1F1] bg-[#EAF0F8] text-[#142D52]'
          }`}
        >
          {!isUnlocked
            ? t.statusLocked
            : isCaptured
            ? t.statusCaptured
            : t.statusReady}
        </span>
      </div>

      {/* Sensor Pad Viewport */}
      <div className="relative flex aspect-4/3 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-900 p-5 text-center">
        {!isUnlocked && (
          <div className="flex flex-col items-center text-slate-400">
            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-slate-800">
              <Lock className="h-7 w-7 text-slate-400" />
            </div>
            <p className="text-sm font-semibold text-slate-200">
              {t.completeStep1First}
            </p>
            <p className="mt-1 max-w-xs text-xs text-slate-400">
              {t.completeStep1Desc}
            </p>
          </div>
        )}

        {isUnlocked && !isCaptured && (
          <div className="flex flex-col items-center">
            <div
              className={`mb-3 flex h-20 w-20 items-center justify-center rounded-full border-2 ${
                isScanning
                  ? 'animate-pulse border-sky-400 bg-sky-500/20 text-sky-300'
                  : 'border-slate-600 bg-slate-800 text-sky-300'
              }`}
            >
              {isScanning ? (
                <RefreshCw className="h-9 w-9 animate-spin" />
              ) : (
                <Fingerprint className="h-10 w-10" />
              )}
            </div>
            <p className="text-sm font-semibold text-white">
              {isScanning ? t.readingSensor : t.sensorReady}
            </p>
            <p className="mt-1 max-w-xs text-xs text-slate-400">
              {t.sensorReadyDesc}
            </p>
          </div>
        )}

        {isUnlocked && isCaptured && capturedFingerprint && (
          <div className="flex flex-col items-center">
            {capturedFingerprint.imageBase64 ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={capturedFingerprint.imageBase64}
                alt={sourceBadgeLabel}
                className="mb-3 h-32 w-28 rounded-lg border-2 border-emerald-400 bg-white object-contain p-1 shadow"
              />
            ) : (
              <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="h-10 w-10" />
              </div>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {sourceBadgeLabel}
            </span>
          </div>
        )}
      </div>

      {errorMsg && (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          {errorMsg}
        </p>
      )}

      {/* Primary Scanner Actions */}
      <div className="mt-4 flex flex-wrap gap-2">
        {!isCaptured ? (
          <>
            <button
              type="button"
              disabled={!isUnlocked || isScanning}
              onClick={handleUsbScan}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#142D52] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F2341] disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Usb className="h-4 w-4" />
              {t.scanSensor}
            </button>
            <button
              type="button"
              disabled={!isUnlocked || isScanning}
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D2E1F1] bg-[#EAF0F8] px-3.5 py-2.5 text-xs font-semibold text-[#142D52] transition hover:bg-[#D7E5F3] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {t.upload}
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setErrorKey(null);
              onReset();
            }}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#142D52] transition hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
            {t.rescanFingerprint}
          </button>
        )}
      </div>

      {/* Hardware URL + Development Simulator */}
      {isUnlocked && !isCaptured && (
        <div className="mt-3 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="usb-sdk-url"
              className="shrink-0 text-[11px] font-semibold text-slate-500"
            >
              {t.sensorBridgeLabel}
            </label>
            <input
              id="usb-sdk-url"
              type="text"
              value={sdkUrl}
              onChange={(e) => setSdkUrl(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 focus:border-[#142D52] focus:outline-none"
            />
          </div>

          {IS_DEV && (
            <div className="flex items-center gap-2 border-t border-slate-200 pt-2">
              <input
                type="text"
                placeholder={t.devSeedPlaceholder}
                value={simSeed}
                onChange={(e) => setSimSeed(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 focus:border-[#142D52] focus:outline-none"
              />
              <button
                type="button"
                disabled={isScanning}
                onClick={handleSimulatedScan}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-900 disabled:opacity-50"
              >
                <Cpu className="h-3.5 w-3.5" />
                {t.simulate}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
