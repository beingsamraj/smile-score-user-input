'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from 'react';
import {
  BiometricLoginResponse,
  EmployeeSessionState,
  SubmitEmotionResponse,
} from '@/types/kiosk';

const SESSION_STORAGE_KEY = 'smile_score_employee_kiosk_session';
const SESSION_EVENT = 'smile-score-session-change';

let cachedRaw: string | null = null;
let cachedParsed: EmployeeSessionState | null = null;

function subscribeSession(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(SESSION_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(SESSION_EVENT, handler);
  };
}

function getSessionSnapshot(): EmployeeSessionState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (raw === cachedRaw) {
      if (cachedParsed && cachedParsed.expiresAt <= Date.now()) {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
        cachedRaw = null;
        cachedParsed = null;
      }
      return cachedParsed;
    }

    if (!raw) {
      cachedRaw = null;
      cachedParsed = null;
      return null;
    }

    const parsed = JSON.parse(raw) as EmployeeSessionState;
    if (!parsed.expiresAt || parsed.expiresAt <= Date.now()) {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      cachedRaw = null;
      cachedParsed = null;
      return null;
    }

    cachedRaw = raw;
    cachedParsed = parsed;
    return parsed;
  } catch {
    cachedRaw = null;
    cachedParsed = null;
    return null;
  }
}

function getServerSessionSnapshot(): EmployeeSessionState | null {
  return null;
}

function subscribeHydrated(): () => void {
  return () => {};
}

function writeSessionStorage(next: EmployeeSessionState | null) {
  if (typeof window === 'undefined') return;
  try {
    if (next) {
      const serialized = JSON.stringify(next);
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedParsed = next;
    } else {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      cachedRaw = null;
      cachedParsed = null;
    }
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event(SESSION_EVENT));
}

interface EmployeeSessionContextValue {
  session: EmployeeSessionState | null;
  isHydrated: boolean;
  setCheckInSession: (loginRes: BiometricLoginResponse) => void;
  setEmotionResult: (emotion: SubmitEmotionResponse) => void;
  clearSession: () => void;
}

const EmployeeSessionContext = createContext<EmployeeSessionContextValue | undefined>(
  undefined
);

export function EmployeeSessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = useSyncExternalStore(
    subscribeSession,
    getSessionSnapshot,
    getServerSessionSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false
  );

  const setCheckInSession = useCallback((loginRes: BiometricLoginResponse) => {
    const next: EmployeeSessionState = {
      accessToken: loginRes.access_token,
      expiresAt: Date.now() + loginRes.expires_in * 1000,
      attendanceLogId: loginRes.attendance_log_id,
      checkInAt: loginRes.check_in_at,
      faceConfidence: loginRes.face_confidence,
      fingerprintConfidence: loginRes.fingerprint_confidence,
      matchedFinger: loginRes.matched_finger,
      employee: loginRes.employee,
      emotionResult: null,
    };
    writeSessionStorage(next);
  }, []);

  const setEmotionResult = useCallback((emotion: SubmitEmotionResponse) => {
    const current = getSessionSnapshot();
    if (!current) return;
    writeSessionStorage({
      ...current,
      emotionResult: emotion,
    });
  }, []);

  const clearSession = useCallback(() => {
    writeSessionStorage(null);
  }, []);

  return (
    <EmployeeSessionContext.Provider
      value={{
        session,
        isHydrated,
        setCheckInSession,
        setEmotionResult,
        clearSession,
      }}
    >
      {children}
    </EmployeeSessionContext.Provider>
  );
}

export function useEmployeeSession(): EmployeeSessionContextValue {
  const ctx = useContext(EmployeeSessionContext);
  if (!ctx) {
    throw new Error('useEmployeeSession must be used within EmployeeSessionProvider');
  }
  return ctx;
}
