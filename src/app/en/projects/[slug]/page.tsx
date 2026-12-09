import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { projectBySlug, projects } from "@/lib/site";
import { ProjectPage } from "@/views/project";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/en/projects/[slug]">) {
  return pageMetadata("en", `/projects/${(await params).slug}`);
}

export default async function Page({ params }: PageProps<"/en/projects/[slug]">) {
  const { slug } = await params;
  if (!projectBySlug[slug]) notFound();
  return <ProjectPage slug={slug} />;
}
