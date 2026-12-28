---
title_en: A chat client for the terminal
title_fr: Un client de chat pour le terminal
url: /work/terminal-chat
---
# Terminal chat (personal project)
A small Python client to talk to language models from a terminal, with Requests and the Hugging Face Inference API. The models are hosted, so there is nothing heavy to download.
When a request fails, the client removes the pending question with messages.pop(). Otherwise the model would receive two questions in a row, including one the user thought was abandoned. Lesson: what a model remembers depends on what the client sends it.
The conversation stays in memory and a new start is a fresh one. Answers can arrive word by word, waiting time is limited, and server errors are retried with longer and longer pauses.
