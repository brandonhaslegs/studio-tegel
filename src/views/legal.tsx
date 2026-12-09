"use client";

import { Footer } from "@/components/footer";
import { PageIntro } from "@/components/page-intro";
import { pageTitles } from "@/lib/metadata";
import { useLocale } from "@/lib/use-locale";

// Legal texts are German only. The English pages say so and show the German text.
const germanOnly = "This page is only available in German. The German text below is the version that applies.";

export function LegalPage({ path, children }: { path: string; children: React.ReactNode }) {
  const locale = useLocale();
  return <main>
    <PageIntro title={pageTitles[path][locale]}>{locale === "en" ? germanOnly : undefined}</PageIntro>
    <article className="legal-article project-copy mx-auto max-w-3xl px-4 pb-24 md:pb-40" lang="de">{children}</article>
    <Footer />
  </main>;
}
