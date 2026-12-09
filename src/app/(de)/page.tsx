import { pageMetadata } from "@/lib/metadata";
import { HomePage } from "@/views/home";

export const metadata = pageMetadata("de", "/");

export default function Page() {
  return <HomePage />;
}
