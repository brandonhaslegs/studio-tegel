import { pageMetadata } from "@/lib/metadata";
import { ProjectsPage } from "@/views/projects";

export const metadata = pageMetadata("de", "/projects");

export default function Page() {
  return <ProjectsPage />;
}
