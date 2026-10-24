export interface FaceRecognitionRequest {
  image_base64: string; // Base64 data URL or raw base64 jpeg
}

export interface RecognitionResult {
  matched: boolean;
  employee_id?: string;
  employee_name?: string;
  confidence?: number;
  message?: string;
}

export type ScanStatus =
  | 'idle'
  | 'requesting_permission'
  | 'camera_active'
  | 'capturing'
  | 'recognizing'
  | 'success'
  | 'unknown_person'
  | 'error';

export interface ScanError {
  type: 'permission_denied' | 'camera_unavailable' | 'multiple_faces' | 'poor_quality' | 'backend_error' | 'network_error';
  message: string;
}
