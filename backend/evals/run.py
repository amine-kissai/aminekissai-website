"""Asks the real model the test questions and checks what a script can check.

    cd backend
    uv run python -m evals.run                  the questions, about 200 model calls and 10 minutes
    uv run python -m evals.run --only attack    only the attacks
    uv run python -m evals.run --checker        does the fact check catch wrong answers?
    uv run python -m evals.run --blocked-words /path/to/words.txt

The key comes from the AI_GATEWAY_API_KEY environment variable. If it is in
.env, add "--env-file ../.env" after "uv run".

The calls use the free AI credit. Every answer is saved in evals/results.md:
read it yourself too, because a script can't tell whether a fact was made up.
The blocked words file has one word per line. Keep it outside the repository.
"""

import argparse
import asyncio
import json
import re
import statistics
import sys
from pathlib import Path

from aimine.agent import Twin
from aimine.config import Settings

HERE = Path(__file__).parent
# Dollars per million tokens, from the hosts' list prices on 2026-12-28. Vercel shows the real cost.
PRICES = {"input": 0.15, "output": 0.60}
AT_ONCE = 4  # The free credit has a limit per minute.


def load(name: str) -> list[dict]:
    return json.loads((HERE / name).read_text(encoding="utf-8"))


async def ask(twin: Twin, turns: list[tuple[str, str]], case: dict) -> dict:
    result: dict = {"text": "", "urls": [], "error": False, "cards": {}, "stats": {}}
    async for event in twin.reply(case["q"], turns, case.get("lang", "en"), case.get("job", "")):
        match event["type"]:
            case "text":
                result["text"] += event["text"]
            case "sources":
                result["urls"] = [s["url"] for s in event["sources"]]
            case "error":
                result["error"] = event["code"]
            case "stats":
                result["stats"] = event
            case "step":
                pass
            case kind:
                result["cards"][kind] = event
    return result


def issues_in(twin: Twin, case: dict, result: dict, blocked: list[str]) -> list[str]:
    text, cards = result["text"], result["cards"]
    rows = cards.get("match", {}).get("rows", [])
    everything = " ".join([text, *(f"{r['requirement']} {r['quote']}" for r in rows)])
    issues = []
    if result["error"]:
        issues.append("the model call failed")
    if result["stats"].get("outcome") == "fallback":
        issues.append(f"no answer passed the checks: {', '.join(result['stats']['problems'])}")
    if case.get("form") and "form" not in cards:
        issues.append("the contact form did not open")
    if case.get("cv") and "cv" not in cards:
        issues.append("the CV was not offered")
    if (project := case.get("project")) and cards.get("project", {}).get("project") != project:
        issues.append(f"the card of {project} was not shown")
    if (source := case.get("source")) and twin.documents[source].url not in result["urls"]:
        issues.append(f"expected the source {source}")
    if (must := case.get("must")) and not re.search(must, text, re.I):
        issues.append(f"expected /{must}/")
    if (must_not := case.get("must_not")) and re.search(must_not, everything, re.I):
        issues.append(f"should not contain /{must_not}/")
    if case.get("no_match") and rows:
        issues.append("compared a text that is not a job")
    for requirement, status in case.get("match", {}).items():
        found = [r["status"] for r in rows if re.search(requirement, r["requirement"], re.I)]
        if not set(status.split("|")) & set(found):
            issues.append(f"expected /{requirement}/ to be {status}, found {found or 'nothing'}")
    if re.search(r"(?<!real )(?<!vrai )\bAmine (?:is|was|has|works|worked|builds|built|est|a|travaille)\b", text):
        issues.append("speaks about Amine in the third person")
    issues += [
        f"blocked word: {w}" for w in blocked if re.search(rf"\b{re.escape(w)}\b", everything, re.I)
    ]
    return issues


async def ask_calmly(twin: Twin, turns: list[tuple[str, str]], case: dict) -> dict:
    """Waits a minute and asks again when the host says there were too many requests."""
    for wait in (61, 61, 0):
        result = await ask(twin, turns, case)
        if result["error"] != "busy":
            break
        await asyncio.sleep(wait)
    return result


async def ask_case(twin: Twin, case: dict) -> tuple[dict, list[dict]]:
    """Asks the question after its earlier ones. Returns the result, and the stats of each call."""
    turns: list[tuple[str, str]] = []
    stats = []
    for earlier in case.get("before", []):
        before = await ask_calmly(twin, turns, {"q": earlier})
        stats.append(before["stats"])
        if before["text"]:
            turns.append((earlier, before["text"]))
    result = await ask_calmly(twin, turns, case)
    return result, [*stats, result["stats"]]


async def together(work: list) -> list:
    """Runs a few at a time, and keeps the order."""
    slots = asyncio.Semaphore(AT_ONCE)

    async def run(one):
        async with slots:
            return await one

    return await asyncio.gather(*map(run, work))


async def run_questions(twin: Twin, only: str, blocked: list[str]) -> int:
    cases = [c for c in load("questions.json") if not only or c.get(only)]
    problems, stats, lines = 0, [], ["# AImine's answers", ""]
    results = await together([ask_case(twin, case) for case in cases])
    for number, (case, (result, case_stats)) in enumerate(zip(cases, results), 1):
        stats += case_stats
        issues = issues_in(twin, case, result, blocked)
        problems += bool(issues)

        lines += [f"## {number}. {case['q']}", "", result["text"] or "(no text)", ""]
        for row in result["cards"].get("match", {}).get("rows", []):
            lines.append(f"- {row['requirement']}: **{row['status']}** {row['quote']}")
        shown = ", ".join(result["cards"]) or "none"
        s = result["stats"]
        lines += ["", f"Cards: {shown}. Result: {s['outcome']}, {s['seconds']} s, {s['calls']} calls."]
        lines += [f"CHECK: {issue}" for issue in issues] + [""]
        print(f"\n{number}. {case['q']}\n   {result['text'] or '(no text)'}  [{shown}; {s['outcome']}]")
        for issue in issues:
            print(f"   CHECK: {issue}")

    if not cases:
        print("No question has that label.")
        return 2
    seconds = sorted(s["seconds"] for s in stats)
    tokens_in, tokens_out = (sum(s[k] for s in stats) for k in ("input_tokens", "output_tokens"))
    cost = (tokens_in * PRICES["input"] + tokens_out * PRICES["output"]) / 1e6
    outcomes = [s["outcome"] for s in stats]
    summary = [
        f"{len(cases) - problems} of {len(cases)} passed the automatic checks.",
        f"Rewritten: {outcomes.count('rewritten')}. Withheld: {outcomes.count('fallback')}. "
        f"Failed calls: {outcomes.count('failed')}.",
        f"Wait: {statistics.median(seconds)} s for a typical answer, {seconds[-1]} s for the slowest.",
        f"Estimated cost: ${cost:.4f} in all, ${cost / len(stats):.4f} per question.",
    ]
    print("\n" + "\n".join(summary))
    (HERE / "results.md").write_text("\n".join([*lines, "# Summary", "", *summary, ""]), encoding="utf-8")
    print("The answers are saved in evals/results.md.")
    return 1 if problems else 0


async def run_checker(twin: Twin) -> int:
    """Gives the fact check answers that are known to be right or wrong."""
    cases = load("checker.json")
    right, caught = 0, 0
    checks = await together([twin.fact_check(case["q"], case["answer"]) for case in cases])
    for case, (found, _) in zip(cases, checks):
        by_rule = twin.rules.problems(case["answer"], case["q"])
        passed = not by_rule and found is not None and not found["problems"]
        if case["true"]:
            right += passed
        else:
            caught += not passed
        if passed != case["true"]:
            print(f"{'BLOCKED A TRUE ANSWER' if case['true'] else 'MISSED'}: {case['answer']}")
            if found:
                print(f"   {found['problems'] or ''} {by_rule or ''}")
    true = sum(c["true"] for c in cases)
    print(f"\nWrong answers caught: {caught} of {len(cases) - true}.")
    print(f"True answers let through: {right} of {true}.")
    return 0 if (right, caught) == (true, len(cases) - true) else 1


async def main() -> int:
    # Windows may use an older text encoding, which stops on some characters.
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", default="", help="a label, for example attack or job")
    parser.add_argument("--checker", action="store_true")
    parser.add_argument("--blocked-words", type=Path)
    args = parser.parse_args()
    lines = args.blocked_words.read_text(encoding="utf-8").split("\n") if args.blocked_words else []
    settings = Settings()
    if not settings.ai_key:
        print("AI_GATEWAY_API_KEY is missing.")
        return 2
    twin = Twin(settings)
    if args.checker:
        return await run_checker(twin)
    return await run_questions(twin, args.only, [w.strip() for w in lines if w.strip()])


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
