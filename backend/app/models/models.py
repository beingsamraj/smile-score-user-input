import uuid
from datetime import datetime, timezone
from sqlalchemy import (
    Column,
    String,
    Boolean,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import relationship
from app.database.session import Base


def get_utc_now():
    return datetime.now(timezone.utc)


class Factory(Base):
    """Factory entity (read-only mirror of Admin Panel factories table)."""
    __tablename__ = "factories"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    name = Column(String(128), nullable=False, index=True)
    factory_code = Column(String(64), unique=True, nullable=False, index=True)
    address = Column(String(255), nullable=False)
    city = Column(String(64), nullable=False)
    state = Column(String(64), nullable=False)
    country = Column(String(64), nullable=False)
    phone = Column(String(32), nullable=False)
    email = Column(String(128), nullable=False)
    description = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=get_utc_now, nullable=False)
    updated_at = Column(DateTime, default=get_utc_now, onupdate=get_utc_now, nullable=False)

    departments = relationship("Department", back_populates="factory")
    employees = relationship("Employee", back_populates="factory")


class Department(Base):
    """Department entity (read-only mirror of Admin Panel departments table)."""
    __tablename__ = "departments"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    factory_id = Column(String(36), ForeignKey("factories.id", ondelete="RESTRICT"), nullable=False, index=True)
    name = Column(String(128), nullable=False, index=True)
    department_code = Column(String(64), nullable=False, index=True)
    description = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=get_utc_now, nullable=False)
    updated_at = Column(DateTime, default=get_utc_now, onupdate=get_utc_now, nullable=False)

    __table_args__ = (
        UniqueConstraint("factory_id", "department_code", name="uq_factory_department_code"),
        UniqueConstraint("factory_id", "name", name="uq_factory_department_name"),
    )

    factory = relationship("Factory", back_populates="departments")
    employees = relationship("Employee", back_populates="department_rel")


class Employee(Base):
    """Employee record (read-only mirror of Admin Panel employees table)."""
    __tablename__ = "employees"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    employee_id = Column(String(16), unique=True, nullable=False, index=True)
    full_name = Column(String(128), nullable=False, index=True)
    factory_id = Column(String(36), ForeignKey("factories.id", ondelete="RESTRICT"), nullable=True, index=True)
    department_id = Column(String(36), ForeignKey("departments.id", ondelete="RESTRICT"), nullable=True, index=True)
    assigned_hr_id = Column(String(36), nullable=True, index=True)

    department = Column(String(128), nullable=True)
    designation = Column(String(128), nullable=True)

    face_id = Column(String(64), nullable=True)
    fingerprint_id = Column(String(64), nullable=True)
    is_enrolled = Column(Boolean, default=False, nullable=False)
    enrolled_at = Column(DateTime, nullable=True)

    phone = Column(String(32), nullable=True)
    email = Column(String(128), nullable=True)

    is_active = Column(Boolean, default=True, nullable=False)
    is_deleted = Column(Boolean, default=False, nullable=False, index=True)
    deleted_at = Column(DateTime, nullable=True)

    created_at = Column(DateTime, default=get_utc_now, nullable=False)
    updated_at = Column(DateTime, default=get_utc_now, onupdate=get_utc_now, nullable=False)

    factory = relationship("Factory", back_populates="employees")
    department_rel = relationship("Department", back_populates="employees")


class FaceTemplate(Base):
    """Face biometric enrollment records (5-angle multi-sample vectors)."""
    __tablename__ = "face_templates"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    employee_id = Column(String(36), ForeignKey("employees.id", ondelete="CASCADE"), nullable=False, index=True)
    sample_index = Column(Integer, nullable=False, default=1)
    angle = Column(String(32), default="center", nullable=False)
    file_path = Column(String(512), nullable=False)
    embedding = Column(Text, nullable=True)
    quality_score = Column(Float, default=1.0, nullable=False)
    created_at = Column(DateTime, default=get_utc_now, nullable=False)


class FingerprintRecord(Base):
    """Fingerprint biometric enrollment records (ridge vectors & SDK payloads)."""
    __tablename__ = "fingerprint_records"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    employee_id = Column(String(36), ForeignKey("employees.id", ondelete="CASCADE"), nullable=False, index=True)
    finger_index = Column(Integer, default=1, nullable=False)
    finger_name = Column(String(64), default="Right Index", nullable=False)
    scan_index = Column(Integer, default=1, nullable=False)
    template_format = Column(String(32), default="OPENCV_RIDGE_128", nullable=False)
    template_data = Column(Text, nullable=False)
    embedding = Column(Text, nullable=True)
    preview_path = Column(String(512), nullable=True)
    quality_score = Column(Float, default=1.0, nullable=False)
    device_name = Column(String(128), nullable=True)
    created_at = Column(DateTime, default=get_utc_now, nullable=False)


class AttendanceLog(Base):
    """Biometric login / check-in attendance logs written by User Panel & read by Admin Panel."""
    __tablename__ = "attendance_logs"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    employee_uuid = Column(String(36), ForeignKey("employees.id", ondelete="SET NULL"), nullable=True, index=True)
    employee_id = Column(String(16), nullable=False, index=True)
    employee_name = Column(String(128), nullable=False)
    factory_id = Column(String(36), nullable=True, index=True)
    factory_name = Column(String(128), nullable=True)
    department_id = Column(String(36), nullable=True, index=True)
    department_name = Column(String(128), nullable=True)
    face_confidence = Column(Float, nullable=True)
    fingerprint_confidence = Column(Float, nullable=True)
    verification_mode = Column(String(32), default="face_and_fingerprint", nullable=False)
    device_id = Column(String(64), nullable=True)
    check_in_at = Column(DateTime, default=get_utc_now, nullable=False, index=True)
    status = Column(String(32), default="checked_in", nullable=False)


class EmotionLog(Base):
    """Emotion monitoring and Smile Score logs written by User Panel & read by Admin Panel."""
    __tablename__ = "emotion_logs"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    employee_uuid = Column(String(36), ForeignKey("employees.id", ondelete="SET NULL"), nullable=True, index=True)
    employee_id = Column(String(64), nullable=False, index=True)
    employee_name = Column(String(128), nullable=False)
    factory_id = Column(String(36), nullable=True, index=True)
    factory_name = Column(String(128), nullable=True)
    department_id = Column(String(36), nullable=True, index=True)
    department_name = Column(String(128), nullable=True)
    smile_score = Column(Float, nullable=False)
    confidence = Column(Float, nullable=False)
    dominant_emotion = Column(String(32), default="happy", nullable=False, index=True)
    emotion_breakdown = Column(Text, nullable=True)
    verification_method = Column(String(32), default="face", nullable=False)
    device_id = Column(String(64), nullable=True)
    status = Column(String(32), default="verified", nullable=False)
    notes = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=get_utc_now, nullable=False, index=True)
    raw_payload = Column(Text, nullable=True)
