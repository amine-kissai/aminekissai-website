---
title_en: AI agents for engineering
title_fr: Agents IA pour l'ingénierie
url: /work
---
# AI agents for engineering
On these projects, Amine worked on the AI: designing and building the agents and the language model workflows.
## System Validation Assistant
A multi-agent system for vehicle testing, built with LangGraph and Python, from requirement to simulation verdict. One supervisor agent coordinates four others: find the requirement, generate the scenario, run it in IPG CarMaker, analyse the result and give a pass or fail verdict. Used by conversation, with no coding, and traceable from requirement to verdict. Public example: a braking requirement to stop within 50 m, tested at 60 km/h on ice (grip 0.2), failed. Amine built these LLM agents with LangGraph and Python.
Lessons Amine took from it: a simulation that finishes is not an answer. Can the scenario be built, did the run finish, and does the recorded behaviour meet the condition are three separate questions. If the signal needed to judge the car is missing, that is an execution problem, not a failed check.
What was hard: the tools the agents use were hard to make, and the small language model that ran locally sometimes didn't work correctly.
Public article: https://www.reply.com/autonomous-reply/fr/system-validation-assistant
## Multi-agent V-cycle
The V-cycle is the engineering path from requirements to design, then testing and validation. Agents support each step, engineers stay involved and in control, and the platform is not tied to one tool vendor. It addresses long cycles, heavy documentation, weak traceability and late feedback.
Public article: https://www.reply.com/autonomous-reply/fr/multi-agent-v-cycle-human-centric-safety-critical-engineering
## Test case generation
A related project: language model workflows that turn software requirements into test cases for MATLAB/Simulink. A test is initial conditions, an input to apply and an observation that settles the question. If the requirement leaves out a value, such as an allowed delay, the model should not invent it. The useful output is a draft test with the missing decision made visible.
