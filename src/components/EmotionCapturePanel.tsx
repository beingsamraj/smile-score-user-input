'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  RefreshCw,
  Smile,
  Meh,
  Sparkles,
  BatteryLow,
  Frown,
  AlertTriangle,
  Upload,
  ArrowRight,
} from 'lucide-react';
import { kioskApi, KIOSK_DEVICE_ID } from '@/lib/api';
import { EmotionPreviewResponse, SubmitEmotionResponse } from '@/types/kiosk';

interface EmotionCapturePanelProps {
  accessToken: string;
  onSubmitted: (result: SubmitEmotionResponse) => void;
  onSessionExpired: () => void;
}

const MOOD_TILES = [
  {
    id: 'happy',
    label: 'Happy',
    sublabel: 'Positive & energized',
    icon: Smile,
    activeClass: 'border-emerald-500 bg-emerald-50 text-emerald-900',
  },
  {
    id: 'neutral',
    label: 'Neutral',
    sublabel: 'Steady & calm',
    icon: Meh,
    activeClass: 'border-[#142D52] bg-[#EAF0F8] text-[#142D52]',
  },
  {
    id: 'surprised',
    label: 'Surprised',
    sublabel: 'Alert & upbeat',
    icon: Sparkles,
    activeClass: 'border-sky-500 bg-sky-50 text-sky-900',
  },
  {
    id: 'tired',
    label: 'Tired',
    sublabel: 'Low energy today',
    icon: BatteryLow,
    activeClass: 'border-amber-500 bg-amber-50 text-amber-900',
  },
  {
    id: 'stressed',
    label: 'Stressed',
    sublabel: 'Feeling pressured',
    icon: Frown,
    activeClass: 'border-rose-500 bg-rose-50 text-rose-900',
  },
] as const;

export function EmotionCapturePanel({
  accessToken,
  onSubmitted,
  onSessionExpired,
}: EmotionCapturePanelProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraState, setCameraState] = useState<
    'idle' | 'requesting' | 'active' | 'error'
  >('idle');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [preview, setPreview] = useState<EmotionPreviewResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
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
    setErrorMsg(null);
    setCameraState('requesting');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg('Camera API unavailable. Upload a photo or choose a mood tile.');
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
      const obj = err as { message?: string };
      setErrorMsg(
        obj.message || 'Unable to access camera. You can still select a mood tile.'
      );
      setCameraState('error');
    }
  };

  const runPreviewAnalysis = async (imageBase64: string) => {
    setIsAnalyzing(true);
    setErrorMsg(null);
    try {
      const res = await kioskApi.analyzeSmilePreview(accessToken, imageBase64);
      setPreview(res);
      setSelectedMood((prev) => prev || res.dominant_emotion);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Smile analysis failed.';
      if (msg.toLowerCase().includes('expired') || msg.toLowerCase().includes('session')) {
        onSessionExpired();
        return;
      }
      setErrorMsg(msg);
      setPreview(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const captureSmileFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageBase64 = canvas.toDataURL('image/jpeg', 0.92);

    stopCamera();
    setCameraState('idle');
    setCapturedImage(imageBase64);
    void runPreviewAnalysis(imageBase64);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        stopCamera();
        setCameraState('idle');
        setCapturedImage(reader.result);
        void runPreviewAnalysis(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setPreview(null);
    setErrorMsg(null);
    void startCamera();
  };

  const handleSubmit = async () => {
    if ((!capturedImage && !selectedMood) || isSubmitting) return;
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const res = await kioskApi.submitEmotion(accessToken, {
        image_base64: capturedImage || undefined,
        dominant_emotion: selectedMood || undefined,
        smile_score: preview?.smile_score,
        notes: notes.trim() || undefined,
        device_id: KIOSK_DEVICE_ID,
      });
      stopCamera();
      onSubmitted(res);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to save emotion check-in.';
      if (msg.toLowerCase().includes('expired') || msg.toLowerCase().includes('session')) {
        onSessionExpired();
        return;
      }
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = Boolean((capturedImage && !isAnalyzing) || selectedMood);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Left: Live Smile Score Scanner */}
      <section className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              OpenCV Smile Engine
            </p>
            <h2 className="text-base font-bold text-[#142D52]">
              Live Smile Score Scan
            </h2>
          </div>

          {preview && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              {preview.smile_score.toFixed(1)}% Smile Score
            </span>
          )}
        </div>

        <div className="relative flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`h-full w-full object-cover ${
              !capturedImage && cameraState === 'active' ? 'block' : 'hidden'
            }`}
          />

          {!capturedImage && cameraState === 'active' && (
            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
              <span className="rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white">
                Give a natural smile and press &quot;Capture Smile Score&quot;
              </span>
            </div>
          )}

          {capturedImage && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={capturedImage}
                alt="Captured smile scan"
                className="h-full w-full object-cover"
              />
              {isAnalyzing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 text-white">
                  <RefreshCw className="mb-2 h-8 w-8 animate-spin text-sky-400" />
                  <p className="text-xs font-semibold">Measuring Smile Score...</p>
                </div>
              )}
              {!isAnalyzing && preview && (
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-slate-900/90 px-3.5 py-2.5 text-white backdrop-blur-xs">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-300">
                      Detected Mood
                    </p>
                    <p className="text-sm font-bold capitalize">
                      {preview.dominant_emotion}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-wider text-slate-300">
                      Smile Score
                    </p>
                    <p className="text-lg font-extrabold text-emerald-400">
                      {preview.smile_score.toFixed(1)}%
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          {!capturedImage && cameraState === 'idle' && (
            <div className="flex flex-col items-center p-6 text-center text-slate-300">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-800">
                <Smile className="h-7 w-7 text-sky-300" />
              </div>
              <p className="text-sm font-semibold text-white">
                Ready for Smile Check-In
              </p>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                Start your camera for an instant Smile Score reading, or select your
                mood on the right.
              </p>
            </div>
          )}

          {!capturedImage && cameraState === 'requesting' && (
            <div className="flex flex-col items-center p-6 text-slate-200">
              <RefreshCw className="mb-2 h-7 w-7 animate-spin text-sky-400" />
              <p className="text-xs font-medium">Opening camera...</p>
            </div>
          )}

          {!capturedImage && cameraState === 'error' && (
            <div className="flex flex-col items-center p-6 text-center text-amber-200">
              <AlertTriangle className="mb-2 h-8 w-8 text-amber-400" />
              <p className="text-xs font-medium">
                Camera unavailable. Upload a photo or choose a mood tile.
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {!capturedImage && cameraState !== 'active' && (
            <button
              type="button"
              onClick={startCamera}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#142D52] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F2341]"
            >
              <Camera className="h-4 w-4" />
              Start Smile Camera
            </button>
          )}

          {!capturedImage && cameraState === 'active' && (
            <button
              type="button"
              onClick={captureSmileFrame}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              Capture Smile Score
            </button>
          )}

          {capturedImage && (
            <button
              type="button"
              onClick={handleRetake}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#142D52] transition hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              Retake Scan
            </button>
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D2E1F1] bg-[#EAF0F8] px-3.5 py-2.5 text-xs font-semibold text-[#142D52] transition hover:bg-[#D7E5F3]"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload
          </button>
        </div>
      </section>

      {/* Right: Mood Confirmation & Notes */}
      <section className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
        <div>
          <div className="mb-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Self Check-In
            </p>
            <h2 className="text-base font-bold text-[#142D52]">
              How are you feeling today?
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Confirm or choose the mood tile that best reflects your shift start.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {MOOD_TILES.map((tile) => {
              const Icon = tile.icon;
              const isSelected = selectedMood === tile.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setSelectedMood(tile.id);
                  }}
                  className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left transition ${
                    isSelected
                      ? tile.activeClass
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      isSelected ? 'bg-white/80' : 'bg-[#EAF0F8] text-[#142D52]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{tile.label}</p>
                    <p className="text-[11px] opacity-80">{tile.sublabel}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <label
              htmlFor="shift-notes"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Shift Note (Optional)
            </label>
            <textarea
              id="shift-notes"
              rows={2}
              maxLength={500}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Anything you'd like to share with HR or your supervisor?"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#142D52] placeholder:text-slate-400 focus:border-[#142D52] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="button"
            disabled={!canSubmit || isSubmitting}
            onClick={handleSubmit}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142D52] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F2341] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Recording Mood...
              </>
            ) : (
              <>
                Submit Mood &amp; Finish
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
