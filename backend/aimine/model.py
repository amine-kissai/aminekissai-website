"""The connection to the AI model."""

import json
import logging
import re
from typing import Any

from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
from openai import APIConnectionError, InternalServerError

from .config import MAX_ANSWER_TOKENS, Settings

log = logging.getLogger("aimine")


def build_model(settings: Settings, name: str = "", **overrides: Any) -> ChatOpenAI:
    gateway: dict[str, Any] = {}
    if settings.ai_no_training:
        gateway["disallowPromptTraining"] = True
    if settings.ai_providers:
        gateway["only"] = settings.ai_providers
    extra: dict[str, Any] = {"reasoning": {"effort": settings.ai_reasoning}}
    if gateway:
        extra["providerOptions"] = {"gateway": gateway}
    return ChatOpenAI(
        model=name or settings.ai_model,
        base_url=settings.ai_base_url,
        api_key=settings.ai_key,
        temperature=0.2,
        max_tokens=MAX_ANSWER_TOKENS,
        timeout=25,
        max_retries=0,  # See `call`.
        use_responses_api=False,
        extra_body=extra,
        **overrides,
    )


async def call(model: Any, messages: list) -> AIMessage:
    """Asks the model, and tries once more if the host had a problem.

    After "too many requests" the hosts ask for a one-minute wait. That is too long
    for a visitor, so the error is passed on and the chat says to try again.
    """
    try:
        return await model.ainvoke(messages)
    except (APIConnectionError, InternalServerError) as error:
        log.warning("Trying again after %s", type(error).__name__)
        return await model.ainvoke(messages)


def text_of(reply: AIMessage) -> str:
    """The words of a reply. Some hosts let raw tool calls slip in, as "<｜DSML｜ ...": cut them."""
    return re.split(r"<\s*[|｜]", reply.text)[0].strip()


def without_thinking(model: Any) -> Any:
    """The same model, answering at once. Its thinking sometimes uses all the space for the answer."""
    if not isinstance(model, ChatOpenAI):
        return model
    return model.bind(extra_body={**(model.extra_body or {}), "reasoning": {"enabled": False}})


async def ask_json(model: Any, system: str, user: str) -> tuple[dict | None, list[AIMessage]]:
    """Asks for a JSON object, twice at most. Returns it, or None, with the replies received.

    The JSON is read from plain text, because hosts differ in what they support.
    """
    replies: list[AIMessage] = []
    for attempt in (model, without_thinking(model)):
        reply = await call(attempt, [SystemMessage(system), HumanMessage(user)])
        replies.append(reply)
        text = reply.text
        try:
            data = json.loads(text[text.index("{") : text.rindex("}") + 1])
        except ValueError:
            log.warning("The model's JSON could not be read")
            continue
        if isinstance(data, dict):
            return data, replies
    return None, replies
