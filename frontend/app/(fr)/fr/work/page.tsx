import { WorkPage } from "@/components/AboutPages";
import { pageMetadata } from "@/components/Shell";
import { text } from "@/content/site";

const { title, description } = text.fr.work;
export const metadata = pageMetadata("fr", "/work", title, description);

export default function Page() {
  return <WorkPage lang="fr" />;
}
