# aminekissai.com

Amine Kissai's website, with AImine, a digital twin that answers from approved documents.

| Folder | What it holds |
| --- | --- |
| `frontend/` | The website: Next.js, TypeScript, English at `/` and French at `/fr` |
| `backend/` | AImine: Python, LangGraph and FastAPI, plus the contact form |
| `backend/knowledge/` | The only documents AImine answers from. Put nothing private here |
| `vercel.json` | Runs both parts in one Vercel project |
| `.env.example` | Every setting, with explanations |

## Change things

- **Page text:** `frontend/content/en.ts` and `fr.ts`.
- **Project articles:** `frontend/content/articles/en.ts` and `fr.ts`. Their pictures are listed in `index.ts` there. The virtual sensors article is in `content/en.ts` and `fr.ts`.
- **Add a project:** add it to `projects` and to a group in `work` in `content/en.ts` and `fr.ts`, then add its article and picture. The homepage selection is at the top of `components/HomePage.tsx`.
- **Career and education:** `about` in `content/en.ts` and `fr.ts`.
- **Colours, losange size, slide-in speed:** the first lines of `frontend/app/globals.css`.
- **What AImine knows:** the files in `backend/knowledge/`. **How it behaves:** `backend/aimine/prompt.py`. **Its way of talking:** `backend/aimine/voice.md`. **The sentences it says without the model:** `backend/aimine/replies.py`.
- **AI model:** the `AI_MODEL` setting.
- **Error figures (1.01° and 1.35°) and their chart:** shown by default, since they come from simulated CARLA data. Set `SHOW_ERROR_FIGURES=false` and redeploy to hide them on the page and in AImine's answers.
- **CV:** replace `frontend/public/Amine_Kissai_CV.pdf`. Check a new PDF's hidden properties (title, subject, keywords) first. The site's copy has no email address, on purpose.

## How AImine works

Each question goes through a LangGraph graph (`backend/aimine/agent.py`):

1. **Input check.** Limits, hidden characters removed, and only earlier answers that AImine signed itself are kept.
2. **Answer.** The model answers from the documents and can use four tools: show a project, offer the CV, compare a job description, open the contact form. At most three rounds of tools.
3. **Answer check.** Code looks for contact details, pronouns, unknown links and numbers, and leaked instructions (`guardrails.py`). Then a second model call compares the answer with the documents.
4. **Delivery.** A rejected answer is rewritten once. If it fails again, the visitor gets a fixed sentence and the contact form.

**Conversation emails.** AImine speaks as Amine, and Amine gets one email with the whole conversation, about 10 minutes after the visitor's last message (`conversations.py`). The site stores nothing: each answer schedules a new email at Resend and cancels the one before it. The chat and the privacy page tell visitors about it, so change those texts too if you set `EMAIL_CONVERSATIONS=false`.

A pasted job description goes to a step without tools. Each result must quote a passage, code checks that the passage exists, and a second call can lower a result but never raise it.

To add a project card, add its short name to `Project` in `agent.py`. It must match a project in `content/en.ts`.

## Run it on a computer

Needs Node.js 22 or later and [uv](https://docs.astral.sh/uv/). In this folder, run:

```
node preview.mjs
```

Then open http://localhost:3000. It also prints an address for a phone on the same Wi-Fi. If the phone can't open it, allow Node.js through the computer's firewall on private networks.

Without a key, AImine gives a few prepared answers and the contact form doesn't send. For real answers, AImine needs a [Vercel AI Gateway key](https://vercel.com/docs/ai-gateway/authentication-and-byok/api-keys), which also works outside Vercel. Keep it out of this folder if the folder syncs to a cloud drive. On Windows, run this in PowerShell and paste the key when asked:

```powershell
[Environment]::SetEnvironmentVariable("AI_GATEWAY_API_KEY", (Read-Host "Paste the key").Trim(), "User")
```

Then open a new PowerShell window and start the preview again. To remove the key, run the same command with `$null` in place of the `(Read-Host ...)` part. In a folder that doesn't sync, a `.env` file copied from `.env.example` works too.

## Test

```
cd backend
uv run pytest
uv run python -m evals.run --checker
uv run python -m evals.run
```

- The first command is free and needs no key.
- The second gives the fact check 34 answers known to be right or wrong, and counts what it catches.
- The third asks the real model 99 questions, including attacks and job descriptions. It reports the wait and an estimated cost, and saves the answers in `backend/evals/results.md`. Read them yourself, because a script can't tell whether a fact was made up. Add `--only attack` or `--only job` for a part of them.

The last two read the key from the environment variable. If the key is in `.env`, add `--env-file ../.env` after `uv run`.

## Launch on Vercel

The full guide has the links for each account. These are the values this code needs.

1. Push this folder to a GitHub repository, with Amine as the commit author.
2. In Vercel, import the repository. Leave the root directory as it is. `vercel.json` sets up both parts.
3. Add the settings below, then redeploy, since new values only apply to new deployments.
4. Run the 99 questions, then connect the domain.

| Setting | Needed for | Secret |
| --- | --- | --- |
| `AI_GATEWAY_API_KEY` | AImine | Yes |
| `RESEND_API_KEY`, with Full access | Contact form and conversation emails | Yes |
| `CONTACT_TO_EMAIL` | Contact form and conversation emails: the inbox that receives them | No, but keep it off the site |
| `CONTACT_FROM_EMAIL` | Only before the domain is verified at Resend: `onboarding@resend.dev` | No |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` | Bot check. Set both together | The second one |

5. In the project's Firewall, add the free plan's one rate limit rule for paths that start with `/api/`, for example 30 requests a minute per IP address. The limits in the code restart with each server, so this rule and the AI key's daily budget are the real safety net.

`/api/health` shows whether the chat, the contact form and the bot check are set up.

If AImine always says it is resting, open the project's logs. "No providers that disallow prompt training" means no allowed host is available on the free credit. Which hosts are is still untested.
