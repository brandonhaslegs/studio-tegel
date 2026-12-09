import { pageMetadata } from "@/lib/metadata";
import { ImpressumPage } from "@/views/impressum";

export const metadata = pageMetadata("de", "/impressum");

export default function Page() {
  return <ImpressumPage />;
}
