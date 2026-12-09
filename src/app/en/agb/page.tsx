import { pageMetadata } from "@/lib/metadata";
import { AgbPage } from "@/views/agb";

export const metadata = pageMetadata("en", "/agb");

export default function Page() {
  return <AgbPage />;
}
