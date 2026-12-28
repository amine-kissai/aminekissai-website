"use client";

/** Cloudflare Turnstile, the bot check. It loads only when a visitor uses the chat or the form. */

type Turnstile = {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
};

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading: Promise<Turnstile> | undefined;

function load(): Promise<Turnstile> {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.onload = () => resolve((window as unknown as { turnstile: Turnstile }).turnstile);
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(new Error("bot_check"));
    };
    document.head.append(script);
  });
  return loading;
}

/** Returns a fresh one-use token. Cloudflare shows a box in `holder` only if it needs a click. */
export async function botCheck(holder: HTMLElement | null, language: string): Promise<string> {
  if (!SITE_KEY || !holder) return "";
  const turnstile = await load();
  const box = holder.appendChild(document.createElement("div"));
  let id: string | undefined;
  try {
    return await new Promise<string>((resolve, reject) => {
      const fail = () => reject(new Error("bot_check"));
      const timer = setTimeout(fail, 60_000);
      id = turnstile.render(box, {
        sitekey: SITE_KEY,
        language,
        theme: "dark",
        size: "flexible",
        appearance: "interaction-only",
        callback: (token: string) => {
          clearTimeout(timer);
          resolve(token);
        },
        "error-callback": fail,
        "unsupported-callback": fail,
      });
    });
  } finally {
    if (id) turnstile.remove(id);
    box.remove();
  }
}
