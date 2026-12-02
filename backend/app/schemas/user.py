from datetime import datetime
from typing import Optional, Dict
from pydantic import BaseModel, Field


class KioskBiometricLoginRequest(BaseModel):
    face_image_base64: str = Field(..., min_length=10)
    fingerprint_image_base64: Optional[str] = None
    raw_template_data: Optional[str] = None
    device_id: Optional[str] = "KIOSK-GATE-01"
    face_threshold: Optional[float] = Field(default=0.65, ge=0.3, le=0.99)
    fingerprint_threshold: Optional[float] = Field(default=0.70, ge=0.3, le=0.99)


class KioskEmployeeProfile(BaseModel):
    id: str
    employee_id: str
    full_name: str
    factory_id: Optional[str] = None
    factory_name: Optional[str] = None
    department_id: Optional[str] = None
    department_name: Optional[str] = None


class KioskBiometricLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    attendance_log_id: str
    check_in_at: datetime
    face_confidence: float
    fingerprint_confidence: float
    matched_finger: Optional[str] = None
    verification_mode: str = "face_and_fingerprint"
    employee: KioskEmployeeProfile
    message: str


class KioskScannerSimulateRequest(BaseModel):
    seed_key: str = "00064164"
    scan_variation: int = 0
    finger_index: int = 2
    finger_name: str = "Right Index"


class KioskScannerSimulateResponse(BaseModel):
    image_base64: str
    raw_template_data: str
    template_format: str = "OPENCV_RIDGE_128"
    quality_score: float
    finger_index: int
    finger_name: str


class KioskAnalyzePreviewRequest(BaseModel):
    image_base64: str = Field(..., min_length=10)


class KioskAnalyzePreviewResponse(BaseModel):
    face_detected: bool
    smile_score: float
    confidence: float
    dominant_emotion: str
    emotion_breakdown: Dict[str, float]


class KioskSubmitEmotionRequest(BaseModel):
    image_base64: Optional[str] = None
    dominant_emotion: Optional[str] = None
    smile_score: Optional[float] = Field(default=None, ge=0.0, le=100.0)
    notes: Optional[str] = Field(default=None, max_length=500)
    device_id: Optional[str] = "KIOSK-GATE-01"


class KioskSubmitEmotionResponse(BaseModel):
    id: str
    employee_id: str
    employee_name: str
    smile_score: float
    confidence: float
    dominant_emotion: str
    status: str
    timestamp: datetime
    message: str


class KioskMeSummaryResponse(BaseModel):
    employee_id: str
    full_name: str
    today_checkins: int
    latest_check_in_at: Optional[datetime] = None
    latest_smile_score: Optional[float] = None
