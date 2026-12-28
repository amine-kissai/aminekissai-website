---
title_en: This website, and AImine
title_fr: Ce site, et AImine
url: /work/this-website
---
# This website and AImine (personal project, 2026)
Amine's portfolio, with AImine, the AI digital twin that answers visitors. Built with Next.js, TypeScript, Python, FastAPI, LangGraph and the open-source model DeepSeek V4.1 Flash. Claude Code wrote most of the code. Amine decided what the site should do, what AImine may say and when it should refuse, and sent back what was not right.
AImine is a LangGraph graph, and every question takes the same route:
- Input check: limits on length and rate, hidden characters removed, and only earlier answers that AImine really gave are kept.
- Answer: the model writes from documents about Amine's work. Four tools: show a project, offer the CV, compare a job description, open the contact form.
- Answer check: code looks for unknown links and numbers, then a second call to the model compares the answer with the documents. A rejected answer is rewritten once. If that fails too, the visitor gets a plain sentence and the contact form.
Job descriptions: each match must quote a passage from the documents, and code checks that the passage exists. A second check can lower a result, never raise it.
There is no vector database, because all the documents fit in one prompt. The site has no database either: the browser keeps the conversation, and Amine gets a copy by email.
