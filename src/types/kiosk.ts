export interface KioskEmployeeProfile {
  id: string;
  employee_id: string;
  full_name: string;
  factory_id?: string | null;
  factory_name?: string | null;
  department_id?: string | null;
  department_name?: string | null;
}

export interface BiometricLoginRequest {
  face_image_base64: string;
  fingerprint_image_base64?: string;
  raw_template_data?: string;
  device_id?: string;
  face_threshold?: number;
  fingerprint_threshold?: number;
}

export interface BiometricLoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  attendance_log_id: string;
  check_in_at: string;
  face_confidence: number;
  fingerprint_confidence: number;
  matched_finger?: string | null;
  verification_mode: string;
  employee: KioskEmployeeProfile;
  message: string;
}

export interface ScannerSimulateResponse {
  image_base64: string;
  raw_template_data: string;
  template_format: string;
  quality_score: number;
  finger_index: number;
  finger_name: string;
}

export interface EmotionPreviewResponse {
  face_detected: boolean;
  smile_score: number;
  confidence: number;
  dominant_emotion: string;
  emotion_breakdown: Record<string, number>;
}

export interface SubmitEmotionRequest {
  image_base64?: string;
  dominant_emotion?: string;
  smile_score?: number;
  notes?: string;
  device_id?: string;
}

export interface SubmitEmotionResponse {
  id: string;
  employee_id: string;
  employee_name: string;
  smile_score: number;
  confidence: number;
  dominant_emotion: string;
  status: string;
  timestamp: string;
  message: string;
}

export interface EmployeeSessionState {
  accessToken: string;
  expiresAt: number;
  attendanceLogId: string;
  checkInAt: string;
  faceConfidence: number;
  fingerprintConfidence: number;
  matchedFinger?: string | null;
  employee: KioskEmployeeProfile;
  emotionResult?: SubmitEmotionResponse | null;
}

export interface FingerprintCapturePayload {
  imageBase64?: string;
  rawTemplateData?: string;
  sourceLabel: string;
}

export interface KioskMeSummaryResponse {
  employee_id: string;
  full_name: string;
  today_checkins: number;
  latest_check_in_at?: string | null;
  latest_smile_score?: number | null;
}
