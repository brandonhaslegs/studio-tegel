import { pageMetadata } from "@/lib/metadata";
import { AgbPage } from "@/views/agb";

export const metadata = pageMetadata("de", "/agb");

export default function Page() {
  return <AgbPage />;
}
