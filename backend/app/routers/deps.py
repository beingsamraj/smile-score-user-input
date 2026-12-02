from typing import Tuple, Dict, Any
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.core.security import decode_access_token
from app.models.models import Employee

security_bearer = HTTPBearer(auto_error=False)


def get_current_employee(
    credentials: HTTPAuthorizationCredentials = Depends(security_bearer),
    db: Session = Depends(get_db),
) -> Tuple[Employee, Dict[str, Any]]:
    """Validate short-lived Employee Session JWT and return the active Employee + token claims."""
    if not credentials or not credentials.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Employee session token required. Please complete biometric login.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    payload = decode_access_token(credentials.credentials)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Employee session expired or invalid. Please log in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if payload.get("role") != "employee":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid session role for employee kiosk endpoint.",
        )

    emp_uuid = payload.get("sub")
    if not emp_uuid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Malformed employee session token.",
        )

    emp = (
        db.query(Employee)
        .filter(
            Employee.id == emp_uuid,
            Employee.is_deleted == False,
            Employee.is_active == True,
        )
        .first()
    )
    if not emp:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Employee account is inactive or no longer exists.",
        )

    return emp, payload
