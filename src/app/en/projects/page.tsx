import { pageMetadata } from "@/lib/metadata";
import { ProjectsPage } from "@/views/projects";

export const metadata = pageMetadata("en", "/projects");

export default function Page() {
  return <ProjectsPage />;
}
