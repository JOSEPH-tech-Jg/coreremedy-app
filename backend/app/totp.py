"""Minimal TOTP (RFC 6238) + QR-URI helper with no external dependencies.

Spec-compliant and interoperable with Google Authenticator / Authy. For a real
product consider `pyotp`; this keeps the preview dependency-free.
"""
import base64
import hashlib
import hmac
import secrets
import time
import urllib.parse


def base32_encode(raw: bytes) -> str:
    return base64.b32encode(raw).decode("utf-8").rstrip("=")


def base32_decode(secret: str) -> bytes:
    pad = "=" * ((8 - len(secret) % 8) % 8)
    return base64.b32decode((secret + pad).upper())


def _hmac_sha1(secret: bytes, counter: int) -> bytes:
    msg = counter.to_bytes(8, "big")
    return hmac.new(secret, msg, hashlib.sha1).digest()


def _totp(secret_bytes: bytes, for_time: float, digits: int = 6) -> str:
    counter = int(for_time // 30)
    digest = _hmac_sha1(secret_bytes, counter)
    offset = digest[-1] & 0x0F
    code = (int.from_bytes(digest[offset : offset + 4], "big") & 0x7FFFFFFF) % (10**digits)
    return str(code).zfill(digits)


def generate_secret() -> str:
    return base32_encode(secrets.token_bytes(20))


def generate_uri(secret: str, email: str, issuer: str = "COREREMEDY") -> str:
    params = urllib.parse.urlencode({"secret": secret, "issuer": issuer})
    label = urllib.parse.quote(f"{issuer}:{email}")
    return f"otpauth://totp/{label}?{params}"


def verify_totp(secret: str, code: str, window: int = 1, digits: int = 6) -> bool:
    """Verify a 6-digit TOTP code allowing +/-window steps (default 1 = +/-30s)."""
    if len(code) != digits or not code.isdigit():
        return False
    if not secret:
        return False
    try:
        secret_bytes = base32_decode(secret)
    except Exception:  # noqa: BLE001
        return False
    now = time.time()
    for i in range(-window, window + 1):
        if hmac.compare_digest(_totp(secret_bytes, now + i * 30, digits), code):
            return True
    return False