import logging
import smtplib
import ssl
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

from .config import settings

logger = logging.getLogger("coreremedy.mail")


def _smtp_send(subject: str, to: str, text: str, html: str | None = None) -> None:
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = settings.email_from
    msg["To"] = to
    msg.attach(MIMEText(text, "plain", "utf-8"))
    if html:
        msg.attach(MIMEText(html, "html", "utf-8"))
    context = ssl.create_default_context()
    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=30) as server:
        if settings.smtp_use_tls:
            server.starttls(context=context)
        if settings.smtp_user:
            server.login(settings.smtp_user, settings.smtp_password)
        server.sendmail(settings.email_from, [to], msg.as_string())


def _resend_send(subject: str, to: str, text: str, html: str | None = None) -> None:
    import urllib.request

    payload = {
        "from": settings.email_from,
        "to": [to],
        "subject": subject,
        "text": text,
    }
    if html:
        payload["html"] = html
    body = __import__("json").dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=body,
        headers={
            "Authorization": f"Bearer {settings.resend_api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            resp.read()
    except Exception as exc:  # noqa: BLE001 - surface provider errors to the caller
        raise RuntimeError(f"Resend send failed: {exc}") from exc


def _dev_send(subject: str, to: str, text: str, html: str | None = None) -> None:
    print(
        "\n"
        "==============================================\n"
        f"  To: {to}\n"
        f"  Subject: {subject}\n"
        "\n"
        + "\n".join(f"  {line}" for line in text.splitlines())
        + "\n"
        "==============================================",
        flush=True,
    )


def send_email(subject: str, to: str, text: str, html: str | None = None) -> None:
    """Route to the configured email provider. Never raises for dev, raises for SMTP/Resend."""
    logger.info("SENDING EMAIL -> %s | subject=%s | provider=%s", to, subject, settings.email_provider)
    if settings.email_provider == "smtp":
        _smtp_send(subject, to, text, html)
    elif settings.email_provider == "resend":
        _resend_send(subject, to, text, html)
    else:
        _dev_send(subject, to, text, html)


def verification_code_html(code: str) -> str:
    return f"""\
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0b1310;font-family:Arial,sans-serif">
  <div style="max-width:520px;margin:40px auto;background:#0f1a16;border:1px solid #d4af37;border-radius:16px;padding:32px">
    <h2 style="color:#f0dc9a;margin:0 0 16px">Your COREREMEDY verification code</h2>
    <p style="color:#e6efe9;font-size:16px;line-height:1.6">Enter this 6-digit code to unlock your member universe. It expires in <strong>15 minutes</strong>.</p>
    <div style="background:#0b1310;border:1px dashed #d4af37;border-radius:12px;padding:20px;text-align:center;font-size:34px;letter-spacing:8px;color:#f0dc9a;font-weight:bold;margin:24px 0">{code}</div>
    <p style="color:#8fb0a0;font-size:13px">Didn't request this? You can safely ignore this email.</p>
  </div>
</body>
</html>"""


def reset_link_html(link: str) -> str:
    return f"""\
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0b1310;font-family:Arial,sans-serif">
  <div style="max-width:520px;margin:40px auto;background:#0f1a16;border:1px solid #d4af37;border-radius:16px;padding:32px">
    <h2 style="color:#f0dc9a;margin:0 0 16px">Reset your COREREMEDY password</h2>
    <p style="color:#e6efe9;font-size:16px;line-height:1.6">Use the button below to choose a new password. This link expires in <strong>24 hours</strong>.</p>
    <div style="text-align:center;margin:24px 0">
      <a href="{link}" style="background:#d4af37;color:#0b1310;text-decoration:none;font-weight:bold;padding:14px 28px;border-radius:999px;display:inline-block">Reset password</a>
    </div>
    <p style="color:#8fb0a0;font-size:13px">Or copy this link: <span style="word-break:break-all;color:#f0dc9a">{link}</span></p>
  </div>
</body>
</html>"""


def send_verification_code(email: str, code: str) -> None:
    send_email(
        "Your COREREMEDY verification code",
        email,
        f"Your COREREMEDY verification code is: {code}\n(valid for 15 minutes)",
        verification_code_html(code),
    )


def send_reset_email(email: str, link: str) -> None:
    send_email(
        "Reset your COREREMEDY password",
        email,
        f"Reset your password here: {link}\n(valid for 24 hours)",
        reset_link_html(link),
    )


def send_welcome_email(email: str) -> None:
    send_email(
        "Welcome to COREREMEDY",
        email,
        "Welcome to COREREMEDY. Your member universe is ready.",
    )
