import { pageMetadata } from "@/lib/metadata";
import { ContactPage } from "@/views/contact";

export const metadata = pageMetadata("de", "/contact");

export default function Page() {
  return <ContactPage />;
}
