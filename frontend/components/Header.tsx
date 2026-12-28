import Link from "next/link";
import { GITHUB, type Lang, LINKEDIN, link, text } from "@/content/site";

export function Header({ lang, path }: { lang: Lang; path: string }) {
  const { nav } = text[lang];
  const other = lang === "en" ? "fr" : "en";
  return (
    <header className="header">
      <Link className="name" href={link(lang, "/")}>
        Amine Kissai
      </Link>
      <nav aria-label={nav.label}>
        <Link href={link(lang, "/work")}>{nav.work}</Link>
        <Link href={link(lang, "/about")}>{nav.about}</Link>
        <a className="wide" href="#aimine">{nav.ask}</a>
        <a className="wide" href={LINKEDIN}>LinkedIn</a>
        <a className="wide" href={GITHUB}>GitHub</a>
        <Link className="roomy" href={link(lang, "/contact")}>
          {nav.contact}
        </Link>
        {/* A full page load, because each language has its own <html lang>. */}
        <a href={link(other, path)} hrefLang={other} lang={other} aria-label={nav.otherLabel}>
          {nav.other}
        </a>
      </nav>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const { nav } = text[lang];
  return (
    <footer className="footer">
      <span>Amine Kissai</span>
      <nav aria-label={nav.contact}>
        <a href={LINKEDIN}>LinkedIn</a>
        <a href={GITHUB}>GitHub</a>
        <Link href={link(lang, "/contact")}>{nav.contact}</Link>
        <Link href={link(lang, "/privacy")}>{nav.privacy}</Link>
      </nav>
    </footer>
  );
}
