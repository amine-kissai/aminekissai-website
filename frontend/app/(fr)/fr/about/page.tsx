import { AboutPage } from "@/components/AboutPages";
import { pageMetadata } from "@/components/Shell";
import { text } from "@/content/site";

const { title, description } = text.fr.about;
export const metadata = pageMetadata("fr", "/about", title, description);

export default function Page() {
  return <AboutPage lang="fr" />;
}
