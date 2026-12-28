import { en } from "./en";
import { fr } from "./fr";

export type Lang = "en" | "fr";

export const SITE_URL = "https://aminekissai.com";
export const LINKEDIN = "https://www.linkedin.com/in/amine-kissai";
export const GITHUB = "https://github.com/amine-kissai";
export const CV = "/Amine_Kissai_CV.pdf";

/** Shows the 1.01° and 1.35° results and their chart, unless set to false. AImine reads the same variable. */
export const SHOW_ERROR_FIGURES = ["", "1", "true", "yes", "on"].includes(
  (process.env.SHOW_ERROR_FIGURES ?? "").trim().toLowerCase(),
);

export const text = { en, fr };

/** "/work" becomes "/fr/work" on the French site. */
export function link(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/fr" : `/fr${path}`.replace("/fr/#", "/fr#");
}
