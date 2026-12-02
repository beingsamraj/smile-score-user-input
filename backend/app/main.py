import time
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.core.config import settings
from app.core.logging import logger
from app.database.session import engine, SessionLocal
from app.models import Base  # noqa: F401 - ensures ORM metadata is registered
from app.routers import user


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("User Panel FastAPI backend starting up...")
    try:
        # Ensure shared SQLite connection & WAL pragmas are active without altering Admin tables
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        logger.info("Connected to shared SQLite database in WAL mode.")
    except Exception as exc:
        logger.error(f"Database connection error during startup: {exc}")
    yield
    logger.info("User Panel FastAPI backend shutting down...")


app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url=f"{settings.API_V1_STR}/docs",
    redoc_url=f"{settings.API_V1_STR}/redoc",
    lifespan=lifespan,
)


@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    response.headers["X-Process-Time"] = f"{time.time() - start_time:.4f}s"
    return response


origins = settings.CORS_ORIGINS
if isinstance(origins, str):
    origins = [origins]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins if origins else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled error processing {request.method} {request.url.path}: {exc}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Internal server error occurred in User Panel Backend."},
    )


@app.get("/health", tags=["System"])
def health_check():
    db = SessionLocal()
    try:
        journal_mode = db.execute(text("PRAGMA journal_mode")).scalar()
        busy_timeout = db.execute(text("PRAGMA busy_timeout")).scalar()
    finally:
        db.close()

    return {
        "status": "online",
        "service": settings.PROJECT_NAME,
        "environment": settings.ENVIRONMENT,
        "journal_mode": journal_mode,
        "busy_timeout": busy_timeout,
    }


app.include_router(user.router, prefix=settings.API_V1_STR)
