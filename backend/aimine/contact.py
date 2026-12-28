import logging

import httpx

from .config import Settings

log = logging.getLogger("aimine")


async def send_message(settings: Settings, email: str, message: str) -> bool:
    """Emails the form to Amine. Replying goes straight to the visitor."""
    if not (settings.resend_key and settings.contact_to):
        log.error("Contact form is not set up: RESEND_API_KEY or CONTACT_TO_EMAIL is missing")
        return False
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            response = await client.post(
                "https://api.resend.com/emails",
                headers={"Authorization": f"Bearer {settings.resend_key}"},
                json={
                    "from": settings.contact_from,
                    "to": [settings.contact_to],
                    "reply_to": email,
                    "subject": f"Message from {email} on aminekissai.com",
                    "text": f"{message}\n\n--\nFrom: {email}\nSent with the contact form on aminekissai.com",
                },
            )
    except httpx.HTTPError as error:
        log.error("Email failed: %s", type(error).__name__)
        return False
    if response.is_error:
        log.error("Email refused: %s %s", response.status_code, response.text[:300])
        return False
    return True
