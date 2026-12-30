import logging
import sys
import uuid
from datetime import datetime, timezone

from .config import settings


class JsonFormatter(logging.Formatter):
    """Minimal structured JSON log formatter (no external deps)."""

    def format(self, record: logging.LogRecord) -> str:
        ts = datetime.fromtimestamp(record.created, tz=timezone.utc).isoformat()
        base = {
            "ts": ts,
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "module": record.module,
            "env": settings.environment,
            "app": settings.app_name,
        }
        if record.exc_info:
            base["exc"] = self.formatException(record.exc_info)
        fields = {}
        for key, value in vars(record).items():
            if key.startswith("ctx_"):
                fields[key[4:]] = value
        if fields:
            base["ctx"] = fields
        return _jstr(base)


def _jstr(value) -> str:
    try:
        import json

        return json.dumps(value)
    except Exception:  # noqa: BLE001
        return str(value)


def configure_logging() -> None:
    root = logging.getLogger()
    if root.handlers:
        return
    root.setLevel(logging.INFO)
    handler = logging.StreamHandler(sys.stdout)
    if settings.is_production:
        handler.setFormatter(JsonFormatter())
    else:
        handler.setFormatter(
            logging.Formatter("%(asctime)s %(levelname)s %(name)s: %(message)s")
        )
    root.addHandler(handler)


def get_logger(name: str) -> logging.Logger:
    return logging.getLogger(name)


def bind_context(logger: logging.Logger, **ctx) -> logging.Logger:
    adapter = logging.LoggerAdapter(logger)
    adapter.extra = {f"ctx_{k}": v for k, v in ctx.items()}
    return adapter