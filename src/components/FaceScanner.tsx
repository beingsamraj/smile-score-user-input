'use strict';
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Camera, RefreshCw, AlertTriangle, CheckCircle, ShieldAlert, UserX, UserCheck } from 'lucide-react';
import { recognizeEmployeeFace } from '@/services/api';
import { RecognitionResult, ScanStatus, ScanError } from '@/types/recognition';

export default function FaceScanner() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [status, setStatus] = useState<ScanStatus>('idle');
  const [error, setError] = useState<ScanError | null>(null);
  const [recognizedEmployee, setRecognizedEmployee] = useState<RecognitionResult | null>(null);
  const [guideHint, setGuideHint] = useState<string>('Center your face within the frame in good lighting.');

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  }, [stream]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const startCamera = async () => {
    setError(null);
    setRecognizedEmployee(null);
    setStatus('requesting_permission');
    setGuideHint('Requesting camera permission...');

    // Security check: mediaDevices requires HTTPS or localhost
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError({
        type: 'camera_unavailable',
        message: 'Camera API is not supported in this browser or requires a secure HTTPS connection.',
      });
      setStatus('error');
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

      setStream(mediaStream);
      setStatus('camera_active');
      setGuideHint('Position your face inside the circle, look forward and hold still.');

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play().catch(() => {});
      }
    } catch (err: unknown) {
      const errorObj = err as { name?: string; message?: string };
      if (errorObj.name === 'NotAllowedError' || errorObj.name === 'PermissionDeniedError') {
        setError({
          type: 'permission_denied',
          message: 'Camera access was denied. Please allow camera permissions in your browser to proceed.',
        });
      } else if (errorObj.name === 'NotFoundError' || errorObj.name === 'DevicesNotFoundError') {
        setError({
          type: 'camera_unavailable',
          message: 'No camera hardware found on this device.',
        });
      } else {
        setError({
          type: 'camera_unavailable',
          message: errorObj.message || 'Unable to access camera.',
        });
      }
      setStatus('error');
    }
  };

  const captureFrame = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setStatus('capturing');
    setGuideHint('Capturing high quality frame...');

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setError({
        type: 'poor_quality',
        message: 'Unable to initialize image processor.',
      });
      setStatus('error');
      return;
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Basic quality check on brightness / illumination
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let totalBrightness = 0;
    const step = 4 * 10; // sample every 10th pixel for efficiency
    for (let i = 0; i < imgData.data.length; i += step) {
      const r = imgData.data[i];
      const g = imgData.data[i + 1];
      const b = imgData.data[i + 2];
      totalBrightness += (r + g + b) / 3;
    }
    const avgBrightness = totalBrightness / (imgData.data.length / step);

    if (avgBrightness < 25) {
      setError({
        type: 'poor_quality',
        message: 'Lighting is too dark. Please move to a brighter environment and retry.',
      });
      setStatus('error');
      return;
    } else if (avgBrightness > 240) {
      setError({
        type: 'poor_quality',
        message: 'Image is overexposed or too bright. Please adjust your lighting and retry.',
      });
      setStatus('error');
      return;
    }

    const imageBase64 = canvas.toDataURL('image/jpeg', 0.92);

    // Send frame to FastAPI backend
    setStatus('recognizing');
    setGuideHint('Verifying face with backend recognition service...');

    try {
      const result = await recognizeEmployeeFace(imageBase64);
      if (result.matched && result.employee_name) {
        setRecognizedEmployee(result);
        setStatus('success');
        stopCamera();
      } else {
        setStatus('unknown_person');
        stopCamera();
      }
    } catch (apiErr: unknown) {
      const message = apiErr instanceof Error ? apiErr.message : 'Recognition service failed.';
      const isNetwork = message.toLowerCase().includes('failed to fetch') || message.toLowerCase().includes('network');
      setError({
        type: isNetwork ? 'network_error' : 'backend_error',
        message: message,
      });
      setStatus('error');
      stopCamera();
    }
  };

  const handleRetry = () => {
    stopCamera();
    setStatus('idle');
    setError(null);
    setRecognizedEmployee(null);
    setGuideHint('Center your face within the frame in good lighting.');
  };

  return (
    <div className="w-full max-w-2xl bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200/80 p-6 md:p-8 flex flex-col items-center">
      {/* Hidden processing canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Employee Face Recognition</h2>
        <p className="text-sm text-slate-500 mt-1">Smile Score Attendance & Recognition Terminal</p>
      </div>

      {/* Guide Banner */}
      <div className="w-full mb-4 px-4 py-2.5 rounded-lg bg-blue-50/80 border border-blue-100 flex items-center gap-2 text-xs text-blue-700">
        <span className="font-semibold uppercase tracking-wider">Guide:</span>
        <span className="truncate">{guideHint}</span>
      </div>

      {/* Viewport area */}
      <div className="relative w-full aspect-4/3 max-w-md bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-slate-200 shadow-inner">
        {/* Live video */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${
            status === 'camera_active' || status === 'capturing' ? 'block' : 'hidden'
          }`}
        />

        {/* Framing Oval Overlay */}
        {(status === 'camera_active' || status === 'capturing') && (
          <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
            <div className="w-56 h-72 border-2 border-dashed border-white/80 rounded-full shadow-[0_0_0_9999px_rgba(0,0,0,0.4)] animate-pulse" />
            <p className="absolute bottom-6 text-xs text-white/90 font-medium px-3 py-1 bg-black/60 rounded-full">
              Align face inside the oval
            </p>
          </div>
        )}

        {/* Idle State */}
        {status === 'idle' && (
          <div className="flex flex-col items-center text-slate-400 p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-3 text-slate-300">
              <Camera className="w-8 h-8" />
            </div>
            <p className="font-medium text-slate-200">Camera Inactive</p>
            <p className="text-xs text-slate-400 mt-1 max-w-xs">
              Click &quot;Start Face Scan&quot; to begin employee verification.
            </p>
          </div>
        )}

        {/* Requesting Permission */}
        {status === 'requesting_permission' && (
          <div className="flex flex-col items-center text-slate-300 p-6 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-blue-400 mb-3" />
            <p className="text-sm font-medium">Waiting for camera permission...</p>
          </div>
        )}

        {/* Recognizing backend state */}
        {status === 'recognizing' && (
          <div className="flex flex-col items-center text-white p-6 text-center bg-slate-900/90 absolute inset-0 justify-center">
            <RefreshCw className="w-10 h-10 animate-spin text-blue-500 mb-3" />
            <p className="text-sm font-semibold">Analyzing Biometrics...</p>
            <p className="text-xs text-slate-400 mt-1">Connecting to FastAPI recognition service</p>
          </div>
        )}

        {/* Success Match State */}
        {status === 'success' && recognizedEmployee && (
          <div className="flex flex-col items-center justify-center bg-emerald-950/95 absolute inset-0 p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
              <UserCheck className="w-9 h-9" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Employee Verified</span>
            <h3 className="text-xl font-bold text-white mt-1">{recognizedEmployee.employee_name}</h3>
            <p className="text-xs text-emerald-300 mt-1">ID: {recognizedEmployee.employee_id || 'N/A'}</p>
            {recognizedEmployee.confidence && (
              <span className="text-[11px] text-emerald-400/80 mt-2">
                Match confidence: {(recognizedEmployee.confidence * 100).toFixed(1)}%
              </span>
            )}
          </div>
        )}

        {/* Unknown Person State */}
        {status === 'unknown_person' && (
          <div className="flex flex-col items-center justify-center bg-amber-950/95 absolute inset-0 p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3">
              <UserX className="w-9 h-9" />
            </div>
            <h3 className="text-lg font-bold text-white">Unknown Person</h3>
            <p className="text-xs text-amber-300/80 mt-1 max-w-xs">
              No matching employee record found in the database. Please contact HR or retry.
            </p>
          </div>
        )}

        {/* Error State */}
        {status === 'error' && error && (
          <div className="flex flex-col items-center justify-center bg-rose-950/95 absolute inset-0 p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mb-3">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h4 className="text-base font-semibold text-white">Capture / Verification Notice</h4>
            <p className="text-xs text-rose-200 mt-2 max-w-xs">{error.message}</p>
            {error.type === 'backend_error' && (
              <span className="mt-3 text-[11px] px-2.5 py-1 bg-rose-900/60 text-rose-300 border border-rose-800 rounded-md">
                FastAPI Backend pending or endpoint unavailable
              </span>
            )}
          </div>
        )}
      </div>

      {/* Action Controls */}
      <div className="mt-6 flex flex-wrap gap-3 items-center justify-center w-full">
        {status === 'idle' && (
          <button
            onClick={startCamera}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl transition shadow-md hover:shadow flex items-center justify-center gap-2"
          >
            <Camera className="w-4 h-4" />
            Start Face Scan
          </button>
        )}

        {status === 'camera_active' && (
          <button
            onClick={captureFrame}
            className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-xl transition shadow-md hover:shadow flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            Capture & Verify Face
          </button>
        )}

        {(status === 'success' || status === 'unknown_person' || status === 'error') && (
          <button
            onClick={handleRetry}
            className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white font-medium text-sm rounded-xl transition shadow-md hover:shadow flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Scan Again / Retry
          </button>
        )}
      </div>

      {/* Privacy Notice Card */}
      <div className="mt-8 w-full border-t border-slate-100 pt-4 flex items-start gap-2 text-slate-400 text-[11px] leading-relaxed">
        <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p>
          <strong>Privacy & Security:</strong> Captured facial frames are transmitted in real time strictly for verification
          and are never stored in your browser or local storage. Basic face matching does not guarantee liveness or replace
          multifactor security.
        </p>
      </div>
    </div>
  );
}
