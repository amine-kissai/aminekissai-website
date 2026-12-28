"""Every setting comes from an environment variable. See .env.example."""

import os
from dataclasses import dataclass, field


def _flag(name: str, default: bool) -> bool:
    value = os.getenv(name, "").strip().lower()
    return default if not value else value in {"1", "true", "yes", "on"}


def _list(name: str) -> list[str]:
    return [item.strip() for item in os.getenv(name, "").split(",") if item.strip()]


def _text(name: str, default: str = "") -> str:
    return os.getenv(name, "").strip() or default


@dataclass(frozen=True)
class Settings:
    # AI model
    ai_key: str = field(default_factory=lambda: _text("AI_GATEWAY_API_KEY"), repr=False)
    ai_base_url: str = field(
        default_factory=lambda: _text("AI_BASE_URL", "https://ai-gateway.vercel.sh/v1")
    )
    ai_model: str = field(
        default_factory=lambda: _text("AI_MODEL", "deepseek/deepseek-v4.1-flash")
    )
    ai_reasoning: str = field(default_factory=lambda: _text("AI_REASONING", "low"))
    # The model that checks the answers. Empty means the same one.
    ai_check_model: str = field(default_factory=lambda: _text("AI_CHECK_MODEL"))
    # Hosts allowed to run the model. Empty means any host that does not train on messages.
    ai_providers: list[str] = field(default_factory=lambda: _list("AI_PROVIDERS"))
    ai_no_training: bool = field(default_factory=lambda: _flag("AI_NO_TRAINING", True))

    # Contact form
    resend_key: str = field(default_factory=lambda: _text("RESEND_API_KEY"), repr=False)
    contact_to: str = field(default_factory=lambda: _text("CONTACT_TO_EMAIL"), repr=False)
    contact_from: str = field(
        default_factory=lambda: _text(
            "CONTACT_FROM_EMAIL", "aminekissai.com <form@contact.aminekissai.com>"
        )
    )

    # Emails Amine a copy of each conversation. It needs the two settings above.
    email_conversations: bool = field(
        default_factory=lambda: _flag("EMAIL_CONVERSATIONS", True)
    )

    # Bot check
    turnstile_secret: str = field(
        default_factory=lambda: _text("TURNSTILE_SECRET_KEY"), repr=False
    )

    # Shows the 1.01 and 1.35 degree results. The website reads the same variable.
    show_error_figures: bool = field(
        default_factory=lambda: _flag("SHOW_ERROR_FIGURES", True)
    )

    @property
    def sends_conversations(self) -> bool:
        return bool(self.email_conversations and self.resend_key and self.contact_to)


# Limits that protect the free AI credit.
MAX_QUESTION_CHARS = 600
MAX_JOB_CHARS = 8000
MAX_TURNS = 5  # How many earlier exchanges the model reads.
MAX_NOTE_CHARS = 14000
CONVERSATION_EMAIL_DELAY = 10  # Minutes after the visitor's last message.
MAX_ANSWER_CHARS = 3000
MAX_ANSWER_TOKENS = 2500
MAX_TOOL_ROUNDS = 3
MAX_REQUIREMENTS = 10
MAX_REPLY_SECONDS = 50  # Vercel stops the server after 60 (vercel.json).
MAX_QUESTIONS_PER_SESSION = 20
