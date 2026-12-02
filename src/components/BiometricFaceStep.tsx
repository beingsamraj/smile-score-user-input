'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  Upload,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface BiometricFaceStepProps {
  capturedFaceBase64: string | null;
  onCapture: (imageBase64: string) => void;
  onReset: () => void;
}

export function BiometricFaceStep({
  capturedFaceBase64,
  onCapture,
  onReset,
}: BiometricFaceStepProps) {
  const { t } = useLanguage();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraState, setCameraState] = useState<
    'idle' | 'requesting' | 'active' | 'error'
  >('idle');
  const [errorKey, setErrorKey] = useState<
    | null
    | 'api_unavailable'
    | 'permission_denied'
    | 'no_webcam'
    | 'unable_to_start'
    | 'too_dark'
    | 'overexposed'
  >(null);

  const resolvedErrorMsg = errorKey
    ? {
        api_unavailable: t.errCameraApiUnavailable,
        permission_denied: t.errCameraPermissionDenied,
        no_webcam: t.errNoWebcam,
        unable_to_start: t.errUnableToStartCamera,
        too_dark: t.errTooDark,
        overexposed: t.errOverexposed,
      }[errorKey]
    : null;

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const startCamera = async () => {
    setErrorKey(null);
    setCameraState('requesting');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorKey('api_unavailable');
      setCameraState('error');
      return;
    }

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user',
        },
        audio: false,
      });

      streamRef.current = mediaStream;
      setCameraState('active');

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play().catch(() => {});
      }
    } catch (err: unknown) {
      const obj = err as { name?: string };
      if (obj.name === 'NotAllowedError' || obj.name === 'PermissionDeniedError') {
        setErrorKey('permission_denied');
      } else if (obj.name === 'NotFoundError' || obj.name === 'DevicesNotFoundError') {
        setErrorKey('no_webcam');
      } else {
        setErrorKey('unable_to_start');
      }
      setCameraState('error');
    }
  };

  const captureFromWebcam = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let total = 0;
    const step = 4 * 10;
    for (let i = 0; i < imgData.data.length; i += step) {
      total += (imgData.data[i] + imgData.data[i + 1] + imgData.data[i + 2]) / 3;
    }
    const avgBrightness = total / (imgData.data.length / step);

    if (avgBrightness < 22) {
      setErrorKey('too_dark');
      return;
    }
    if (avgBrightness > 245) {
      setErrorKey('overexposed');
      return;
    }

    const imageBase64 = canvas.toDataURL('image/jpeg', 0.92);
    stopCamera();
    setCameraState('idle');
    setErrorKey(null);
    onCapture(imageBase64);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        stopCamera();
        setCameraState('idle');
        setErrorKey(null);
        onCapture(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRetake = () => {
    setErrorKey(null);
    onReset();
    void startCamera();
  };

  const isCaptured = Boolean(capturedFaceBase64);

  return (
    <section
      className={`flex flex-col rounded-2xl border-2 p-5 transition-all ${
        isCaptured
          ? 'border-emerald-500 bg-emerald-50/30 shadow-sm'
          : 'border-[#E2E8F0] bg-white shadow-xs'
      }`}
    >
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Step Header */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              isCaptured
                ? 'bg-emerald-600 text-white'
                : 'bg-[#EAF0F8] text-[#142D52]'
            }`}
          >
            {isCaptured ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <Camera className="h-5 w-5" />
            )}
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.step1Of2}
            </p>
            <h2 className="text-base font-bold text-[#142D52]">
              {t.faceScanTitle}
            </h2>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isCaptured
              ? 'border border-emerald-200 bg-emerald-100 text-emerald-800'
              : cameraState === 'active'
              ? 'border border-[#D2E1F1] bg-[#EAF0F8] text-[#142D52]'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {isCaptured
            ? t.statusCaptured
            : cameraState === 'active'
            ? t.statusCameraActive
            : t.statusPending}
        </span>
      </div>

      {/* Camera / Preview Viewport */}
      <div className="relative flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`h-full w-full object-cover ${
            !isCaptured && cameraState === 'active' ? 'block' : 'hidden'
          }`}
        />

        {!isCaptured && cameraState === 'active' && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <div className="h-52 w-40 rounded-full border-2 border-dashed border-white/85 shadow-[0_0_0_9999px_rgba(15,23,42,0.45)]" />
            <span className="mt-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white">
              {t.alignFaceHint}
            </span>
          </div>
        )}

        {isCaptured && capturedFaceBase64 && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={capturedFaceBase64}
              alt={t.faceFrameReady}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-emerald-600/95 px-3 py-1 text-xs font-semibold text-white shadow">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.faceFrameReady}
            </div>
          </>
        )}

        {!isCaptured && cameraState === 'idle' && (
          <div className="flex flex-col items-center p-6 text-center text-slate-300">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-800">
              <Camera className="h-7 w-7 text-slate-200" />
            </div>
            <p className="text-sm font-semibold text-white">{t.cameraReadyTitle}</p>
            <p className="mt-1 max-w-xs text-xs text-slate-400">
              {t.cameraReadyDesc}
            </p>
          </div>
        )}

        {!isCaptured && cameraState === 'requesting' && (
          <div className="flex flex-col items-center p-6 text-center text-slate-200">
            <RefreshCw className="mb-3 h-7 w-7 animate-spin text-sky-400" />
            <p className="text-xs font-medium">{t.requestingCamera}</p>
          </div>
        )}

        {!isCaptured && cameraState === 'error' && (
          <div className="flex flex-col items-center p-6 text-center text-rose-200">
            <AlertTriangle className="mb-2 h-8 w-8 text-rose-400" />
            <p className="text-xs font-medium">{resolvedErrorMsg}</p>
          </div>
        )}
      </div>

      {resolvedErrorMsg && cameraState !== 'error' && (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          {resolvedErrorMsg}
        </p>
      )}

      {/* Action Buttons */}
      <div className="mt-4 flex flex-wrap gap-2">
        {!isCaptured && cameraState !== 'active' && (
          <button
            type="button"
            onClick={startCamera}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#142D52] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F2341]"
          >
            <Camera className="h-4 w-4" />
            {t.startCamera}
          </button>
        )}

        {!isCaptured && cameraState === 'active' && (
          <button
            type="button"
            onClick={captureFromWebcam}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            {t.captureFace}
          </button>
        )}

        {isCaptured && (
          <button
            type="button"
            onClick={handleRetake}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#142D52] transition hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
            {t.retakeFace}
          </button>
        )}

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title={t.upload}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D2E1F1] bg-[#EAF0F8] px-3.5 py-2.5 text-xs font-semibold text-[#142D52] transition hover:bg-[#D7E5F3]"
        >
          <Upload className="h-3.5 w-3.5" />
          {t.upload}
        </button>
      </div>
    </section>
  );
}
