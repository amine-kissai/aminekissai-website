"""Emails Amine a copy of each conversation.

Nothing is stored here. After every answer, the whole conversation is scheduled as
an email a few minutes later, and the one scheduled before it is cancelled. So Amine
gets one email once the visitor stops, even if they just close the page.
"""

import json
import logging
from datetime import UTC, datetime, timedelta

import httpx

from .config import CONVERSATION_EMAIL_DELAY, Settings

log = logging.getLogger("aimine")
API = "https://api.resend.com/emails"
STATUS = {"shown": "Shown", "partly": "Partly shown", "not_shown": "Not shown"}


def note_for(events: list[dict], job: str) -> str:
    """What the visitor saw besides the answer, in plain text."""
    lines = []
    for event in events:
        match event["type"]:
            case "project":
                lines.append(f"[Showed the project {event['project']}]")
            case "cv":
                lines.append("[Offered the CV]")
            case "job_box":
                lines.append("[Asked for a job description]")
            case "form":
                lines.append("[Showed the contact form]")
            case "error":
                lines.append("[AImine was unavailable and showed the contact form]")
            case "match":
                lines += [f"- {STATUS[r['status']]}: {r['requirement']}" for r in event["rows"]]
    if job:
        lines += ["", "Job description pasted by the visitor:", job]
    return "\n".join(lines)


def _email(settings: Settings, turns: list[tuple[str, str, str]]) -> dict:
    first = " ".join(turns[0][0].split())
    count = f"{len(turns)} question{'s' if len(turns) > 1 else ''}"
    parts = [f"Someone talked to AImine on aminekissai.com ({count})."]
    for question, answer, note in turns:
        parts.append(f"VISITOR\n{question}")
        parts.append("\n".join(["AIMINE", *(text for text in (answer, note) if text)]))
    parts.append(
        "--\nVisitors are anonymous unless they use the contact form, so you can't reply to this "
        "email. Be careful with links they wrote."
    )
    send_at = datetime.now(UTC) + timedelta(minutes=CONVERSATION_EMAIL_DELAY)
    return {
        "from": settings.contact_from,
        "to": [settings.contact_to],
        "subject": f"AImine chat: {first[:70]}{'…' if len(first) > 70 else ''}",
        "text": "\n\n".join(parts),
        "scheduled_at": send_at.isoformat(timespec="seconds").replace("+00:00", "Z"),
    }


async def schedule_copy(
    settings: Settings, turns: list[tuple[str, str, str]], previous: str = ""
) -> str:
    """Schedules the email and cancels the previous one. Returns the id to cancel next time."""
    headers = {"Authorization": f"Bearer {settings.resend_key}"}
    try:
        async with httpx.AsyncClient(timeout=8, headers=headers) as client:
            response = await client.post(API, json=_email(settings, turns))
            if response.is_error:
                log.error("Conversation email refused: %s %s", response.status_code, response.text[:300])
                return previous
            new = str(response.json()["id"])
            if previous:
                # Refused if it was already sent. Then Amine gets a second, longer email.
                cancelled = await client.post(f"{API}/{previous}/cancel")
                if cancelled.is_error:
                    log.warning("Earlier conversation email not cancelled: %s", cancelled.status_code)
            return new
    except (httpx.HTTPError, json.JSONDecodeError, KeyError) as error:
        log.error("Conversation email failed: %s", type(error).__name__)
        return previous
