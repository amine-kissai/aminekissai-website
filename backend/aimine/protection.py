"""Bot check, visitor sessions and rate limits.

The counters live in memory, so each server instance has its own. They stop
casual abuse. The Vercel firewall rule and the daily AI budget are the hard stops.
"""

import hashlib
import hmac
import json
import logging
import secrets
import time
from collections import deque

import httpx

log = logging.getLogger("aimine")
VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
SESSION_SECONDS = 2 * 60 * 60


async def is_human(secret: str, token: str, ip: str) -> bool:
    if not secret:
        return True
    if not token:
        return False
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            response = await client.post(
                VERIFY_URL, json={"secret": secret, "response": token, "remoteip": ip}
            )
        return response.json().get("success") is True
    except (httpx.HTTPError, ValueError) as error:
        log.error("Bot check failed: %s", type(error).__name__)
        return False


class Sessions:
    """Signed tokens, so one bot check covers a whole conversation."""

    def __init__(self, secret: str) -> None:
        self.key = hashlib.sha256(b"aimine-session:" + (secret or secrets.token_hex()).encode()).digest()

    def _sign(self, payload: str) -> str:
        return hmac.new(self.key, payload.encode(), hashlib.sha256).hexdigest()

    def create(self) -> str:
        payload = f"{secrets.token_urlsafe(12)}.{int(time.time()) + SESSION_SECONDS}"
        return f"{payload}.{self._sign(payload)}"

    def read(self, token: str) -> str | None:
        """Returns the session id, or None if the token is invalid or expired."""
        payload, _, signature = token.rpartition(".")
        if not payload or not hmac.compare_digest(self._sign(payload).encode(), signature.encode()):
            return None
        session_id, expires = payload.rsplit(".", 1)
        return session_id if int(expires) > time.time() else None


class Signatures:
    """Marks AImine's answers, so a visitor can't send back a conversation that never happened."""

    def __init__(self, secret: str) -> None:
        self.key = hashlib.sha256(b"aimine-answer:" + (secret or secrets.token_hex()).encode()).digest()

    def sign(self, *parts: str) -> str:
        payload = json.dumps(parts).encode()
        return hmac.new(self.key, payload, hashlib.sha256).hexdigest()

    def valid(self, signature: str, *parts: str) -> bool:
        return hmac.compare_digest(self.sign(*parts).encode(), signature.encode())


class RateLimit:
    MAX_KEYS = 10_000

    def __init__(self, limit: int, seconds: int) -> None:
        self.limit, self.seconds = limit, seconds
        self.hits: dict[str, deque[float]] = {}

    def allow(self, key: str) -> bool:
        now = time.monotonic()
        if len(self.hits) > self.MAX_KEYS:
            self.hits = {k: h for k, h in self.hits.items() if h and now - h[-1] < self.seconds}
        hits = self.hits.setdefault(key, deque())
        while hits and now - hits[0] >= self.seconds:
            hits.popleft()
        if len(hits) >= self.limit:
            return False
        hits.append(now)
        return True
