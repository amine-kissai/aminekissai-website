import Image from "next/image";
import Link from "next/link";
import { pictures } from "@/content/articles";
import { type Lang, link, text } from "@/content/site";
import { Footer, Header } from "./Header";

/** Every project, grouped by where it was made. */
export function WorkPage({ lang }: { lang: Lang }) {
  const { work, home } = text[lang];
  return (
    <>
      <Header lang={lang} path="/work" />
      <main id="main" className="index">
        <h1>{work.title}</h1>
        <p className="intro">{work.intro}</p>
        {work.groups.map((group) => (
          <section key={group.title}>
            <h2>
              {group.title} {group.when && <span>{group.when}</span>}
            </h2>
            <ul>
              {group.slugs.map((slug) => {
                const project = home.projects.find((p) => p.slug === slug)!;
                const { src, width, height } = pictures[slug];
                return (
                  <li key={slug}>
                    <Image src={src} width={width} height={height} alt="" />
                    <div>
                      <h3>
                        <Link href={link(lang, `/work/${slug}`)}>{project.name}</Link>
                      </h3>
                      <p>{project.text}</p>
                      <p className="tools">{project.tools}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function AboutPage({ lang }: { lang: Lang }) {
  const { about } = text[lang];
  return (
    <>
      <Header lang={lang} path="/about" />
      <main id="main" className="about">
        <div className="about-top">
          <div>
            <h1>{about.title}</h1>
            <p className="intro">{about.intro}</p>
          </div>
          <Image src="/images/about.webp" width={380} height={440} alt={about.photo} preload />
        </div>
        <ol className="path">
          {about.path.map((step) => (
            <li key={step.title}>
              <span className="when">{step.when}</span>
              <div>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
                {step.slug && (
                  <Link className="more" href={link(lang, `/work/${step.slug}`)}>
                    {about.read}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
        <h2>{about.talks.title}</h2>
        <ol className="path talks">
          {about.talks.items.map(([when, title, url]) => (
            <li key={url}>
              <span className="when">{when}</span>
              <div>
                <p>{title}</p>
                <a className="more" href={url} aria-label={`${about.talks.link}, ${when}`}>
                  {about.talks.link}
                </a>
              </div>
            </li>
          ))}
        </ol>
        <h2>{about.hobbies.title}</h2>
        <dl className="hobbies">
          {about.hobbies.items.map(([name, body]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
        <h2>{about.more.title}</h2>
        {about.more.items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </main>
      <Footer lang={lang} />
    </>
  );
}
