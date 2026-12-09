import { pageMetadata } from "@/lib/metadata";
import { StudioPage } from "@/views/studio";

export const metadata = pageMetadata("de", "/studio");

export default function Page() {
  return <StudioPage />;
}
