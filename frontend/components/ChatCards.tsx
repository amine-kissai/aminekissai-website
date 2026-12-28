"use client";

import Image from "next/image";
import { type FormEvent, useId } from "react";
import type { Text } from "@/content/en";

export type Source = { title: string; url: string };
export type MatchRow = {
  requirement: string;
  status: "shown" | "partly" | "not_shown";
  quote: string;
  source?: Source;
};
/** What AImine needs to show a project. The server only sends the project's short name. */
export type ChatProject = {
  slug: string;
  name: string;
  tools: string;
  url: string;
  picture: { src: string; width: number; height: number };
  reply?: { label: string; url: string };
};
type Cards = Text["chat"]["cards"];

export const MAX_JOB = 8000;

export function ProjectCard({ project, text }: { project: ChatProject; text: Cards }) {
  return (
    <article className="chat-card">
      <Image {...project.picture} alt="" />
      <div>
        <h3>{project.name}</h3>
        <p>{project.tools}</p>
        <p className="links">
          <a href={project.url}>{text.article}</a>
          {project.reply && <a href={project.reply.url}>{project.reply.label}</a>}
        </p>
      </div>
    </article>
  );
}

export function JobBox({ text, draft, busy, onSend }: {
  text: Cards;
  draft: string;
  busy: boolean;
  onSend: (job: string) => void;
}) {
  const id = useId();
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const job = String(new FormData(event.currentTarget).get("job")).trim();
    if (job && !busy) onSend(job.slice(0, MAX_JOB));
  }
  return (
    <form className="contact" onSubmit={send}>
      <label htmlFor={id}>{text.jobLabel}</label>
      <textarea id={id} name="job" rows={6} required maxLength={MAX_JOB} defaultValue={draft} autoFocus />
      <p className="hint">{text.jobHint}</p>
      <button className="button" type="submit" disabled={busy}>
        {text.jobSend}
      </button>
    </form>
  );
}

export function MatchList({ rows, text }: { rows: MatchRow[]; text: Cards }) {
  return (
    <ul className="match">
      {rows.map((row, i) => (
        <li key={i} className={row.status}>
          <p className="verdict">{text.status[row.status]}</p>
          <p>{row.requirement}</p>
          {row.quote && (
            <blockquote lang="en">
              {row.quote}
              {row.source && (
                <cite>
                  <a href={row.source.url}>{row.source.title}</a>
                </cite>
              )}
            </blockquote>
          )}
        </li>
      ))}
    </ul>
  );
}
