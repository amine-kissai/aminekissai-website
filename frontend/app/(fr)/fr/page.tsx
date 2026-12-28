import { HomePage } from "@/components/HomePage";
import { pageMetadata } from "@/components/Shell";

export const metadata = pageMetadata("fr", "/");

export default function Page() {
  return <HomePage lang="fr" />;
}
