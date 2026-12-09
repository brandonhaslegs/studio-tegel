import { siteMetadata } from "@/lib/metadata";

export const metadata = siteMetadata("en");

// The shared root layout can't know the language, so English pages mark <html lang="en">
// before first paint. (Navigation keeps it right after client-side navigation and DE/EN swaps.)
const setLang = 'document.documentElement.lang="en"';

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><script dangerouslySetInnerHTML={{ __html: setLang }} />{children}</>;
}
