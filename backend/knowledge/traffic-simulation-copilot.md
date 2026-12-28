---
title_en: Traffic simulation copilot
title_fr: Copilote de simulation de trafic
url: /work/traffic-simulation-copilot
---
# Traffic simulation copilot (Nokia Bell Labs, 2023 to 2024)
An assistant that answers questions from the documentation of SUMO, an open-source traffic simulator, using retrieval (RAG) and a local language model. Built with Python, LangChain, Chroma and Ollama.
Why: people can ask in the language of a traffic problem, without knowing the name of the feature. "How do I count the cars on a road?" can mean the cars there now or those that passed in the last minute, and each leads to a different part of the manual.
How: the documentation is split into passages and indexed by meaning in Chroma, the closest passages are found, and the local model answers from them. The documentation can change without training a new model.
When an answer is wrong, Amine first reads what the search returned, then looks at the phrasing and the split. If the right passage is there, the problem is how the model used it. Being able to inspect the evidence is what Amine values most in this design.
At Nokia Bell Labs, Amine also built LangGraph agents that generate traffic scenarios with local models, and automated the calibration of traffic models in Python.
