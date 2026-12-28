import { SensorsPage } from "@/components/SensorsPage";
import { pageMetadata } from "@/components/Shell";
import { text } from "@/content/site";

const { title, description } = text.en.sensors;
export const metadata = pageMetadata("en", "/work/virtual-sensors", title, description);

export default function Page() {
  return <SensorsPage lang="en" />;
}
