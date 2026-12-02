import {
  BiometricLoginRequest,
  BiometricLoginResponse,
  EmotionPreviewResponse,
  KioskMeSummaryResponse,
  ScannerSimulateResponse,
  SubmitEmotionRequest,
  SubmitEmotionResponse,
} from '@/types/kiosk';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8001/api/v1';

export const KIOSK_DEVICE_ID =
  process.env.NEXT_PUBLIC_KIOSK_DEVICE_ID || 'KIOSK-GATE-01';

export const DEFAULT_USB_SCANNER_URL =
  process.env.NEXT_PUBLIC_USB_SCANNER_URL || 'http://127.0.0.1:11100/rd/capture';

async function requestJson<T>(
  path: string,
  options: RequestInit = {},
  timeoutMs = 15000
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => null);
      const detail =
        typeof errBody?.detail === 'string'
          ? errBody.detail
          : `Request failed (${res.status} ${res.statusText})`;
      throw new Error(detail);
    }

    return (await res.json()) as T;
  } catch (err: unknown) {
    if (err instanceof Error) {
      if (err.name === 'AbortError') {
        throw new Error('Request timed out. Please verify the User Backend (:8001) is running.');
      }
      if (err.message.toLowerCase().includes('failed to fetch')) {
        throw new Error(
          `Cannot reach User Panel Backend at ${API_BASE_URL}. Ensure port 8001 is running.`
        );
      }
      throw err;
    }
    throw new Error('Unexpected network error.');
  } finally {
    clearTimeout(timer);
  }
}

export const kioskApi = {
  biometricLogin(payload: BiometricLoginRequest): Promise<BiometricLoginResponse> {
    return requestJson<BiometricLoginResponse>('/user/biometric-login', {
      method: 'POST',
      body: JSON.stringify({
        device_id: KIOSK_DEVICE_ID,
        ...payload,
      }),
    });
  },

  simulateScannerCapture(seedKey: string): Promise<ScannerSimulateResponse> {
    return requestJson<ScannerSimulateResponse>('/user/scanner/simulate', {
      method: 'POST',
      body: JSON.stringify({
        seed_key: seedKey,
        scan_variation: 0,
        finger_index: 2,
        finger_name: 'Right Index',
      }),
    });
  },

  analyzeSmilePreview(token: string, imageBase64: string): Promise<EmotionPreviewResponse> {
    return requestJson<EmotionPreviewResponse>('/user/analyze-preview', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ image_base64: imageBase64 }),
    });
  },

  submitEmotion(token: string, payload: SubmitEmotionRequest): Promise<SubmitEmotionResponse> {
    return requestJson<SubmitEmotionResponse>('/user/emotions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        device_id: KIOSK_DEVICE_ID,
        ...payload,
      }),
    });
  },

  getMySummary(token: string): Promise<KioskMeSummaryResponse> {
    return requestJson<KioskMeSummaryResponse>('/user/me/summary', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};

export async function captureFromUsbSdk(
  sdkUrl: string = DEFAULT_USB_SCANNER_URL
): Promise<{ imageBase64?: string; rawTemplateData?: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(sdkUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ timeout: 10000, quality: 60 }),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`USB scanner service returned HTTP ${res.status}`);
    }

    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const json = await res.json();
      return {
        imageBase64: json.image_base64 || json.BMPBase64 || json.ImageData,
        rawTemplateData:
          json.template || json.TemplateBase64 || json.ISOTemplateBase64,
      };
    }

    const text = await res.text();
    const dataMatch = text.match(/<Data[^>]*>([^<]+)<\/Data>/i);
    return {
      rawTemplateData: dataMatch ? dataMatch[1] : text.trim(),
    };
  } finally {
    clearTimeout(timer);
  }
}
