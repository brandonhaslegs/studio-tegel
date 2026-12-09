import { pageMetadata } from "@/lib/metadata";
import { ServicesPage } from "@/views/services";

export const metadata = pageMetadata("en", "/services");

export default function Page() {
  return <ServicesPage />;
}
