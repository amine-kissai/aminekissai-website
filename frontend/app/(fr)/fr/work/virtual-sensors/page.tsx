import { SensorsPage } from "@/components/SensorsPage";
import { pageMetadata } from "@/components/Shell";
import { text } from "@/content/site";

const { title, description } = text.fr.sensors;
export const metadata = pageMetadata("fr", "/work/virtual-sensors", title, description);

export default function Page() {
  return <SensorsPage lang="fr" />;
}
