'use client';

import FaceScanner from '@/components/FaceScanner';
import { Smile } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Brand Header */}
      <header className="mb-8 flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-2 bg-white/80 px-4 py-1.5 rounded-full shadow-xs border border-blue-100">
          <Smile className="w-5 h-5 text-blue-600" />
          <span className="text-xs font-semibold tracking-wide text-blue-900 uppercase">Smile Score</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Employee Face Recognition Portal
        </h1>
        <p className="text-sm text-slate-600 mt-2 max-w-md">
          Fast, touchless camera-based face verification for workplace check-in and engagement tracking.
        </p>
      </header>

      {/* Main Face Scanning Interface */}
      <FaceScanner />

      {/* Footer Info */}
      <footer className="mt-8 text-center text-xs text-slate-400">
        Smile Score User Terminal &bull; Connects to Shared FastAPI Backend
      </footer>
    </main>
  );
}
