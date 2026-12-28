import { pageMetadata } from "@/components/Shell";
import { ContactPage } from "@/components/SmallPages";
import { text } from "@/content/site";

export const metadata = pageMetadata("fr", "/contact", text.fr.form.page);

export default function Page() {
  return <ContactPage lang="fr" />;
}
