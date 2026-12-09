import { pageMetadata } from "@/lib/metadata";
import { ServicesPage } from "@/views/services";

export const metadata = pageMetadata("de", "/services");

export default function Page() {
  return <ServicesPage />;
}
