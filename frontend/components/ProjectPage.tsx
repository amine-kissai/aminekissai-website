import type { Metadata } from "next";
import Image from "next/image";
import { type Article, articles, labels, pictures } from "@/content/articles";
import { type Lang, text } from "@/content/site";
import { Footer, Header } from "./Header";
import { ProjectCards } from "./ProjectCards";
import { pageMetadata } from "./Shell";

type Props = { params: Promise<{ slug: string }> };

/** What each language's app/…/work/[slug]/page.tsx exports. */
export function projectRoute(lang: Lang) {
  return {
    generateStaticParams: () => Object.keys(articles[lang]).map((slug) => ({ slug })),
    async generateMetadata({ params }: Props): Promise<Metadata> {
      const { slug } = await params;
      const { title, description } = articles[lang][slug];
      return pageMetadata(lang, `/work/${slug}`, title, description);
    },
    async Page({ params }: Props) {
      return <ProjectPage lang={lang} slug={(await params).slug} />;
    },
  };
}

function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const article: Article = articles[lang][slug];
  const colon = lang === "fr" ? "\u00a0:" : ":";
  const { generated, ...picture } = pictures[slug];
  return (
    <>
      <Header lang={lang} path={`/work/${slug}`} />
      <main id="main" className="article">
        <section className="article-top">
          <div>
            <p className="context">{article.context}</p>
            <h1>{article.title}</h1>
            <p className="intro">{article.intro}</p>
            <p className="tools">{article.tools}</p>
            {article.reply && (
              <a className="button outline" href={article.reply.url}>
                {article.reply.label}
              </a>
            )}
            {article.post && (
              <p>
                <a href={article.post.url}>{article.post.label}</a>
              </p>
            )}
          </div>
          <figure>
            {article.video ? (
              <video src={article.video} poster={picture.src} controls preload="none" playsInline aria-label={article.alt} />
            ) : (
              <Image {...picture} alt={article.alt} preload />
            )}
            {(article.caption || generated) && (
              <figcaption>{article.caption ?? labels[lang].generated}</figcaption>
            )}
          </figure>
        </section>

        {article.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.text?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {section.image && <Image className="still" {...section.image} />}
            {section.steps && (
              <div className="steps">
                {section.steps.map(([title, body]) => (
                  <div key={title}>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                ))}
              </div>
            )}
            {section.table && (
              <table className="numbers">
                <thead>
                  <tr>
                    {section.table.head.map((h) => (
                      <th scope="col" key={h}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map(([name, ...values]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      {values.map((value, i) => (
                        <td key={section.table!.head[i + 1]} data-label={section.table!.head[i + 1] + colon}>
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {section.after?.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}

        <OtherProjects lang={lang} slug={slug} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

/** The three projects that come after this one, starting again from the top at the end. */
function nextProjects(lang: Lang, slug: string) {
  const slugs = text[lang].home.projects.map((project) => project.slug);
  const at = slugs.indexOf(slug);
  return [...slugs, ...slugs].slice(at + 1, at + 4);
}

export function OtherProjects({ lang, slug }: { lang: Lang; slug: string }) {
  return (
    <section className="others">
      <h2>{labels[lang].others}</h2>
      <ProjectCards lang={lang} slugs={nextProjects(lang, slug)} small />
    </section>
  );
}
