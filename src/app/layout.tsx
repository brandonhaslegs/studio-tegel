import type { Metadata, Viewport } from "next";
import { Navigation } from "@/components/navigation";
import { siteUrl } from "@/lib/i18n";
import "./globals.css";

// One root layout for both languages, so DE/EN can swap the text without loading a new page.
// Titles and descriptions per language come from app/(de)/layout.tsx and app/en/layout.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Studio Tegel",
};

export const viewport: Viewport = {
  themeColor: "#171715",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // <html lang> follows the page's language: app/en/layout.tsx sets it before English pages
  // first paint, and Navigation keeps it in step after a DE/EN swap.
  return (
    <html lang="de" suppressHydrationWarning>
      <body><Navigation />{children}</body>
    </html>
  );
}
