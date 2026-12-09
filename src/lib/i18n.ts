import type { Metadata } from "next";

export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];
export type Localized<T = string> = Record<Locale, T>;

export const siteUrl = "https://studiotegel.de";

// Headlines use a very wide display font, so long words like "Gewächshausküche" don't fit on
// small screens or in narrow columns. shy("Gewächs|haus|küche") puts soft hyphens at the bars:
// the word breaks there, with a hyphen, only when it doesn't fit. plain() strips them again
// for page titles and alt text.
export const shy = (text: string) => text.replaceAll("|", "\u00AD");
export const plain = (text: string) => text.replaceAll("\u00AD", "");

// German lives at the root, English under /en. Both share the same sub-paths,
// so "/projects/spaeti" is "/en/projects/spaeti" in English.
export function localizedHref(locale: Locale, path: string) {
  if (locale === "de") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "de";
}

// "/en/projects/spaeti/" → "/projects/spaeti", "/en" → "/".
export function basePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, "") || "/";
  if (trimmed === "/en") return "/";
  return trimmed.startsWith("/en/") ? trimmed.slice(3) : trimmed;
}

// Full URL path with the trailing slash the static export serves.
export function pagePath(locale: Locale, path: string) {
  const href = localizedHref(locale, path);
  return href.endsWith("/") ? href : `${href}/`;
}

export function pageAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: pagePath(locale, path),
    languages: { de: pagePath("de", path), en: pagePath("en", path), "x-default": pagePath("de", path) },
  };
}
