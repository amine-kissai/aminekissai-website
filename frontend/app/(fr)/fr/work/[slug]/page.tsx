import { projectRoute } from "@/components/ProjectPage";

const route = projectRoute("fr");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
