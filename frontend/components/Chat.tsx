"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import type { Text } from "@/content/en";
import { type ChatProject, JobBox, MAX_JOB, MatchList, type MatchRow, ProjectCard, type Source } from "./ChatCards";
import { ContactForm } from "./ContactForm";
import { botCheck } from "./turnstile";

type Step = "reading" | "matching" | "checking" | "rewriting";
type Turn = {
  question: string;
  answer: string;
  sources: Source[];
  steps: Step[];
  projects: string[];
  cv?: boolean;
  rows?: MatchRow[];
  /** The box for a job description is shown when this is set. It holds the text pasted so far. */
  job?: string;
  /** The contact form is shown when this is set. It holds the first draft. */
  draft?: string;
  /** Proves to the server that AImine wrote this answer. Without it, the turn is not sent back. */
  signed?: { question: string; note: string; signature: string };
  problem?: "resting" | "busy" | "tooMany" | "bot" | "offline";
};
type Event =
  | { type: "session"; session: string }
  | { type: "step"; step: Step }
  | { type: "text"; text: string }
  | { type: "signed"; question: string; note: string; signature: string }
  | { type: "copy"; copy_id: string }
  | { type: "sources"; sources: Source[] }
  | { type: "project"; project: string }
  | { type: "cv" }
  | { type: "job_box" }
  | { type: "match"; rows: MatchRow[] }
  | { type: "form"; draft: string }
  | { type: "error"; code: "resting" | "busy" }
  | { type: "done" };

type Props = {
  lang: string;
  text: Text["chat"];
  form: Text["form"];
  ask: string;
  privacyUrl: string;
  projects: ChatProject[];
  cv: { url: string; label: string };
};

const MAX_QUESTION = 600;
const newTurn = (question: string): Turn => ({ question, answer: "", sources: [], steps: [], projects: [] });

async function* readEvents(response: Response): AsyncGenerator<Event> {
  const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) return;
    buffer += value;
    const parts = buffer.split("\n\n");
    buffer = parts.pop()!;
    for (const part of parts) if (part.startsWith("data: ")) yield JSON.parse(part.slice(6));
  }
}

export function Chat({ lang, text, form, ask: askLabel, privacyUrl, projects, cv }: Props) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLElement>(null);
  const session = useRef("");
  /** The email with this conversation that is waiting to be sent. The next answer replaces it. */
  const copy = useRef("");
  const check = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);

  // Wakes the Python server up while the visitor reads the page.
  useEffect(() => {
    fetch("/api/health").catch(() => {});
  }, []);

  useEffect(() => {
    // Shows the newest turn from its start, so long answers and the form read from the top.
    const last = log.current?.lastElementChild as HTMLElement | null;
    if (turns.length && last) log.current!.scrollTop = last.offsetTop - 16;
  }, [turns, open]);

  // Every link to #aimine opens the pop-up, on any page.
  useEffect(() => {
    if (location.hash === "#aimine") setOpen(true);
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest?.('a[href$="#aimine"]')) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("chat-open", open);
    if (!open) return;
    // On a touch screen, focusing the field would cover the chat with the keyboard.
    (matchMedia("(hover: hover)").matches ? field : panel).current?.focus();
  }, [open]);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  }

  /** Shows the box for a job description, without asking the server. */
  function openJobBox(job = "") {
    if (busy) return;
    setTurns((all) => [...all, { ...newTurn(text.cards.job), answer: text.cards.jobIntro, job }]);
  }

  async function ask(question: string, job = "") {
    if (busy || !question) return;
    setBusy(true);
    const history = turns
      .filter((t) => t.signed)
      .map((t) => ({ ...t.signed!, answer: t.answer }))
      .slice(-20);
    setTurns((all) => [...all, newTurn(question)]);
    const update = (change: (turn: Turn) => Partial<Turn>) =>
      setTurns((all) => all.map((t, i) => (i === all.length - 1 ? { ...t, ...change(t) } : t)));

    try {
      const post = async (turnstile: string) =>
        fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question,
            turns: history,
            job,
            copy_id: copy.current,
            lang,
            session: session.current,
            turnstile,
          }),
        });
      let response = await post(session.current ? "" : await botCheck(check.current, lang));
      if (response.status === 403 && session.current) {
        // The session expired, so check again once.
        session.current = "";
        response = await post(await botCheck(check.current, lang));
      }
      if (!response.ok || !response.body) {
        const problem = response.status === 429 ? "tooMany" : response.status === 403 ? "bot" : "resting";
        update(() => ({ problem, ...(problem !== "bot" && { draft: "" }) }));
        return;
      }
      let finished = false;
      for await (const event of readEvents(response)) {
        if (event.type === "session") session.current = event.session;
        else if (event.type === "step") update((t) => ({ steps: [...t.steps, event.step] }));
        else if (event.type === "text") update(() => ({ answer: event.text }));
        else if (event.type === "signed") {
          const { question, note, signature } = event;
          update(() => ({ signed: { question, note, signature } }));
        } else if (event.type === "copy") copy.current = event.copy_id;
        else if (event.type === "project") update((t) => ({ projects: [...t.projects, event.project] }));
        else if (event.type === "cv") update(() => ({ cv: true }));
        else if (event.type === "job_box") update(() => ({ job: "" }));
        else if (event.type === "match") update(() => ({ rows: event.rows }));
        else if (event.type === "sources") update(() => ({ sources: event.sources }));
        else if (event.type === "form") update(() => ({ draft: event.draft }));
        else if (event.type === "error") update(() => ({ problem: event.code, draft: "" }));
        else finished = true;
      }
      if (!finished) update(() => ({ problem: "offline" }));
    } catch (error) {
      update(() => ({ problem: (error as Error).message === "bot_check" ? "bot" : "offline" }));
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const question = field.current!.value.trim();
    field.current!.value = "";
    ask(question);
  }

  return (
    <>
      <button
        type="button"
        className="launcher"
        ref={launcher}
        hidden={open}
        aria-label={text.open}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
          <path
            d="M12 3.5c-5 0-9 3.3-9 7.5 0 2.3 1.2 4.3 3.1 5.7L5.5 20.5l4.3-2.2c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-7.5s-4-7.5-9-7.5Z"
            fill="currentColor"
          />
        </svg>
        {askLabel}
      </button>
      <aside
        id="aimine"
        className="chat"
        role="dialog"
        aria-label={text.label}
        ref={panel}
        tabIndex={-1}
        hidden={!open}
        onKeyDown={(event) => event.key === "Escape" && close()}
      >
        <div className="chat-head">
          <div>
            <h2>
              <span aria-hidden="true">
                <b>AI</b>mine
              </span>
              <span className="hidden">AImine</span>
            </h2>
            <p>{text.tagline}</p>
          </div>
          <button type="button" className="close" aria-label={text.close} onClick={close}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="chat-log" ref={log} role="log" aria-busy={busy} tabIndex={0} aria-label={text.label}>
          <p className="answer">{text.hello}</p>
          {turns.length === 0 && (
            <div className="suggestions">
              <button type="button" className="strong" onClick={() => openJobBox()}>
                {text.cards.job}
              </button>
              {text.questions.map((question) => (
                <button type="button" key={question} onClick={() => ask(question)}>
                  {question}
                </button>
              ))}
            </div>
          )}
          {turns.map((turn, i) => (
            <div className="turn" key={i}>
              <p className="question">
                <span className="hidden">{text.you}: </span>
                {turn.question}
              </p>
              {turn.answer && <p className="answer">{turn.answer.replaceAll("**", "")}</p>}
              {busy && i === turns.length - 1 && !turn.answer && !turn.problem && (
                <ol className="thinking">
                  {(turn.steps.length ? turn.steps : (["reading"] as Step[])).map((step, n, all) => (
                    <li key={n} className={n < all.length - 1 ? "past" : undefined}>
                      {text.steps[step]}
                    </li>
                  ))}
                </ol>
              )}
              {turn.sources.length > 0 && (
                <p className="sources">
                  {text.source}:{" "}
                  {turn.sources.map((source, n) => (
                    <span key={source.url}>
                      {n > 0 && ", "}
                      <a href={source.url}>{source.title}</a>
                    </span>
                  ))}
                </p>
              )}
              {projects
                .filter((project) => turn.projects.includes(project.slug))
                .map((project) => (
                  <ProjectCard key={project.slug} project={project} text={text.cards} />
                ))}
              {turn.cv && (
                <a className="button" href={cv.url} download>
                  {cv.label}
                </a>
              )}
              {turn.rows && <MatchList rows={turn.rows} text={text.cards} />}
              {turn.job !== undefined && i === turns.length - 1 && (
                <JobBox
                  text={text.cards}
                  draft={turn.job}
                  busy={busy}
                  onSend={(job) => ask(text.cards.jobQuestion, job)}
                />
              )}
              {turn.problem && <p className="problem">{text[turn.problem]}</p>}
              {turn.draft !== undefined && <ContactForm lang={lang} text={form} draft={turn.draft} />}
            </div>
          ))}
        </div>

        <div className="chat-ask">
          <div ref={check} />
          <form onSubmit={submit}>
            <input
              ref={field}
              name="question"
              aria-label={text.input}
              placeholder={text.placeholder}
              autoComplete="off"
              maxLength={MAX_QUESTION}
              onPaste={(event) => {
                // The field would cut a long text short, so it goes to the job description box.
                const pasted = event.clipboardData.getData("text");
                if (pasted.length <= MAX_QUESTION || busy) return;
                event.preventDefault();
                openJobBox(pasted.slice(0, MAX_JOB));
              }}
              required
            />
            <button type="submit" disabled={busy} aria-label={text.send}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
                <path
                  d="M12 19V5M6 11l6-6 6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
          <p className="notice">
            {text.notice} <a href={privacyUrl}>{text.noticeLink}</a>
          </p>
        </div>
      </aside>
    </>
  );
}
