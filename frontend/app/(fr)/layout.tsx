import type { ReactNode } from "react";
import { Shell, siteMetadata } from "@/components/Shell";

export { viewport } from "@/components/Shell";
export const metadata = siteMetadata("fr");

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="fr" chat>{children}</Shell>;
}
