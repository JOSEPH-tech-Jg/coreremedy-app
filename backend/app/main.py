import logging

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from sqlalchemy import inspect, text
from starlette.responses import JSONResponse

from .config import settings
from .database import Base, SessionLocal, engine
from .logging_setup import configure_logging, get_logger
from .ratelimit import limiter
from .routers import (
    assessment,
    auth,
    community,
    contact,
    dashboard,
    data,
    feedback,
    finance,
    health,
    link,
    partners,
    providers,
    safety,
    skill,
    time,
    truth,
    waitlist,
)

configure_logging()
logger = get_logger("coreremedy.app")

if settings.sentry_dsn:
    try:
        import sentry_sdk

        sentry_sdk.init(
            dsn=settings.sentry_dsn,
            environment=settings.environment,
            release=settings.version,
            traces_sample_rate=0.2,
        )
        logger.info("Sentry enabled")
    except Exception as exc:  # noqa: BLE001
        logger.warning("Sentry init failed: %s", exc)

Base.metadata.create_all(bind=engine)

# Lightweight migration: add columns introduced after the first deployment.
# Handles both SQLite (ALTER TABLE ... VARCHAR) and PostgreSQL (ADD COLUMN IF NOT EXISTS).
DIALECT = engine.dialect.name
ADD_COLUMN_SQL = {
    "sqlite": lambda col, ddl="VARCHAR(255) NULL": f"ALTER TABLE users ADD COLUMN {col} {ddl}",
    "postgresql": lambda col, ddl="VARCHAR(255)": f'ALTER TABLE users ADD COLUMN IF NOT EXISTS {col} {ddl}',
    "mysql": lambda col, ddl="VARCHAR(255) NULL": f"ALTER TABLE users ADD COLUMN {col} {ddl}",
}

with engine.begin() as conn:
    inspector = inspect(conn)
    if "users" in inspector.get_table_names():
        cols = {c["name"] for c in inspector.get_columns("users")}
        NEW_USER_COLS = {
            "verification_code_hash": "VARCHAR(255) NULL",
            "verification_code_expires": "VARCHAR(255) NULL",
            "totp_secret": "VARCHAR(255) NULL",
            "totp_enabled": "BOOLEAN DEFAULT FALSE",
            "role": "VARCHAR(50) DEFAULT 'member'",
        }
        for col, ddl in NEW_USER_COLS.items():
            if col not in cols:
                stmt = ADD_COLUMN_SQL.get(DIALECT)
                if stmt:
                    conn.execute(text(stmt(col, ddl)))
                else:
                    logger.warning("Unknown dialect %s — skipping migration for %s", DIALECT, col)

# Seed reference data (peer circles, scam alerts) on startup.
with SessionLocal() as db:
    from .seed import seed

    seed(db)

app = FastAPI(title=settings.app_name, version=settings.version)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(SlowAPIMiddleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    response.headers["Content-Security-Policy"] = "default-src 'self'; frame-ancestors 'none'"
    return response


@app.middleware("http")
async def access_log(request: Request, call_next):
    logger.info("REQUEST %s %s from %s", request.method, request.url.path, request.client.host if request.client else "?")
    response = await call_next(request)
    logger.info("RESPONSE %s %s -> %s", request.method, request.url.path, response.status_code)
    return response


@app.middleware("http")
async def global_error_handler(request: Request, call_next):
    try:
        return await call_next(request)
    except Exception as exc:  # noqa: BLE001
        logger.exception("Unhandled error on %s %s", request.method, request.url.path)
        if settings.sentry_dsn:
            try:
                import sentry_sdk

                sentry_sdk.capture_exception(exc)
            except Exception:  # noqa: BLE001
                pass
        return JSONResponse(status_code=500, content={"detail": "An internal error occurred."})


app.include_router(health.router, prefix="/api/v1", tags=["health"])
app.include_router(waitlist.router, prefix="/api/v1", tags=["waitlist"])
app.include_router(contact.router, prefix="/api/v1", tags=["contact"])
app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(assessment.router, prefix="/api/v1", tags=["assessment"])
app.include_router(dashboard.router, prefix="/api/v1", tags=["dashboard"])
app.include_router(finance.router, prefix="/api/v1", tags=["finance"])
app.include_router(time.router, prefix="/api/v1", tags=["time"])
app.include_router(skill.router, prefix="/api/v1", tags=["skill"])
app.include_router(truth.router, prefix="/api/v1", tags=["truth"])
app.include_router(link.router, prefix="/api/v1", tags=["link"])
app.include_router(safety.router, prefix="/api/v1", tags=["safety"])
app.include_router(data.router, prefix="/api/v1", tags=["data"])
app.include_router(partners.router, prefix="/api/v1", tags=["partners"])
app.include_router(feedback.router, prefix="/api/v1", tags=["feedback"])
app.include_router(community.router, prefix="/api/v1", tags=["community"])
app.include_router(providers.router, prefix="/api/v1", tags=["providers"])


@app.get("/")
def root():
    return {"app": settings.app_name, "version": settings.version, "docs": "/docs"}
