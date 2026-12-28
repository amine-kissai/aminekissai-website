import { pageMetadata } from "@/components/Shell";
import { PrivacyPage } from "@/components/SmallPages";
import { text } from "@/content/site";

export const metadata = pageMetadata("en", "/privacy", text.en.privacy.title);

export default function Page() {
  return <PrivacyPage lang="en" />;
}
