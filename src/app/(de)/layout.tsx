import { siteMetadata } from "@/lib/metadata";

export const metadata = siteMetadata("de");

export default function GermanLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
