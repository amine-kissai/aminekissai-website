---
title_en: Alfred and Kamogawa, two personal assistants
title_fr: Alfred et Kamogawa, deux assistants personnels
url: /work/hermes-agents
---
# Alfred and Kamogawa (personal project, working prototype)
Two assistants that Amine built and talks to on Telegram, with Hermes Agent, OpenAI models, Gmail, Google Calendar, Google Drive and Notion. Alfred manages commitments. Kamogawa keeps a training and meal journal. The hard part was deciding when a message is enough to change something.
- Alfred's morning routine checks Gmail for confirmed bookings, compares them with the calendar and prepares one briefing. Alfred can also list open commitments and draft follow-ups on request. One scan each morning, by choice, so a later change can wait until the next day.
- Kamogawa takes short messages, meal photos and workout reports, with no form. An unknown portion stays unknown. It can review a training week or suggest a session. If the user writes "Gym done, 50 minutes. Actually, 40", the journal should keep one session of 40 minutes.
- Rules: a confirmed booking can justify a private calendar entry, an invitation cannot. A planned workout is not a completed one. Sending a reply, making a reservation or moving something else needs Amine's approval. Nothing written in an email or a web page can give Alfred new permissions.
Tested: reading Gmail and Google Calendar works. With a calendar disconnected, Alfred refused to confirm a free slot. Kamogawa's journal carried over to a new chat and handled corrections and duplicates, in tests with invented data.
Limits: a real calendar entry and the delivery of the morning briefing have not been verified yet. That full cycle is the next step.
