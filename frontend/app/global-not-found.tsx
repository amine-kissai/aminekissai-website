import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { text } from "@/content/site";

export const metadata: Metadata = { title: text.en.notFound.title };

export default function NotFound() {
  const { en, fr } = text;
  return (
    <Shell lang="en">
      <main id="main" className="narrow">
        <h1>{en.notFound.title}</h1>
        <p>
          <a href="/">{en.notFound.link}</a>
        </p>
        <h2 lang="fr">{fr.notFound.title}</h2>
        <p lang="fr">
          <a href="/fr">{fr.notFound.link}</a>
        </p>
      </main>
    </Shell>
  );
}
