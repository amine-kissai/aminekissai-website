import json
import logging
from typing import Literal

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from aimine.agent import Twin
from aimine.config import (
    MAX_ANSWER_CHARS,
    MAX_JOB_CHARS,
    MAX_NOTE_CHARS,
    MAX_QUESTION_CHARS,
    MAX_QUESTIONS_PER_SESSION,
    MAX_TURNS,
    Settings,
)
from aimine.contact import send_message
from aimine.conversations import note_for, schedule_copy
from aimine.guardrails import clean_text
from aimine.protection import RateLimit, Sessions, Signatures, is_human

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("aimine")

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
settings = Settings()
twin = Twin(settings) if settings.ai_key else None
# Every server instance needs the same key, or it would reject what another one signed.
server_secret = settings.turnstile_secret or settings.ai_key
sessions = Sessions(server_secret)
signatures = Signatures(server_secret)
chat_per_minute = RateLimit(8, 60)
chat_per_day = RateLimit(60, 24 * 60 * 60)
questions_per_session = RateLimit(MAX_QUESTIONS_PER_SESSION, 24 * 60 * 60)
jobs_per_day = RateLimit(6, 24 * 60 * 60)
contact_per_hour = RateLimit(5, 60 * 60)
# Resend's free plan sends 100 emails a day. This keeps some for the contact form.
copies_per_day = RateLimit(80, 24 * 60 * 60)


class PastTurn(BaseModel):
    question: str = Field(min_length=1, max_length=MAX_QUESTION_CHARS)
    answer: str = Field(default="", max_length=MAX_ANSWER_CHARS)
    note: str = Field(default="", max_length=MAX_NOTE_CHARS)
    signature: str = Field(max_length=100)


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=MAX_QUESTION_CHARS)
    turns: list[PastTurn] = Field(default=[], max_length=MAX_QUESTIONS_PER_SESSION)
    job: str = Field(default="", max_length=MAX_JOB_CHARS)
    lang: Literal["en", "fr"] = "en"
    session: str = Field(default="", max_length=300)
    turnstile: str = Field(default="", max_length=2048)
    # The email scheduled after the previous answer, as "id.signature".
    copy_id: str = Field(default="", max_length=200)


class ContactRequest(BaseModel):
    email: str = Field(max_length=200, pattern=r"^[^\s@<>,;\"]+@[^\s@<>,;\"]+\.[^\s@<>,;\".]+$")
    message: str = Field(min_length=1, max_length=5000)
    turnstile: str = Field(default="", max_length=2048)


def visitor_ip(request: Request) -> str:
    # Vercel sets this header itself, so a visitor cannot fake it there.
    return request.headers.get("x-real-ip") or (request.client.host if request.client else "")


@app.get("/api/health")
async def health() -> dict[str, bool]:
    """The page calls this on arrival, which also wakes the server up."""
    return {
        "chat": twin is not None,
        "contact": bool(settings.resend_key and settings.contact_to),
        "conversation_emails": settings.sends_conversations,
        "bot_check": bool(settings.turnstile_secret),
    }


@app.post("/api/chat")
async def chat(body: ChatRequest, request: Request) -> StreamingResponse:
    question, job = clean_text(body.question), clean_text(body.job)
    if not question or (body.job and not job):
        raise HTTPException(422, "invalid_question")

    ip = visitor_ip(request)
    if not (chat_per_minute.allow(ip) and chat_per_day.allow(ip)):
        raise HTTPException(429, "too_many")

    session, session_id = body.session, sessions.read(body.session)
    if session_id is None:
        if not await is_human(settings.turnstile_secret, body.turnstile, ip):
            raise HTTPException(403, "bot_check")
        session = sessions.create()
        session_id = sessions.read(session)
    if not questions_per_session.allow(session_id):
        raise HTTPException(429, "too_many")
    if job and not jobs_per_day.allow(ip):
        raise HTTPException(429, "too_many")

    # Answers that AImine didn't write are left out of the conversation.
    turns = [
        (t.question, t.answer, t.note)
        for t in body.turns
        if signatures.valid(t.signature, t.question, t.answer, t.note)
    ]
    if len(turns) < len(body.turns):
        log.warning("Left out %d earlier answers with a wrong signature", len(body.turns) - len(turns))
    previous, _, signature = body.copy_id.rpartition(".")
    if not signatures.valid(signature, "copy", previous):
        previous = ""

    async def events():
        yield {"type": "session", "session": session}
        if twin is None:
            yield {"type": "error", "code": "resting"}
            return
        answer, seen = "", []
        history = [(q, a) for q, a, _ in turns if a][-MAX_TURNS:]
        async for event in twin.reply(question, history, body.lang, job):
            if event["type"] == "stats":  # For the logs. It holds no text from the visitor.
                log.info("Answered: %s", json.dumps(event))
                continue
            yield event
            if event["type"] == "text":
                answer = event["text"]
            seen.append(event)
        note = note_for(seen, job)[:MAX_NOTE_CHARS]
        yield {
            "type": "signed",
            "question": question,
            "note": note,
            "signature": signatures.sign(question, answer, note),
        }
        if settings.sends_conversations and copies_per_day.allow("all"):
            copy = await schedule_copy(settings, [*turns, (question, answer, note)], previous)
            if copy:
                yield {"type": "copy", "copy_id": f"{copy}.{signatures.sign('copy', copy)}"}

    async def stream():
        async for event in events():
            yield f"data: {json.dumps(event, ensure_ascii=False)}\n\n"
        yield 'data: {"type": "done"}\n\n'

    return StreamingResponse(
        stream(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no"},
    )


@app.post("/api/contact")
async def contact(body: ContactRequest, request: Request) -> dict[str, bool]:
    ip = visitor_ip(request)
    if not contact_per_hour.allow(ip):
        raise HTTPException(429, "too_many")
    if not body.message.strip():
        raise HTTPException(422, "empty_message")
    if not await is_human(settings.turnstile_secret, body.turnstile, ip):
        raise HTTPException(403, "bot_check")
    if not await send_message(settings, body.email, body.message.strip()):
        raise HTTPException(503, "not_sent")
    return {"sent": True}
