"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { type Localized, localizedHref } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";
import { colorForProject } from "@/lib/project-colors";
import { SiteImage } from "@/components/site-image";

type Slide = {
  alt: string;
  slug: string;
  src: string;
};

const copy: Localized<{ title: string; intro: string; position: (current: number, total: number) => string; slide: (index: number, title: string) => string }> = {
  de: { title: "Zirkuläres Bauen für die Stadt von morgen.", intro: "Wir retten und verbauen bestehende Materialien für maßgefertigte Projekte.", position: (current, total) => `Projektbild ${current} von ${total}`, slide: (index, title) => `Projektbild ${index}: ${title}` },
  en: { title: "Circular building for the city of tomorrow.", intro: "We rescue existing materials and build them into custom projects.", position: (current, total) => `Project image ${current} of ${total}`, slide: (index, title) => `Project image ${index}: ${title}` },
};

export function HomeHeroCarousel({ slides }: { slides: Slide[] }) {
  const locale = useLocale();
  const text = copy[locale];
  const [activeIndex, updateActiveIndex] = useState(0);
  const [selection, setSelection] = useState(0);

  const setActiveIndex = (index: number) => {
    updateActiveIndex(index);
    setSelection((count) => count + 1);
  };

  useEffect(() => {
    const timeout = window.setTimeout(() => updateActiveIndex((index) => (index + 1) % slides.length), 5000);
    return () => window.clearTimeout(timeout);
  }, [activeIndex, selection, slides.length]);

  const activeSlide = slides[activeIndex];

  return (
    <section className="relative min-h-[75svh] bg-ink text-ink" data-header-blend-hero>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div className="absolute inset-0 bg-paper" animate={{ opacity: 1 }} exit={{ opacity: 0 }} initial={{ opacity: 0 }} key={activeSlide.src} transition={{ duration: 0.7, ease: [0.2, 0.65, 0.2, 1] }}>
            <SiteImage src={activeSlide.src} alt="" fill priority={activeIndex === 0} sizes="100vw" className="object-cover opacity-35" />
            <div className="absolute inset-0" style={{ backgroundColor: colorForProject(activeSlide.slug), mixBlendMode: "color" }} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="page-grid relative min-h-[75svh] grid-rows-[1fr_auto] pb-7 pt-28 md:pb-10 2xl:pt-[232px]">
        <div className="col-span-12 row-start-1 self-center md:col-span-9 md:col-start-3 2xl:col-span-10 2xl:col-start-1">
          <h1 className="headline home-hero-title">{text.title}</h1>
          <p className="project-copy mt-8 max-w-md">{text.intro}</p>
        </div>
        <div className="col-span-5 row-start-2 mt-10 flex items-end gap-2 md:col-span-3" aria-label={text.position(activeIndex + 1, slides.length)}>
          {slides.map((slide, index) => <button aria-label={text.slide(index + 1, slide.alt)} aria-pressed={activeIndex === index} className="flex h-4 w-4 items-center justify-center" key={slide.src} onClick={() => setActiveIndex(index)} type="button"><span className={`block h-2 w-2 rounded-full ${activeIndex === index ? "bg-ink" : "border border-ink"}`} /></button>)}
        </div>
        <Link className="project-copy col-span-7 col-start-6 row-start-2 mt-10 block self-end text-right md:col-span-3 md:col-start-10" href={localizedHref(locale, `/projects/${activeSlide.slug}`)}>{activeSlide.alt}</Link>
      </div>
    </section>
  );
}
