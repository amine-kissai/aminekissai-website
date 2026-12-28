import { WorkPage } from "@/components/AboutPages";
import { pageMetadata } from "@/components/Shell";
import { text } from "@/content/site";

const { title, description } = text.en.work;
export const metadata = pageMetadata("en", "/work", title, description);

export default function Page() {
  return <WorkPage lang="en" />;
}
