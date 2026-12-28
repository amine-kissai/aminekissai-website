import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const work = Object.keys(articles.en).map((slug) => `/work/${slug}`);
  return ["", "/work", "/about", "/work/virtual-sensors", ...work, "/contact", "/privacy"].flatMap((path) => {
    const languages = { en: SITE_URL + path, fr: `${SITE_URL}/fr${path}` };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
