import { pageMetadata } from "@/lib/metadata";
import { DatenschutzPage } from "@/views/datenschutz";

export const metadata = pageMetadata("en", "/datenschutz");

export default function Page() {
  return <DatenschutzPage />;
}
