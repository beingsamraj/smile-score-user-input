import { RecognitionResult } from '@/types/recognition';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

/**
 * Submits captured face image to the shared FastAPI face recognition endpoint.
 *
 * Privacy Notice:
 * - The raw image is passed only for recognition and not persisted locally.
 * - If the shared FastAPI backend is pending or unreachable, an informative error is returned.
 */
export async function recognizeEmployeeFace(imageBase64: string): Promise<RecognitionResult> {
  const endpoint = `${API_BASE_URL}/recognition/recognize`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ image_base64: imageBase64 }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Recognition endpoint not yet implemented on the FastAPI backend (Pending Integration).');
      }
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.detail || `Backend error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return {
      matched: Boolean(data.matched),
      employee_id: data.employee_id,
      employee_name: data.employee_name,
      confidence: data.confidence,
      message: data.message,
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error('Recognition request timed out. Please check network connectivity.');
      }
      throw error;
    }
    throw new Error('An unexpected error occurred during recognition.');
  }
}
