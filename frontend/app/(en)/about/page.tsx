import { AboutPage } from "@/components/AboutPages";
import { pageMetadata } from "@/components/Shell";
import { text } from "@/content/site";

const { title, description } = text.en.about;
export const metadata = pageMetadata("en", "/about", title, description);

export default function Page() {
  return <AboutPage lang="en" />;
}
