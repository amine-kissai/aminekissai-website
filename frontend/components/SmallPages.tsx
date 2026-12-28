import { type Lang, LINKEDIN, text } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { Footer, Header } from "./Header";

export function ContactPage({ lang }: { lang: Lang }) {
  const { form } = text[lang];
  return (
    <>
      <Header lang={lang} path="/contact" />
      <main id="main" className="narrow">
        <h1>{form.page}</h1>
        <ContactForm lang={lang} text={form} />
        <p>
          {form.fallback} <a href={LINKEDIN}>LinkedIn</a>.
        </p>
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function PrivacyPage({ lang }: { lang: Lang }) {
  const { privacy } = text[lang];
  return (
    <>
      <Header lang={lang} path="/privacy" />
      <main id="main" className="narrow">
        <h1>{privacy.title}</h1>
        {privacy.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </main>
      <Footer lang={lang} />
    </>
  );
}
