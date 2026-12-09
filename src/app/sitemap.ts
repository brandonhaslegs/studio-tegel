import type { MetadataRoute } from "next";
import { pagePath, siteUrl } from "@/lib/i18n";
import { projects } from "@/lib/site";

export const dynamic = "force-static";

// Every page in German and English, each listing the other as its alternate.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", "/studio", "/services", "/contact", ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.flatMap((path) => {
    const languages = { de: `${siteUrl}${pagePath("de", path)}`, en: `${siteUrl}${pagePath("en", path)}` };
    const priority = path === "/" ? 1 : path.startsWith("/projects/") ? 0.6 : 0.8;
    return (["de", "en"] as const).map((locale) => ({ url: languages[locale], lastModified: new Date(), changeFrequency: "monthly" as const, priority, alternates: { languages } }));
  });
}
