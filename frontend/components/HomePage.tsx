import Image from "next/image";
import Link from "next/link";
import { CV, GITHUB, type Lang, LINKEDIN, link, SITE_URL, text } from "@/content/site";
import { Footer, Header } from "./Header";
import { HeroBackdrop } from "./Motion";
import { ProjectCards } from "./ProjectCards";

/** The projects on the homepage. The first one gets the wide card. */
const featured = ["virtual-sensors", "system-validation-assistant", "this-website"];
const more = ["sumo-agent-studio", "multi-agent-v-cycle", "traffic-simulation-copilot"];
const personal = ["hermes-agents", "overtime", "vehicle-counting"];

export function HomePage({ lang }: { lang: Lang }) {
  const { home, nav, meta } = text[lang];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Amine Kissai",
    url: SITE_URL,
    jobTitle: "Senior AI engineer",
    description: meta.description,
    worksFor: { "@type": "Organization", name: "Autonomous Reply France" },
    sameAs: [LINKEDIN, GITHUB],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Header lang={lang} path="/" />
      <main id="main">
        <section className="hero">
          <HeroBackdrop pause={home.pause} play={home.play} />
          <div className="hero-text">
            <h1>{home.title}</h1>
            <p className="intro">{home.intro}</p>
            <div className="actions">
              <a className="button" href="#aimine">
                {nav.ask}
              </a>
              <a className="button outline" href={CV} download>
                {home.cv}
              </a>
            </div>
          </div>
          <div className="portrait">
            <svg className="glow" aria-hidden="true" viewBox="0 0 480 620" preserveAspectRatio="xMidYMax meet">
              <defs>
                <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#e9c46a" />
                  <stop offset="1" stopColor="#8a6420" />
                </linearGradient>
              </defs>
              <path d="M240 10L470 330L294 620H186L10 330Z" fill="url(#gold)" />
              <path d="M240 48L443 330L268 620H212L37 330Z" fill="none" stroke="#0a0908" strokeOpacity="0.35" strokeWidth="1.5" />
            </svg>
            <div className="portrait-frame">
              <Image className="me" src="/images/amine.webp" width={583} height={1300} alt={home.portrait} preload />
            </div>
          </div>
        </section>

        <section className="work" aria-labelledby="work">
          <div className="heading-row">
            <h2 id="work">{nav.work}</h2>
            <Link href={link(lang, "/work")}>{home.allProjects}</Link>
          </div>
          <ProjectCards lang={lang} slugs={featured} />
          <ProjectCards lang={lang} slugs={more} small />
        </section>

        <section className="robot" id="robot">
          <Image src="/images/robot.webp" width={1260} height={660} alt={home.robot.alt} />
          <div>
            <span className="status">{home.robot.status}</span>
            <h2>{home.robot.title}</h2>
            <p>{home.robot.text}</p>
            <Link className="more" href={link(lang, "/work/robot-walking")}>
              {home.robot.link}
            </Link>
            <p className="credit">{home.robot.credit}</p>
          </div>
        </section>

        <section className="personal" id="personal">
          <h2>{home.personal.title}</h2>
          <p className="intro">{home.personal.intro}</p>
          <ProjectCards lang={lang} slugs={personal} />
          <p>{home.personal.remotion}</p>
        </section>

        <section className="start">
          <Image src="/images/travel.svg" width={1400} height={788} alt="" />
          <div>
            <h2>{home.start.title}</h2>
            <p>{home.start.text}</p>
            <Link className="more" href={link(lang, "/about")}>
              {home.start.link}
            </Link>
          </div>
        </section>

        <section className="linkedin" id="linkedin">
          <div className="heading-row">
            <h2>{home.linkedin.title}</h2>
            <a href={LINKEDIN}>{home.linkedin.all}</a>
          </div>
          <ul className="posts">
            {home.linkedin.posts.map((post) => (
              <li key={post.url}>
                <Image src={post.photo} width={480} height={360} alt={post.alt} />
                <span className="date">{post.date}</span>
                <h3>
                  <a href={post.url}>{post.title}</a>
                </h3>
              </li>
            ))}
          </ul>
          <p className="certified">{home.linkedin.certified}</p>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
