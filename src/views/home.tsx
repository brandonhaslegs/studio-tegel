"use client";

import Link from "next/link";
import { Footer } from "@/components/footer";
import { HomeHeroCarousel } from "@/components/home-hero-carousel";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SiteImage } from "@/components/site-image";
import { type Localized, localizedHref, plain, shy } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";
import { images, projects } from "@/lib/site";

const copy: Localized<{ services: [string, string, string][]; moreProjects: string; workshopAlt: string; materialsTitle: string; materialsText: string; moreStudio: string }> = {
  de: {
    services: [["01", "Möbel & Stauraum", "Schrankwände, Regale, Sideboards und Kommoden für den Wohnbereich."], ["02", shy("Maß|gefertigte Möbel"), "Hochbetten, Hochebenen, Podeste und Raumtrenner, exakt für ihren Ort gemacht."], ["03", shy("Gewerbe & Gastro|nomie"), "Ein- und Umbau von Büroräumen, Gewerbeflächen und Ladeneinrichtungen."]],
    moreProjects: "Mehr Projekte ansehen.",
    workshopAlt: "Holzwerkstatt von Studio Tegel",
    materialsTitle: "Materialien haben wir genug.",
    materialsText: "Wir verarbeiten Baustoffe, die sonst auf der Deponie landen würden, zu neuen, zirkulären Möbeln und Produkten.",
    moreStudio: "Mehr über das Studio",
  },
  en: {
    services: [["01", "Furniture & storage", "Wall units, shelving, sideboards and chests of drawers for the home."], ["02", "Custom furniture", "Loft beds, mezzanines, platforms and room dividers, made precisely for their place."], ["03", "Commercial & hospitality", "Fit-outs and conversions of offices, commercial spaces and shops."]],
    moreProjects: "See more projects.",
    workshopAlt: "Studio Tegel's woodworking workshop",
    materialsTitle: "We have plenty of materials.",
    materialsText: "We turn building materials that would otherwise end up in landfill into new, circular furniture and products.",
    moreStudio: "More about the studio",
  },
};

// The hero shows the newest projects; with 19 projects, all of them would be too many dots.
const heroProjects = projects.slice(0, 8);

export function HomePage() {
  const locale = useLocale();
  const text = copy[locale];
  return <main className="overflow-hidden">
    <HomeHeroCarousel slides={heroProjects.map((project) => ({ src: project.image, alt: plain(project.title[locale]), slug: project.slug }))} />

    <Reveal>
      <section className="bg-paper py-24 md:py-40">
        <div className="page-grid">
        <div className="col-span-12 border-t border-ink pt-3 md:col-span-2"><p className="nav-text">Services</p></div>
        <div className="col-span-12 mt-14 md:col-span-7 md:col-start-4 md:mt-0">
          {text.services.map(([number, title, description]) => <div className="grid grid-cols-8 border-t border-ink py-5 first:border-t-0 first:pt-0" key={number}><span className="nav-text col-span-1">{number}</span><h3 className="headline home-service-title col-span-7 col-start-2">{title}</h3><p className="project-copy col-span-7 col-start-2 mt-5">{description}</p></div>)}
        </div>
        </div>
      </section>
    </Reveal>

    <section className="px-4 pb-24 md:px-8 md:pb-40">
      <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
        {projects.slice(0, 4).map((project, index) => <Reveal delay={index * 0.06} key={project.slug}><ProjectCard priority={index === 0} project={project} /></Reveal>)}
      </div>
      <Link className="headline mt-16 inline-block border-b border-ink pb-2" href={localizedHref(locale, "/projects")}>{text.moreProjects}</Link>
    </section>

    <section className="page-grid py-24 md:py-40">
      <Reveal className="col-span-12 md:col-span-5"><div className="image-frame relative aspect-[4/5]"><SiteImage src={images.workshop} alt={text.workshopAlt} fill sizes="(max-width: 768px) 100vw, 42vw" className="object-cover" /></div></Reveal>
      <Reveal delay={0.1} className="col-span-12 mt-10 flex flex-col justify-between md:col-span-5 md:col-start-8 md:mt-0"><div><h2 className="headline">{text.materialsTitle}</h2></div><div className="mt-16"><p className="project-copy max-w-sm">{text.materialsText}</p><Link className="nav-text mt-8 inline-block border-b border-ink pb-1 hover:underline" href={localizedHref(locale, "/studio")}>{text.moreStudio}</Link></div></Reveal>
    </section>

    <Footer />
  </main>;
}
