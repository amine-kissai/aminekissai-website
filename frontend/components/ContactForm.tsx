"use client";

import { type FormEvent, useId, useRef, useState } from "react";
import type { Text } from "@/content/en";
import { botCheck } from "./turnstile";

type Props = { lang: string; text: Text["form"]; draft?: string };
type Status = "idle" | "sending" | "sent" | "error" | "tooMany" | "bot";

export function ContactForm({ lang, text, draft = "" }: Props) {
  const id = useId();
  const check = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const turnstile = await botCheck(check.current, lang);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), message: data.get("message"), turnstile }),
      });
      if (response.ok) setStatus("sent");
      else setStatus(response.status === 429 ? "tooMany" : response.status === 403 ? "bot" : "error");
    } catch (error) {
      setStatus((error as Error).message === "bot_check" ? "bot" : "error");
    }
  }

  if (status === "sent") return <p role="status">{text.sent}</p>;
  const problem = status === "error" || status === "tooMany" || status === "bot" ? text[status] : "";

  return (
    <form className="contact" onSubmit={send}>
      <p>{text.intro}</p>
      <label htmlFor={`${id}e`}>{text.email}</label>
      <input
        id={`${id}e`}
        name="email"
        type="email"
        autoComplete="email"
        required
        maxLength={200}
        pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
        placeholder={text.emailPlaceholder}
      />
      <label htmlFor={`${id}m`}>{text.message}</label>
      <textarea
        id={`${id}m`}
        name="message"
        rows={4}
        required
        maxLength={5000}
        defaultValue={draft}
        placeholder={text.messagePlaceholder}
      />
      <div ref={check} />
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? text.sending : text.send}
      </button>
      <p role="alert" className="problem">
        {problem}
      </p>
    </form>
  );
}
