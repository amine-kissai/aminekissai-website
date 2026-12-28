"""AImine as a LangGraph graph.

    START -> agent <-> tools            the model answers, and chooses tools
               |         |
               |         +--> match     compares a pasted job description
               v               |
             check <-> rewrite |        code rules, then a second model call
               |               |
               v               v
             deliver <---------+        the only step that reaches the visitor

A job description sent from its own box goes straight to `match`. That step has no
tools, so text pasted by a stranger never meets a model that can use them.
"""

import asyncio
import json
import logging
import re
import time
from collections.abc import AsyncIterator
from operator import add
from typing import Annotated, Any, Literal, TypedDict

from langchain_core.messages import AIMessage, AnyMessage, HumanMessage, SystemMessage, ToolMessage
from langchain_core.tools import tool
from langgraph.config import get_stream_writer
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages

from .config import (
    MAX_ANSWER_CHARS,
    MAX_REPLY_SECONDS,
    MAX_REQUIREMENTS,
    MAX_TOOL_ROUNDS,
    Settings,
)
from .guardrails import AnswerRules, has_passage
from .knowledge import Document, load_documents
from .model import ask_json, build_model, call, text_of
from .prompt import CHECK_RULES, MATCH_CHECK_RULES, MATCH_RULES, RULES, with_documents
from .replies import REPLIES

log = logging.getLogger("aimine")
MAX_DRAFT_CHARS = 1000
MAX_REQUIREMENT_CHARS = 160
MIN_JOB_CHARS = 80
TOOL_NAME = re.compile(r"\w+[A-Z]\w*")  # A capital after the first letter: SQL, PyTorch.
SAYS_FORM = re.compile(r"\b(?:contact form|form (?:is |right |just )*(?:below|here|there)|formulaire)\b", re.I)
LANGUAGES = {"en": "English", "fr": "French"}

# The projects with a page on the site. The page has the pictures and the text of the cards.
Project = Literal[
    "virtual-sensors",
    "system-validation-assistant",
    "multi-agent-v-cycle",
    "sumo-agent-studio",
    "robot-walking",
    "traffic-simulation-copilot",
    "hermes-agents",
    "overtime",
    "this-website",
    "vehicle-counting",
    "terminal-chat",
    "travel-mode-choice",
]
PROJECTS: tuple[str, ...] = Project.__args__


@tool
def show_project(project: Project) -> str:
    """Show a card for one of your projects, with a picture and links to its article."""


@tool
def offer_cv() -> str:
    """Show a button that downloads your public CV."""


@tool
def match_job(in_last_message: bool) -> str:
    """Compare a job description with your documents.

    Args:
        in_last_message: True if the visitor's last message contains the job requirements.
            False shows a box where the visitor can paste them.
    """


@tool
def open_contact_form(
    reason: Literal["asked", "unknown", "private"], draft_message: str = ""
) -> str:
    """Show the contact form in the chat so the visitor can write to the real Amine.

    Args:
        reason: "asked" if the visitor wants to write to you, "unknown" if the documents do
            not answer the question, "private" if you may not discuss it.
        draft_message: Optional first draft of the visitor's message, in their language and in
            their voice. Use only what they told you. Leave it empty if they said little.
    """


TOOLS = [show_project, offer_cv, match_job, open_contact_form]


class State(TypedDict, total=False):
    messages: Annotated[list[AnyMessage], add_messages]
    lang: str
    question: str
    visitor_text: str
    job: str
    rounds: int
    cards: Annotated[list[dict], add]
    draft: str
    problems: dict[str, str]
    documents: list[str]
    rewrites: int
    outcome: str
    calls: Annotated[list[dict], add]


def _usage(*replies: AIMessage) -> list[dict]:
    """The size of each model call, to follow the cost."""
    return [
        {
            "input": (r.usage_metadata or {}).get("input_tokens", 0),
            "output": (r.usage_metadata or {}).get("output_tokens", 0),
        }
        for r in replies
    ]


def _form(draft: str = "") -> dict:
    return {"type": "form", "draft": draft[:MAX_DRAFT_CHARS]}


def _step(name: str) -> None:
    get_stream_writer()({"type": "step", "step": name})


class Twin:
    def __init__(self, settings: Settings, model: Any = None, checker: Any = None) -> None:
        self.documents: dict[str, Document] = load_documents(settings.show_error_figures)
        self.model = model or build_model(settings)
        self.checker = checker or model or build_model(settings, settings.ai_check_model)
        self.with_tools = self.model.bind_tools(TOOLS)
        self.without_tools = self.model.bind_tools(TOOLS, tool_choice="none")
        self.system = SystemMessage(with_documents(RULES, self.documents))
        self.check_prompt = with_documents(CHECK_RULES, self.documents)
        self.match_prompt = with_documents(MATCH_RULES, self.documents)
        self.rules = AnswerRules(self.documents, RULES)
        self.graph = self._build()

    def _build(self):
        graph = StateGraph(State)
        for node in (self.agent, self.tools, self.match, self.check, self.rewrite, self.deliver):
            graph.add_node(node.__name__, node)
        graph.add_conditional_edges(
            START, lambda s: "match" if s.get("job") else "agent", ["match", "agent"]
        )
        graph.add_conditional_edges("agent", self._after_agent, ["tools", "check"])
        graph.add_conditional_edges(
            "tools", self._after_tools, ["match", "agent", "check", "deliver"]
        )
        graph.add_conditional_edges("check", self._after_check, ["rewrite", "deliver"])
        graph.add_edge("rewrite", "check")
        graph.add_edge("match", "deliver")
        graph.add_edge("deliver", END)
        return graph.compile()

    # --- Answering ----------------------------------------------------------

    async def agent(self, state: State) -> State:
        _step("reading")
        rounds = state.get("rounds", 0)
        model = self.with_tools if rounds < MAX_TOOL_ROUNDS else self.without_tools
        reply = await call(model, [self.system, *state["messages"]])
        return {
            "messages": [reply],
            "draft": text_of(reply),
            "rounds": rounds + 1,
            "calls": _usage(reply),
        }

    def _after_agent(self, state: State) -> str:
        asked = state["messages"][-1].tool_calls and state["rounds"] <= MAX_TOOL_ROUNDS
        return "tools" if asked else "check"

    async def tools(self, state: State) -> State:
        """Turns tool calls into cards. No tool changes anything or contacts anyone."""
        replies = REPLIES[state["lang"]]
        update: State = {"messages": [], "cards": []}
        for asked in state["messages"][-1].tool_calls:
            args, result = asked["args"], "Shown. Now answer in words."
            if asked["name"] == "show_project" and args.get("project") in PROJECTS:
                update["cards"].append({"type": "project", "project": args["project"]})
            elif asked["name"] == "offer_cv":
                update["cards"].append({"type": "cv"})
            elif asked["name"] == "match_job":
                last = state["question"]
                if args.get("in_last_message") is True and len(last) >= MIN_JOB_CHARS:
                    update["job"] = last
                else:
                    update["cards"].append({"type": "job_box"})
                    if not state["draft"]:
                        update |= {"draft": replies["job_box"], "outcome": "fixed"}
            elif asked["name"] == "open_contact_form":
                update["cards"].append(_form(str(args.get("draft_message") or "")))
                if not state["draft"]:
                    fixed = replies.get(str(args.get("reason")), "")
                    update |= {"draft": fixed, "outcome": "fixed"}
            else:
                result = "This tool or project does not exist. Answer without it."
            update["messages"].append(ToolMessage(result, tool_call_id=asked["id"]))
        return update

    def _after_tools(self, state: State) -> str:
        if state.get("job"):
            return "match"
        if state.get("outcome") == "fixed":
            return "deliver"
        return "check" if state["draft"] else "agent"

    # --- Checking -----------------------------------------------------------

    async def fact_check(self, question: str, answer: str) -> tuple[dict | None, list[AIMessage]]:
        """Asks a second model call if the documents support the answer."""
        pair = json.dumps({"visitor": question, "answer": answer}, ensure_ascii=False)
        found, replies = await ask_json(self.checker, self.check_prompt, pair)
        if found is None or not isinstance(found.get("problems"), list):
            return None, replies
        return found, replies

    async def check(self, state: State) -> State:
        _step("checking")
        answer = state["draft"]
        if not answer or len(answer) > MAX_ANSWER_CHARS:
            return {"problems": {"length": "Answer in one to four sentences."}}
        if problems := self.rules.problems(answer, state["visitor_text"]):
            return {"problems": problems}
        found, replies = await self.fact_check(state["question"], answer)
        if found is None:  # An answer that could not be checked is not shown.
            return {"problems": {"unchecked": "Answer more simply."}, "calls": _usage(*replies)}
        facts = [
            f'"{p.get("statement", "")}": {p.get("reason", "")}' if isinstance(p, dict) else str(p)
            for p in found["problems"]
        ]
        documents = found.get("documents")
        return {
            "problems": {"facts": " ".join(facts)[:1500]} if facts else {},
            "documents": [
                d for d in documents if isinstance(d, str) and d in self.documents
            ][:2] if isinstance(documents, list) else [],
            "calls": _usage(*replies),
        }

    def _after_check(self, state: State) -> str:
        return "rewrite" if state["problems"] and not state.get("rewrites") else "deliver"

    async def rewrite(self, state: State) -> State:
        _step("rewriting")
        log.info("Rewriting an answer: %s", ", ".join(state["problems"]))
        request = (
            "Automatic check, not the visitor: your draft can't be shown yet.\n"
            f"Draft: {state['draft'][:MAX_ANSWER_CHARS] or '(empty)'}\n"
            f"To fix: {' '.join(state['problems'].values())}\n"
            "Write only the corrected answer to the visitor's last message, in the visitor's "
            "language. Leave out what the documents do not support."
        )
        history = [m for m in state["messages"] if not isinstance(m, ToolMessage)]
        history = [m for m in history if not getattr(m, "tool_calls", None)]
        if history and isinstance(history[-1], AIMessage):
            history.pop()  # The rejected draft is quoted in the request.
        reply = await call(
            self.without_tools, [self.system, *history, HumanMessage(request)]
        )
        return {
            "draft": text_of(reply),
            "rewrites": state.get("rewrites", 0) + 1,
            "calls": _usage(reply),
        }

    # --- Job descriptions ---------------------------------------------------

    async def match(self, state: State) -> State:
        """Compares a job description with the documents. Code verifies every quote."""
        _step("matching")
        fixed, lang = REPLIES[state["lang"]], state["lang"]
        prompt = self.match_prompt.replace("LANGUAGE", LANGUAGES[lang])
        found, replies = await ask_json(
            self.model, prompt, json.dumps({"job_description": state["job"]}, ensure_ascii=False)
        )
        calls = _usage(*replies)
        if found is None:
            return {"draft": fixed["unchecked"], "cards": [_form()], "outcome": "fallback", "calls": calls}
        rows = self._verified_rows(found.get("requirements"))
        if not rows:
            return {
                "draft": fixed["not_a_job"], "cards": [{"type": "job_box"}],
                "outcome": "fixed", "calls": calls,
            }

        proven = {str(n): row for n, row in enumerate(rows, 1) if row["status"] != "not_shown"}
        if proven:
            _step("checking")
            items = {
                n: {"requirement": r["requirement"], "passage": r["quote"], "status": r["status"]}
                for n, r in proven.items()
            }
            verdicts, replies = await ask_json(
                self.checker, MATCH_CHECK_RULES, json.dumps(items, ensure_ascii=False)
            )
            calls += _usage(*replies)
            if verdicts is None:  # Without the second opinion, every row would wrongly say no.
                return {
                    "draft": fixed["unchecked"], "cards": [_form()], "outcome": "fallback", "calls": calls,
                }
            for number, row in proven.items():
                self._lower(row, str(verdicts.get(number, "not_shown")))

        for row in rows:
            source = row.pop("document")
            if row["quote"]:
                row["source"] = self.documents[source].as_source(lang)
        return {
            "draft": fixed["match"], "cards": [{"type": "match", "rows": rows}],
            "outcome": "matched", "calls": calls,
        }

    def _verified_rows(self, items: Any) -> list[dict]:
        rows = []
        for item in items if isinstance(items, list) else []:
            if not isinstance(item, dict) or not str(item.get("requirement") or "").strip():
                continue
            row = {
                "requirement": str(item["requirement"]).strip()[:MAX_REQUIREMENT_CHARS],
                "status": item.get("status"),
                "document": item.get("document"),
                "quote": str(item.get("quote") or "").strip(),
            }
            document = self.documents.get(str(row["document"]))
            real = document is not None and has_passage(document, row["quote"])
            if row["status"] not in ("shown", "partly") or not real:
                row |= {"status": "not_shown", "quote": "", "document": ""}
            rows.append(row)
        return rows[:MAX_REQUIREMENTS]

    @staticmethod
    def _lower(row: dict, verdict: str) -> None:
        """The second opinion can lower a result, never raise it.

        If the passage names the tool that the job asks for, such as PyTorch, it proves
        at least a part, whatever the second opinion says.
        """
        names = {w for w in re.findall(r"\w+", row["requirement"]) if TOOL_NAME.fullmatch(w)}
        named = names & set(re.findall(r"\w+", row["quote"]))
        if verdict == "partly" or (verdict != "shown" and named):
            row["status"] = "partly"
        elif verdict != "shown":
            row |= {"status": "not_shown", "quote": "", "document": ""}

    # --- The visitor's side -------------------------------------------------

    async def deliver(self, state: State) -> State:
        send = get_stream_writer()
        text, cards = state["draft"], state.get("cards", [])
        if SAYS_FORM.search(text):  # The model sometimes says it is there without opening it.
            cards = [*cards, _form()]
        outcome = state.get("outcome") or ("rewritten" if state.get("rewrites") else "ok")
        sources = state.get("documents", [])
        if state.get("problems"):
            log.warning("Answer withheld: %s", ", ".join(state["problems"]))
            text, outcome, sources = REPLIES[state["lang"]]["unchecked"], "fallback", []
            cards = [*cards, _form()]
        if text:
            send({"type": "text", "text": text})
        if sources and outcome in ("ok", "rewritten"):
            found = [self.documents[d].as_source(state["lang"]) for d in sources]
            send({"type": "sources", "sources": found})
        shown = set()
        for card in cards:  # One card of each kind, except projects.
            key = (card["type"], card.get("project"))
            if key not in shown:
                shown.add(key)
                send(card)
        return {"outcome": outcome}

    async def reply(
        self, question: str, turns: list[tuple[str, str]], lang: str, job: str = ""
    ) -> AsyncIterator[dict]:
        """Yields step, text, sources, card, error and stats events."""
        messages: list[AnyMessage] = []
        for asked, answered in turns:
            messages += [HumanMessage(asked), AIMessage(answered)]
        state: State = {
            "messages": [*messages, HumanMessage(question)],
            "lang": lang,
            "question": question,
            "visitor_text": "\n".join([*(asked for asked, _ in turns), question]),
            "job": job,
        }
        started, final = time.monotonic(), {}
        try:
            async with asyncio.timeout(MAX_REPLY_SECONDS):
                async for mode, data in self.graph.astream(
                    state, {"recursion_limit": 20}, stream_mode=["custom", "values"]
                ):
                    if mode == "custom":
                        yield data
                    else:
                        final = data
        except Exception as error:  # The visitor gets the contact form instead.
            log.error("AI call failed: %s: %s", type(error).__name__, str(error)[:300])
            busy = getattr(error, "status_code", None) == 429
            yield {"type": "error", "code": "busy" if busy else "resting"}
        calls = final.get("calls", [])
        yield {
            "type": "stats",
            "outcome": final.get("outcome", "failed"),
            "problems": sorted(final.get("problems") or {}),
            "calls": len(calls),
            "input_tokens": sum(c["input"] for c in calls),
            "output_tokens": sum(c["output"] for c in calls),
            "seconds": round(time.monotonic() - started, 1),
        }
