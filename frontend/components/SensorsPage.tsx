import Image from "next/image";
import { type Lang, SHOW_ERROR_FIGURES, text } from "@/content/site";
import { Footer, Header } from "./Header";
import { OtherProjects } from "./ProjectPage";

export function SensorsPage({ lang }: { lang: Lang }) {
  const t = text[lang].sensors;
  const colon = lang === "fr" ? "\u00a0:" : ":";
  return (
    <>
      <Header lang={lang} path="/work/virtual-sensors" />
      <main id="main" className="article">
        <section className="article-top">
          <div>
            <p className="context">Autonomous Reply</p>
            <h1>{t.title}</h1>
            <p className="intro">{t.intro}</p>
            <p className="tools">{t.tools}</p>
            <a className="button outline" href={t.wheel.url}>
              {t.wheel.link}
            </a>
          </div>
          <figure>
            <Image src="/images/carla-drive.webp" width={1200} height={694} alt={t.photo} preload />
            <figcaption>{t.caption}</figcaption>
          </figure>
        </section>

        <section>
          <h2>{t.missing.title}</h2>
          {t.missing.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section>
          <h2>{t.pipeline.title}</h2>
          <div className="steps">
            {t.pipeline.steps.map(([title, body]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>{t.models.title}</h2>
          <p>{t.models.text}</p>
          <table>
            <thead>
              <tr>
                {t.models.head.map((h) => (
                  <th scope="col" key={h}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.models.rows.map(([name, good, bad]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td data-label={t.models.head[1] + colon}>{good}</td>
                  <td data-label={t.models.head[2] + colon}>{bad}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {t.lessons.map((lesson) => (
          <section key={lesson.title}>
            <h2>{lesson.title}</h2>
            {lesson.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}

        <section>
          <h2>{t.test.title}</h2>
          <p>{t.test.text}</p>
          {SHOW_ERROR_FIGURES ? (
            <>
              <Image className="chart" src="/images/carla-chart.webp" width={1500} height={501} alt={t.test.chart} />
              <div className="figures">
                {t.test.figures.map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
                <p>{t.test.withFigures}</p>
              </div>
            </>
          ) : (
            <p>{t.test.withoutFigures}</p>
          )}
          <p className="aside">{t.timing}</p>
        </section>

        <section>
          <h2>{t.wheel.title}</h2>
          <p>{t.wheel.text}</p>
          <a className="more" href={t.wheel.url}>
            {t.wheel.link}
          </a>
        </section>

        <section>
          <h2>{t.fit.title}</h2>
          <p>{t.fit.text}</p>
          <ul>
            {t.fit.limits.map(([name, body]) => (
              <li key={name}>
                <strong>{name}</strong> {body}
              </li>
            ))}
          </ul>
          <p>{t.fit.shrink}</p>
          <ul>
            {t.fit.items.map(([name, body]) => (
              <li key={name}>
                <strong>{name}</strong> {body}
              </li>
            ))}
          </ul>
          <p>{t.fit.end}</p>
        </section>

        <section>
          <h2>{t.part.title}</h2>
          <p>{t.part.text}</p>
          <Image className="still" src="/images/tech-show-stage.webp" width={552} height={311} alt={t.stage} />
          <a className="more" href={t.part.url}>
            {t.part.link}
          </a>
        </section>

        <OtherProjects lang={lang} slug="virtual-sensors" />
      </main>
      <Footer lang={lang} />
    </>
  );
}
