import type { Metadata } from "next";
import { type Locale, type Localized, pageAlternates, plain, shy, siteUrl } from "@/lib/i18n";
import { projectBySlug } from "@/lib/site";

const siteTitle: Localized = { de: "Studio Tegel: Maßgefertigte Innenräume & Möbel", en: "Studio Tegel: Custom Interiors & Furniture" };

const siteCopy: Localized<{ description: string; ogDescription: string; ogLocale: string }> = {
  de: { description: "Designstudio und Holzwerkstatt in Berlin für maßgefertigte Innenräume und Möbel.", ogDescription: "Maßgefertigte Innenräume und Möbel, entworfen und gefertigt in Berlin.", ogLocale: "de_DE" },
  en: { description: "Design studio and woodworking workshop in Berlin for custom interiors and furniture.", ogDescription: "Custom interiors and furniture, designed and built in Berlin.", ogLocale: "en_GB" },
};

// Titles of the pages that have one (the home page uses the site title). Also each page's heading,
// so long words carry soft hyphens (|) where they may break on narrow screens.
export const pageTitles: Record<string, Localized> = {
  "/projects": { de: "Projekte", en: "Projects" },
  "/services": { de: "Services", en: "Services" },
  "/studio": { de: "Studio", en: "Studio" },
  "/contact": { de: "Kontakt", en: "Contact" },
  "/impressum": { de: "Impressum", en: "Legal notice" },
  "/datenschutz": { de: shy("Daten|schutz|erklärung"), en: "Privacy policy" },
  "/agb": { de: shy("Allgemeine Geschäfts|bedingungen"), en: "Terms and conditions" },
};

const projectAt = (path: string) => (path.startsWith("/projects/") ? projectBySlug[path.slice("/projects/".length)] : undefined);

// The browser tab title of a page. Used for the page's metadata and again when DE/EN swaps
// the language in place, so both always agree.
export function documentTitle(locale: Locale, path: string) {
  const project = projectAt(path);
  const title = plain((project ? project.title[locale] : pageTitles[path]?.[locale]) ?? "");
  return title ? `${title} | Studio Tegel` : siteTitle[locale];
}

// Defaults for every page of one language (set by app/(de)/layout.tsx and app/en/layout.tsx).
export function siteMetadata(locale: Locale): Metadata {
  const text = siteCopy[locale];
  return {
    metadataBase: new URL(siteUrl),
    title: siteTitle[locale],
    description: text.description,
    openGraph: { title: "Studio Tegel", description: text.ogDescription, type: "website", locale: text.ogLocale, alternateLocale: locale === "de" ? "en_GB" : "de_DE" },
  };
}

export function pageMetadata(locale: Locale, path: string): Metadata {
  const project = projectAt(path);
  return {
    title: { absolute: documentTitle(locale, path) },
    alternates: pageAlternates(locale, path),
    ...(project ? { description: project.description[locale] } : {}),
  };
}
