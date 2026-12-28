import { pageMetadata } from "@/components/Shell";
import { PrivacyPage } from "@/components/SmallPages";
import { text } from "@/content/site";

export const metadata = pageMetadata("fr", "/privacy", text.fr.privacy.title);

export default function Page() {
  return <PrivacyPage lang="fr" />;
}
