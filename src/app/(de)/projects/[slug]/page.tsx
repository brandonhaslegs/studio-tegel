import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { projectBySlug, projects } from "@/lib/site";
import { ProjectPage } from "@/views/project";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  return pageMetadata("de", `/projects/${(await params).slug}`);
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  if (!projectBySlug[slug]) notFound();
  return <ProjectPage slug={slug} />;
}
