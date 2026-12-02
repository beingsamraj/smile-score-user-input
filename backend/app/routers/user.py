import hashlib
import json
from datetime import datetime, timedelta, timezone
from typing import Optional, Tuple, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.logging import logger
from app.core.security import create_access_token
from app.database.session import get_db
from app.routers.deps import get_current_employee
from app.models.models import (
    Employee,
    Factory,
    Department,
    FaceTemplate,
    FingerprintRecord,
    AttendanceLog,
    EmotionLog,
)
from app.schemas.user import (
    KioskBiometricLoginRequest,
    KioskBiometricLoginResponse,
    KioskEmployeeProfile,
    KioskScannerSimulateRequest,
    KioskScannerSimulateResponse,
    KioskAnalyzePreviewRequest,
    KioskAnalyzePreviewResponse,
    KioskSubmitEmotionRequest,
    KioskSubmitEmotionResponse,
    KioskMeSummaryResponse,
)
from app.services.emotion_engine import analyze_smile_from_image
from app.services.face_engine import (
    decode_base64_image as decode_face_base64,
    detect_and_crop_face,
    extract_face_embedding,
    decompress_embedding,
    compute_cosine_similarity,
)
from app.services.fingerprint_engine import (
    decode_base64_image as decode_fp_base64,
    enhance_and_crop_fingerprint,
    extract_ridge_embedding,
    extract_vector_from_sdk_payload,
    decompress_vector,
    decompress_text_template,
    compute_fingerprint_similarity,
    generate_synthetic_fingerprint_base64,
)

router = APIRouter(prefix="/user", tags=["User Kiosk Biometrics"])


def _extract_face_probe(face_image_base64: str):
    probe_img = decode_face_base64(face_image_base64)
    if probe_img is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid face camera image supplied.",
        )
    ok, cropped, _, msg = detect_and_crop_face(probe_img, target_size=(128, 128))
    if not ok or cropped is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=msg or "No face detected in camera frame.",
        )
    return extract_face_embedding(cropped)


def _extract_fp_probe(
    fingerprint_image_base64: Optional[str],
    raw_template_data: Optional[str],
) -> Tuple[object, Optional[str]]:
    probe_raw = raw_template_data.strip() if raw_template_data else None
    if fingerprint_image_base64:
        img = decode_fp_base64(fingerprint_image_base64)
        if img is None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid fingerprint scan image.",
            )
        ok, enhanced, _, msg = enhance_and_crop_fingerprint(img)
        if not ok or enhanced is None:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=msg)
        return extract_ridge_embedding(enhanced), probe_raw

    if probe_raw:
        return extract_vector_from_sdk_payload(probe_raw), probe_raw

    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="Provide either a fingerprint image scan or a raw SDK template payload.",
    )


@router.post("/biometric-login", response_model=KioskBiometricLoginResponse)
def biometric_login(
    req: KioskBiometricLoginRequest,
    db: Session = Depends(get_db),
):
    """
    Dual-biometric employee kiosk login:
    1. Matches Face 1:N against face_templates of active, non-deleted employees.
    2. Matches Fingerprint 1:N against fingerprint_records of active, non-deleted employees.
    3. Verifies both biometrics belong to the same active employee.
    4. Writes a timestamped row into attendance_logs and returns a 15-min Employee JWT.
    """
    active_employees = (
        db.query(Employee)
        .filter(Employee.is_deleted == False, Employee.is_active == True)
        .all()
    )
    active_emp_map = {emp.id: emp for emp in active_employees}
    if not active_emp_map:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No active employees found in the system.",
        )

    # Step A: 1:N Face verification
    face_probe_vec = _extract_face_probe(req.face_image_base64)
    face_templates = (
        db.query(FaceTemplate)
        .filter(FaceTemplate.employee_id.in_(list(active_emp_map.keys())))
        .all()
    )
    if not face_templates:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No enrolled face templates found for active employees. Please enroll in Admin Panel first.",
        )

    best_face_score = 0.0
    best_face_emp_id: Optional[str] = None
    for tpl in face_templates:
        if not tpl.embedding:
            continue
        try:
            vec = decompress_embedding(tpl.embedding)
            score = compute_cosine_similarity(face_probe_vec, vec)
            if score > best_face_score:
                best_face_score = score
                best_face_emp_id = tpl.employee_id
        except Exception:
            continue

    face_threshold = req.face_threshold or 0.65
    if not best_face_emp_id or best_face_score < face_threshold:
        pct = round(best_face_score * 100.0, 1)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Face not recognized ({pct}% below {int(face_threshold * 100)}% threshold). Please align your face clearly and retry.",
        )

    # Step B: 1:N Fingerprint verification
    fp_probe_vec, fp_probe_raw = _extract_fp_probe(
        req.fingerprint_image_base64, req.raw_template_data
    )
    fp_records = (
        db.query(FingerprintRecord)
        .filter(FingerprintRecord.employee_id.in_(list(active_emp_map.keys())))
        .all()
    )
    if not fp_records:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No enrolled fingerprint templates found for active employees. Please enroll in Admin Panel first.",
        )

    best_fp_score = 0.0
    best_fp_emp_id: Optional[str] = None
    best_fp_finger: Optional[str] = None

    face_emp_fp_score = 0.0
    face_emp_fp_finger: Optional[str] = None

    for rec in fp_records:
        try:
            enrolled_vec = decompress_vector(rec.embedding) if rec.embedding else None
            enrolled_raw = None
            if fp_probe_raw and rec.template_data and rec.template_format != "OPENCV_RIDGE_128":
                try:
                    enrolled_raw = decompress_text_template(rec.template_data)
                except Exception:
                    enrolled_raw = None

            score = compute_fingerprint_similarity(
                fp_probe_vec, enrolled_vec, fp_probe_raw, enrolled_raw
            )
            if score > best_fp_score:
                best_fp_score = score
                best_fp_emp_id = rec.employee_id
                best_fp_finger = rec.finger_name

            if rec.employee_id == best_face_emp_id and score > face_emp_fp_score:
                face_emp_fp_score = score
                face_emp_fp_finger = rec.finger_name
        except Exception:
            continue

    fp_threshold = req.fingerprint_threshold or 0.70

    # Step C: Confirm both biometrics belong to the same active employee
    if face_emp_fp_score >= fp_threshold:
        matched_fp_score = face_emp_fp_score
        matched_finger = face_emp_fp_finger
    elif best_fp_score >= fp_threshold and best_fp_emp_id and best_fp_emp_id != best_face_emp_id:
        face_emp = active_emp_map[best_face_emp_id]
        fp_emp = active_emp_map[best_fp_emp_id]
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=(
                f"Biometric mismatch: Face matched '{face_emp.full_name}', "
                f"but Fingerprint matched '{fp_emp.full_name}'. Both scans must belong to the same employee."
            ),
        )
    else:
        pct = round(best_fp_score * 100.0, 1)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Fingerprint not recognized ({pct}% below {int(fp_threshold * 100)}% threshold). Please rescan firmly.",
        )

    matched_emp = active_emp_map[best_face_emp_id]
    fac = (
        db.query(Factory).filter(Factory.id == matched_emp.factory_id).first()
        if matched_emp.factory_id
        else None
    )
    dept = (
        db.query(Department).filter(Department.id == matched_emp.department_id).first()
        if matched_emp.department_id
        else None
    )

    # Step D: Immediately mark attendance in shared attendance_logs
    check_in_at = datetime.now(timezone.utc).replace(tzinfo=None)
    att_log = AttendanceLog(
        employee_uuid=matched_emp.id,
        employee_id=matched_emp.employee_id,
        employee_name=matched_emp.full_name,
        factory_id=fac.id if fac else None,
        factory_name=fac.name if fac else None,
        department_id=dept.id if dept else None,
        department_name=dept.name if dept else matched_emp.department,
        face_confidence=round(float(best_face_score), 4),
        fingerprint_confidence=round(float(matched_fp_score), 4),
        verification_mode="face_and_fingerprint",
        device_id=(req.device_id or "KIOSK-GATE-01").strip(),
        check_in_at=check_in_at,
        status="checked_in",
    )
    db.add(att_log)
    db.commit()
    db.refresh(att_log)

    expires_minutes = settings.ACCESS_TOKEN_EXPIRE_MINUTES
    token = create_access_token(
        subject=matched_emp.id,
        expires_delta=timedelta(minutes=expires_minutes),
        claims={
            "role": "employee",
            "employee_id": matched_emp.employee_id,
            "attendance_log_id": att_log.id,
        },
    )

    logger.info(
        f"Biometric check-in marked for {matched_emp.full_name} ({matched_emp.employee_id}) "
        f"[face={best_face_score:.3f}, fp={matched_fp_score:.3f}, device={att_log.device_id}]"
    )

    return KioskBiometricLoginResponse(
        access_token=token,
        token_type="bearer",
        expires_in=expires_minutes * 60,
        attendance_log_id=att_log.id,
        check_in_at=att_log.check_in_at,
        face_confidence=round(float(best_face_score), 4),
        fingerprint_confidence=round(float(matched_fp_score), 4),
        matched_finger=matched_finger,
        verification_mode="face_and_fingerprint",
        employee=KioskEmployeeProfile(
            id=matched_emp.id,
            employee_id=matched_emp.employee_id,
            full_name=matched_emp.full_name,
            factory_id=fac.id if fac else None,
            factory_name=fac.name if fac else None,
            department_id=dept.id if dept else None,
            department_name=dept.name if dept else matched_emp.department,
        ),
        message=f"Welcome, {matched_emp.full_name}! Attendance marked.",
    )


@router.post("/scanner/simulate", response_model=KioskScannerSimulateResponse)
def simulate_scanner_capture(req: KioskScannerSimulateRequest):
    """
    Development helper to generate a deterministic synthetic fingerprint image + ISO token
    when no physical USB fingerprint hardware is attached to the kiosk workstation.
    """
    if settings.ENVIRONMENT.lower() != "development":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Scanner simulator is only available in development mode.",
        )

    image_b64 = generate_synthetic_fingerprint_base64(
        seed_key=f"{req.seed_key}_{req.finger_index}",
        scan_variation=req.scan_variation,
    )
    token_hash = (
        hashlib.sha256(f"{req.seed_key}_{req.finger_index}".encode("utf-8"))
        .hexdigest()
        .upper()
    )
    raw_iso_token = f"FMR-ISO19794-2:{req.finger_index}:{token_hash[:48]}"

    return KioskScannerSimulateResponse(
        image_base64=image_b64,
        raw_template_data=raw_iso_token,
        template_format="OPENCV_RIDGE_128",
        quality_score=0.94,
        finger_index=req.finger_index,
        finger_name=req.finger_name,
    )


DEFAULT_MOOD_SCORES: Dict[str, float] = {
    "happy": 86.0,
    "surprised": 74.0,
    "neutral": 58.0,
    "tired": 42.0,
    "stressed": 35.0,
    "sad": 32.0,
    "angry": 28.0,
}


@router.post("/analyze-preview", response_model=KioskAnalyzePreviewResponse)
def analyze_smile_preview(
    req: KioskAnalyzePreviewRequest,
    current_employee: Tuple[Employee, Dict[str, Any]] = Depends(get_current_employee),
):
    """
    Analyze a live webcam frame via OpenCV Smile Engine without persisting to the database yet.
    Requires an active Employee Session JWT.
    """
    ok, analysis = analyze_smile_from_image(req.image_base64)
    if not ok:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=analysis.get("message", "Unable to analyze camera frame."),
        )

    return KioskAnalyzePreviewResponse(
        face_detected=bool(analysis["face_detected"]),
        smile_score=float(analysis["smile_score"]),
        confidence=float(analysis["confidence"]),
        dominant_emotion=str(analysis["dominant_emotion"]),
        emotion_breakdown=analysis["emotion_breakdown"],
    )


@router.post("/emotions", response_model=KioskSubmitEmotionResponse, status_code=status.HTTP_201_CREATED)
def submit_employee_emotion(
    req: KioskSubmitEmotionRequest,
    current_employee: Tuple[Employee, Dict[str, Any]] = Depends(get_current_employee),
    db: Session = Depends(get_db),
):
    """
    Record an authenticated employee's Smile Score & mood in shared emotion_logs.
    Supports live camera image analysis, mood selection, or both combined.
    """
    emp, claims = current_employee
    fac = (
        db.query(Factory).filter(Factory.id == emp.factory_id).first()
        if emp.factory_id
        else None
    )
    dept = (
        db.query(Department).filter(Department.id == emp.department_id).first()
        if emp.department_id
        else None
    )

    smile_score = req.smile_score
    confidence: Optional[float] = None
    dominant_emotion = req.dominant_emotion.strip().lower() if req.dominant_emotion else None
    breakdown_dict: Optional[Dict[str, float]] = None
    raw_analysis: Dict[str, Any] = {}

    if req.image_base64:
        ok, analysis = analyze_smile_from_image(req.image_base64)
        if not ok:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=analysis.get("message", "Invalid camera image."),
            )
        raw_analysis = analysis
        if smile_score is None:
            smile_score = float(analysis["smile_score"])
        confidence = float(analysis["confidence"])
        if not dominant_emotion:
            dominant_emotion = str(analysis["dominant_emotion"]).lower()
        breakdown_dict = analysis["emotion_breakdown"]

    if not dominant_emotion and smile_score is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Capture a live Smile Score or select how you are feeling today.",
        )

    if not dominant_emotion:
        dominant_emotion = "happy" if (smile_score or 0.0) >= 60.0 else "neutral"

    if smile_score is None:
        smile_score = DEFAULT_MOOD_SCORES.get(dominant_emotion, 60.0)

    if confidence is None:
        confidence = 0.90

    if not breakdown_dict:
        breakdown_dict = {
            dominant_emotion: round(
                min(1.0, smile_score / 100.0 if dominant_emotion == "happy" else 0.78),
                3,
            )
        }

    derived_status = (
        "flagged"
        if smile_score < 45.0 or dominant_emotion in ("sad", "angry", "stressed", "tired")
        else "verified"
    )

    now_utc = datetime.now(timezone.utc).replace(tzinfo=None)
    log = EmotionLog(
        employee_uuid=emp.id,
        employee_id=emp.employee_id,
        employee_name=emp.full_name,
        factory_id=fac.id if fac else None,
        factory_name=fac.name if fac else None,
        department_id=dept.id if dept else None,
        department_name=dept.name if dept else emp.department,
        smile_score=round(float(smile_score), 1),
        confidence=round(float(confidence), 3),
        dominant_emotion=dominant_emotion,
        emotion_breakdown=json.dumps(breakdown_dict),
        verification_method="kiosk",
        device_id=(req.device_id or "KIOSK-GATE-01").strip(),
        status=derived_status,
        notes=req.notes.strip() if req.notes else None,
        timestamp=now_utc,
        raw_payload=json.dumps({
            "source": "user_kiosk",
            "attendance_log_id": claims.get("attendance_log_id"),
            "device_id": req.device_id,
            "analysis": raw_analysis,
            "selected_emotion": req.dominant_emotion,
        }),
    )
    db.add(log)
    db.commit()
    db.refresh(log)

    logger.info(
        f"Emotion logged for {emp.full_name} ({emp.employee_id}): "
        f"{log.dominant_emotion} ({log.smile_score}%)"
    )

    return KioskSubmitEmotionResponse(
        id=log.id,
        employee_id=log.employee_id,
        employee_name=log.employee_name,
        smile_score=log.smile_score,
        confidence=log.confidence,
        dominant_emotion=log.dominant_emotion,
        status=log.status,
        timestamp=log.timestamp,
        message=f"Recorded {log.dominant_emotion.capitalize()} ({log.smile_score}% Smile Score).",
    )


@router.get("/me/summary", response_model=KioskMeSummaryResponse)
def get_my_kiosk_summary(
    current_employee: Tuple[Employee, Dict[str, Any]] = Depends(get_current_employee),
    db: Session = Depends(get_db),
):
    """Return today's check-in count and latest smile score for the active employee session."""
    emp, _ = current_employee
    now_utc = datetime.now(timezone.utc).replace(tzinfo=None)
    day_start = now_utc.replace(hour=0, minute=0, second=0, microsecond=0)

    today_checkins = (
        db.query(AttendanceLog)
        .filter(
            AttendanceLog.employee_id == emp.employee_id,
            AttendanceLog.check_in_at >= day_start,
        )
        .count()
    )
    latest_att = (
        db.query(AttendanceLog)
        .filter(AttendanceLog.employee_id == emp.employee_id)
        .order_by(AttendanceLog.check_in_at.desc())
        .first()
    )
    latest_emo = (
        db.query(EmotionLog)
        .filter(EmotionLog.employee_id == emp.employee_id)
        .order_by(EmotionLog.timestamp.desc())
        .first()
    )

    return KioskMeSummaryResponse(
        employee_id=emp.employee_id,
        full_name=emp.full_name,
        today_checkins=today_checkins,
        latest_check_in_at=latest_att.check_in_at if latest_att else None,
        latest_smile_score=latest_emo.smile_score if latest_emo else None,
    )
