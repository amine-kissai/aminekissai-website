import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "@/app/globals.css";
import { articles, pictures } from "@/content/articles";
import { CV, type Lang, link, SITE_URL, text } from "@/content/site";
import { Chat } from "./Chat";
import { ScrollWatch } from "./Motion";

export const viewport: Viewport = { themeColor: "#0a0908", colorScheme: "dark" };

export function siteMetadata(lang: Lang): Metadata {
  const { title, description } = text[lang].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: "%s | Amine Kissai" },
    description,
    openGraph: { siteName: "Amine Kissai", type: "website", images: ["/images/share.jpg"] },
    twitter: { card: "summary_large_image" },
  };
}

/** Title, description and language links for one page. `path` is the English path. */
export function pageMetadata(lang: Lang, path: string, title?: string, description?: string): Metadata {
  const fr = path === "/" ? "/fr" : `/fr${path}`;
  return {
    ...(title && { title }),
    ...(description && { description }),
    alternates: {
      canonical: lang === "en" ? path : fr,
      languages: { en: path, fr, "x-default": path },
    },
  };
}

/** The project cards AImine can show in the chat. */
function chatProjects(lang: Lang) {
  const { wheel } = text[lang].sensors;
  return text[lang].home.projects.map(({ slug, name, tools }) => {
    const { src, width, height } = pictures[slug];
    const reply =
      slug === "virtual-sensors" ? { label: wheel.link, url: wheel.url } : articles[lang][slug]?.reply;
    return { slug, name, tools, url: link(lang, `/work/${slug}`), picture: { src, width, height }, reply };
  });
}

type Props = { lang: Lang; chat?: boolean; children: ReactNode };

export function Shell({ lang, chat = false, children }: Props) {
  return (
    <html lang={lang}>
      <body>
        <a className="skip" href="#main">
          {text[lang].nav.skip}
        </a>
        <div className="page">{children}</div>
        <ScrollWatch />
        {chat && (
          <Chat
            lang={lang}
            text={text[lang].chat}
            form={text[lang].form}
            ask={text[lang].nav.ask}
            privacyUrl={link(lang, "/privacy")}
            projects={chatProjects(lang)}
            cv={{ url: CV, label: text[lang].home.cv }}
          />
        )}
      </body>
    </html>
  );
}
