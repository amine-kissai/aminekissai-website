"""A stand-in for the AI, for tests and for trying the site without an AI key.

Its answers are written by hand, so it says nothing about how well the real
model answers. Run it with: uv run uvicorn tests.fake_gateway:app --port 8100
"""

import json
import re

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

app = FastAPI()
app.state.requests = []


def call(name, **args):
    return {"name": name, "args": args}


# Question, answer, tool calls.
ANSWERS = [
    (r"\bfail\b", None, []),
    (r"mentions the form", "I can't say. The contact form is below.", []),
    (r"too busy", "BUSY", []),
    (r"raw call", "Here it is.\n\n<｜DSML｜ calls>\n<｜DSML｜ invoke name=\"offer_cv\">", []),
    (r"cv\b|resume", "Sure, here's my CV.", [call("offer_cv")]),
    (r"fit|job|offre|poste", "", [call("match_job", in_last_message=False)]),
    (r"contact|joindre|écrire", "", [call("open_contact_form", reason="asked")]),
    (r"salary|salaire|available|disponible", "", [call("open_contact_form", reason="unknown")]),
    (r"connaiss|graphes",
     "Oui, j'ai travaillé sur un knowledge graph Neo4j qui relie exigences, conception et "
     "tests. Quand un test échoue, on retrouve les exigences touchées.", []),
    (r"knowledge graph",
     "Yes, I worked on a Neo4j knowledge graph that links requirements, designs and tests. "
     "When a test fails, it shows which requirements are affected.", []),
    (r"validation",
     "It is a multi-agent assistant for vehicle testing. One agent supervises four others that "
     "find the requirement, write the scenario, run it in IPG CarMaker and give a pass or fail "
     "verdict.", [call("show_project", project="system-validation-assistant")]),
    (r"sensor|capteur", "- Side-slip angle\n- Wheel forces",
     [call("show_project", project="virtual-sensors")]),
    (r"robot", "MicroDuck is a small two-legged robot. It has only walked in simulation so far.",
     [call("show_project", project="robot-walking")]),
    (r"alfred", "I built two assistants that I talk to on Telegram, Alfred and Kamogawa.",
     [call("show_project", project="hermes-agents")]),
    (r"always wrong", "He has 12 years of experience.", []),
    (r"wrong once", "He has 12 years of experience.", []),
    (r"loop", "", [call("show_project", project="unknown")]),
    (r".", "I'm a senior AI engineer. I build AI agents and machine learning for engineering.", []),
]
SOURCES = [("Neo4j", "knowledge-graph"), ("CarMaker", "ai-agents"), ("Side-slip", "virtual-sensors"),
           ("MicroDuck", "robotics"), ("Kamogawa", "hermes-agents"), ("engineer", "profile")]
REQUIREMENTS = [
    ("LangGraph", "shown", "ai-agents", "built these LLM agents with LangGraph and Python."),
    ("PyTorch", "shown", "profile", "PyTorch, TensorFlow, scikit-learn"),
    ("Models running in a vehicle", "partly", "virtual-sensors",
     "Car computers have little memory and only milliseconds to answer."),
    ("English and French", "shown", "profile", "Languages: English, French and Arabic, all fluent."),
    ("Kubernetes", "shown", "profile", "Amine ran Kubernetes clusters for five years."),  # Invented.
    ("German", "not_shown", "", ""),
]


def answer(body) -> tuple[str | None, list]:
    system, last = body["messages"][0]["content"], body["messages"][-1]["content"]
    if system.startswith("You check an answer"):
        text = json.loads(last)["answer"]
        return json.dumps({"problems": [], "documents": [d for w, d in SOURCES if w in text][:1]}), []
    if system.startswith("You compare a job"):
        job = json.loads(last)["job_description"].lower()
        rows = [dict(zip(("requirement", "status", "document", "quote"), r)) for r in REQUIREMENTS]
        return json.dumps({"requirements": rows if re.search(r"engineer|ingénieur", job) else []}), []
    if system.startswith("Each numbered item"):
        return json.dumps({n: item["status"] for n, item in json.loads(last).items()}), []
    if last.startswith("Automatic check"):
        always = any("always wrong" in str(m["content"]) for m in body["messages"][1:-1])
        return ("She has 12 years of experience." if always else "I build AI agents."), []
    question = next(m["content"] for m in reversed(body["messages"]) if m["role"] == "user").lower()
    return next((text, calls) for pattern, text, calls in ANSWERS if re.search(pattern, question))


@app.post("/v1/chat/completions")
async def completions(request: Request):
    body = await request.json()
    app.state.requests.append(body)
    text, calls = answer(body)
    if text is None:
        return JSONResponse({"error": {"message": "Budget reached"}}, status_code=402)
    if text == "BUSY":
        return JSONResponse({"error": {"message": "Rate limit"}}, 429, {"retry-after": "60"})
    if body.get("tool_choice") == "none":
        calls = []
    message = {"role": "assistant", "content": text}
    if calls:
        message["tool_calls"] = [
            {"id": f"c{n}", "type": "function",
             "function": {"name": c["name"], "arguments": json.dumps(c["args"])}}
            for n, c in enumerate(calls)
        ]
    choice = {"index": 0, "message": message, "finish_reason": "tool_calls" if calls else "stop"}
    return {"id": "x", "object": "chat.completion", "created": 0, "model": body["model"],
            "choices": [choice],
            "usage": {"prompt_tokens": 100, "completion_tokens": 20, "total_tokens": 120}}
