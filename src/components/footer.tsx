"use client";

import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { type Localized, localizedHref } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

const copy: Localized<{ title: string; cta: string; contact: string; tagline: string; legal: [string, string][] }> = {
  de: { title: "Lass uns etwas bauen, das bleibt.", cta: "Kontakt aufnehmen", contact: "Kontakt", tagline: "Studio Tegel: Designstudio und Holzwerkstatt", legal: [["/impressum", "Impressum"], ["/agb", "AGB"], ["/datenschutz", "Datenschutz"]] },
  en: { title: "Let's build something that lasts.", cta: "Get in touch", contact: "Contact", tagline: "Studio Tegel: design studio and woodworking workshop", legal: [["/impressum", "Legal notice"], ["/agb", "Terms"], ["/datenschutz", "Privacy"]] },
};

export function Footer() {
  const locale = useLocale();
  const text = copy[locale];
  return <footer className="site-footer bg-ink text-paper">
    <Reveal className="page-grid py-24 md:py-40">
      <div className="col-span-12 md:col-span-8 md:col-start-4">
        <h2 className="headline md:max-w-[10ch]">{text.title}</h2>
        <Link className="nav-text mt-12 inline-flex min-h-11 items-center border-b border-paper py-2 hover:underline" href={localizedHref(locale, "/contact")}>{text.cta}</Link>
        <div className="mt-10 flex flex-wrap gap-x-16 gap-y-8">
          <div><p className="nav-text mb-3">{text.contact}</p><a className="project-copy -my-3 inline-flex min-h-11 items-center py-3 underline underline-offset-4" href="mailto:team@studiotegel.de">team@studiotegel.de</a></div>
          <div><p className="nav-text mb-3">Social</p><a className="project-copy -my-3 inline-flex min-h-11 items-center py-3 underline underline-offset-4" href="https://www.instagram.com/studio_tegel/" rel="noreferrer" target="_blank">Instagram</a></div>
        </div>
      </div>
    </Reveal>
    <div className="px-4 pb-5 pt-16 md:px-8 md:pt-24">
      <div className="flex flex-col gap-4 border-t border-paper pt-4 md:flex-row md:items-end md:justify-between"><p className="nav-text">{text.tagline}</p><div className="flex flex-wrap gap-x-4 gap-y-2 whitespace-nowrap md:shrink-0">{text.legal.map(([path, label]) => <Link className="nav-text -my-3 inline-flex min-h-11 items-center py-3" href={localizedHref(locale, path)} key={path}>{label}</Link>)}<p className="nav-text">© 2026</p></div></div>
    </div>
  </footer>;
}
