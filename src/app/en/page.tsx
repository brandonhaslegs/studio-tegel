import { pageMetadata } from "@/lib/metadata";
import { HomePage } from "@/views/home";

export const metadata = pageMetadata("en", "/");

export default function Page() {
  return <HomePage />;
}
