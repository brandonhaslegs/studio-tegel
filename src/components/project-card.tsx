"use client";

import Link from "next/link";
import { localizedHref } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";
import { colorForProject } from "@/lib/project-colors";
import type { Project } from "@/lib/site";
import { SiteImage } from "@/components/site-image";

export function ProjectCard({ project, priority = false }: { project: Pick<Project, "title" | "type" | "image" | "slug">; priority?: boolean }) {
  const locale = useLocale();
  return (
    <Link className="group project-card block" href={localizedHref(locale, `/projects/${project.slug}`)}>
      <div className="image-frame relative aspect-[4/5]">
        <SiteImage src={project.image} alt="" fill priority={priority} sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-35 md:opacity-100 md:group-hover:opacity-35 md:group-focus-visible:opacity-35" />
        <div className="absolute inset-0 md:opacity-0 md:group-hover:opacity-90 md:group-focus-visible:opacity-90" style={{ backgroundColor: colorForProject(project.slug), mixBlendMode: "color" }} />
        <div className="absolute inset-0 flex items-end p-5 text-ink md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
          <div>
            <p className="nav-text mb-3 text-ink/75">{project.type[locale]}</p>
            <h3 className="headline project-card-title">{project.title[locale]}</h3>
          </div>
        </div>
      </div>
    </Link>
  );
}
