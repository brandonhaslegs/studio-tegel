"use client";

import Link from "next/link";
import { useState } from "react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { GalleryImage, SiteImage } from "@/components/site-image";
import { type Localized, localizedHref, plain } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";
import { colorForProject } from "@/lib/project-colors";
import { projectBySlug, projects } from "@/lib/site";

const copy: Localized<{ project: string; place: string; credits: string; view: (title: string, index: number) => string; more: string; all: string }> = {
  de: { project: "Projekt", place: "Ort & Jahr", credits: "Credits", view: (title, index) => `${title} Ansicht ${index}`, more: "Weitere Projekte —", all: "Alle Projekte ansehen." },
  en: { project: "Project", place: "Place & year", credits: "Credits", view: (title, index) => `${title}, view ${index}`, more: "More projects —", all: "See all projects." },
};

// With 19 projects, listing every other one under each project is too long: show the next four.
const relatedCount = 4;

export function ProjectPage({ slug }: { slug: string }) {
  const locale = useLocale();
  // From 768px the gallery has two columns: landscape photos take a whole row, and if the
  // portraits don't pair up evenly, the last one sits alone in its row, centred.
  const [landscape, setLandscape] = useState<Record<string, boolean>>({});
  const project = projectBySlug[slug];
  if (!project) notFound();
  const text = copy[locale];
  const title = project.title[locale];
  const galleryPhotos = [...project.gallery.slice(1), project.gallery[0]];
  const portraits = galleryPhotos.filter((image) => !landscape[image]);
  const lonePortrait = portraits.length % 2 ? portraits.at(-1) : undefined;
  const position = projects.indexOf(project);
  const otherProjects = Array.from({ length: relatedCount }, (_, offset) => projects[(position + offset + 1) % projects.length]);
  const details: [string, React.ReactNode][] = [
    [text.project, project.description[locale]],
    ...(project.place ? [[text.place, project.place] as [string, string]] : []),
    ...(project.credits ? [[text.credits, <>{project.credits[locale]}{project.note && <><br />{project.note[locale]}</>}</>] as [string, React.ReactNode]] : []),
    ...(project.meta ? [[project.meta.label[locale], project.meta.value[locale]] as [string, string]] : []),
  ];
  return (
    <main>
      <section className="relative flex min-h-[75svh] flex-col justify-end bg-ink pt-24 text-paper md:pt-[232px]" data-header-blend-hero>
        <SiteImage src={project.image} alt={plain(title)} fill priority sizes="100vw" className="object-cover" />
        <div className="relative text-ink">
          <div className="absolute inset-0 bg-paper" style={{ opacity: 0.65 }} />
          <div className="absolute inset-0" style={{ backgroundColor: colorForProject(project.slug), mixBlendMode: "color" }} />
          <div className="page-grid relative py-8 md:py-10">
            <div className="col-span-12 md:col-span-8"><p className="nav-text mb-5">{project.type[locale]}</p><h1 className="headline">{title}</h1></div>
          </div>
        </div>
      </section>
      <Reveal>
        <section className="page-grid py-24 md:items-baseline md:py-40">
          {details.map(([label, value], index) => <div className="contents" key={label}>
            <p className={`project-copy col-span-12 md:col-start-1 md:col-span-2 ${index > 0 ? "mt-16" : ""}`}>{label}</p>
            <p className={`middle-text col-span-12 md:col-span-6 md:col-start-4 ${index > 0 ? "mt-5 md:mt-16" : "mt-8 md:mt-0"}`}>{value}</p>
          </div>)}
        </section>
      </Reveal>
      <section className="project-gallery grid grid-cols-1 gap-4 px-4 pb-24 md:px-8 md:pb-40">
        {galleryPhotos.map((image, index) => <Reveal className={landscape[image] ? "gallery-wide" : image === lonePortrait ? "gallery-lone" : ""} delay={Math.min(index * 0.04, 0.2)} key={image}><GalleryImage alt={text.view(plain(title), index + 2)} className="block h-auto w-full" decoding="async" loading="lazy" onShape={(wide) => setLandscape((shapes) => shapes[image] === wide ? shapes : { ...shapes, [image]: wide })} src={image} /></Reveal>)}
      </section>
      <section className="bg-paper px-4 py-24 md:px-8 md:py-40">
        <Reveal><h2 className="headline max-w-4xl">{text.more}</h2></Reveal>
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
          {otherProjects.map((otherProject, index) => <Reveal delay={(index % 2) * 0.06} key={otherProject.slug}><ProjectCard project={otherProject} /></Reveal>)}
        </div>
        <Link className="headline mt-16 inline-block border-b border-ink pb-2" href={localizedHref(locale, "/projects")}>{text.all}</Link>
      </section>
      <Footer />
    </main>
  );
}
