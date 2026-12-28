import Image from "next/image";
import Link from "next/link";
import { pictures } from "@/content/articles";
import { type Lang, link, text } from "@/content/site";

type Props = { lang: Lang; slugs: string[]; small?: boolean };

/** Picture cards for the given projects. Small cards show only the name. */
export function ProjectCards({ lang, slugs, small }: Props) {
  const { projects, more } = text[lang].home;
  return (
    <div className={small ? "projects small" : "projects"}>
      {slugs.map((slug) => {
        const project = projects.find((p) => p.slug === slug)!;
        const { src, width, height } = pictures[slug];
        return (
          <article className="project" key={slug}>
            <div className="picture">
              <Image src={src} width={width} height={height} alt="" />
            </div>
            <div>
              <h3>
                <Link href={link(lang, `/work/${slug}`)}>{project.name}</Link>
              </h3>
              {!small && (
                <>
                  <p>{project.text}</p>
                  <p className="tools">{project.tools}</p>
                  <p className="read" aria-hidden="true">
                    {more}
                  </p>
                </>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
