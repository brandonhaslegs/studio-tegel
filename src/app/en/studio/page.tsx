import { pageMetadata } from "@/lib/metadata";
import { StudioPage } from "@/views/studio";

export const metadata = pageMetadata("en", "/studio");

export default function Page() {
  return <StudioPage />;
}
