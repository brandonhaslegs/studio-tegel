"use client";

import Link from "next/link";

import { Footer } from "@/components/footer";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { SiteImage } from "@/components/site-image";
import { type Localized, localizedHref, shy } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

type Service = { number: string; image: string; title: string; intro: string; copy?: string; items?: string[] };

const images = {
  furniture: "/images/legacy/a0a45705-110c-4ca7-9cbc-43707a39c878-IMG_5009.jpg",
  txl: "/images/legacy/14ecc64b-d303-4f98-be8a-37acdceafe38-IMG_4950.jpg",
  workshops: "/images/legacy/8d0444fd-10c2-4a04-ae7a-7da8c7128a42-Individuelle-Einzigartige-Massgefertigte-Kunstwerke-aus-Holz-Studio-Tegel.JPG",
  rental: "/images/legacy/71635163-9234-4086-ac55-0587834ce272-IMG_4116.jpg",
};

const copy: Localized<{ title: string; overview: string; services: Service[]; ctaLabel: string; ctaTitle: string; cta: string }> = {
  de: {
    title: "Räume, Möbel und Dinge, die bleiben.",
    overview: "Services im Überblick",
    services: [
      {
        number: "01",
        title: "Maßgefertigte Möbel",
        image: images.furniture,
        intro: "Stauraum gefällig? Dann bist du bei uns genau richtig.",
        items: [
          "Schrankwände, Regale, Sideboards und Kommoden für den Wohnbereich",
          "Hochbetten, Hochebenen, Podeste und Raumtrenner",
          "Ein- und Umbau von Büroräumen und Gewerbeflächen",
          "Möbel für Restaurants und Ladeneinrichtungen",
        ],
      },
      {
        number: "02",
        title: "TXL-Kollektion",
        image: images.txl,
        intro: "Hol dir ein Stück TXL zu dir nach Hause.",
        copy: "Aus geretteten Baumaterialien des ehemaligen Flughafens Tegel bauen wir einzigartige Möbelunikate in limitierter Stückzahl. Ein Produktkatalog der TXL-Kollektion folgt in Kürze. Bis dahin gilt: nur solange der Vorrat reicht.",
      },
      {
        number: "03",
        title: "Upcycling-Workshops",
        image: images.workshops,
        intro: "Du hast Freude am Designen und Bauen? Dann melde dich für unseren Workshop an.",
        copy: "Unter professioneller Anleitung entstehen aus Holzresten unserer Tischlerei eigene Kunstwerke.",
        items: [
          "3-stündiger Workshop",
          "Planung und Bau eines individuellen Kunstwerkes aus Holzresten",
          "Einführung in die sichere Maschinennutzung",
          "Dein eigenes Kunstwerk zum Mitnehmen",
          "115 € pro Person, ermäßigt für Student*innen 60 €",
        ],
      },
      {
        number: "04",
        title: shy("Werkstatt|nutzung"),
        image: images.rental,
        intro: "Du suchst eine Holzwerkstatt zur gemeinsamen Nutzung? Dann miete dich gerne bei uns mit ein.",
      },
    ],
    ctaLabel: "Projekt anfragen",
    ctaTitle: "Erzähl uns, was du vorhast.",
    cta: "Kontakt aufnehmen",
  },
  en: {
    title: "Spaces, furniture and things that last.",
    overview: "Services at a glance",
    services: [
      {
        number: "01",
        title: "Custom furniture",
        image: images.furniture,
        intro: "Need storage? Then you've come to the right place.",
        items: [
          "Wall units, shelving, sideboards and chests of drawers for the home",
          "Loft beds, mezzanines, platforms and room dividers",
          "Fit-outs and conversions of offices and commercial spaces",
          "Furniture for restaurants and shop interiors",
        ],
      },
      {
        number: "02",
        title: "TXL Collection",
        image: images.txl,
        intro: "Take a piece of TXL home with you.",
        copy: "From building materials rescued from the former Tegel Airport, we make one-of-a-kind furniture in limited numbers. A catalogue of the TXL Collection is coming soon. Until then: only while stocks last.",
      },
      {
        number: "03",
        title: "Upcycling workshops",
        image: images.workshops,
        intro: "Enjoy designing and building? Then sign up for our workshop.",
        copy: "With professional guidance, you turn offcuts from our joinery into your own artwork.",
        items: [
          "3-hour workshop",
          "Plan and build your own artwork from wood offcuts",
          "Introduction to using the machines safely",
          "Your own artwork to take home",
          "€115 per person, €60 for students",
        ],
      },
      {
        number: "04",
        title: "Shared workshop",
        image: images.rental,
        intro: "Looking for a woodworking workshop to share? You're welcome to rent space with us.",
      },
    ],
    ctaLabel: "Start a project",
    ctaTitle: "Tell us what you have in mind.",
    cta: "Get in touch",
  },
};

export function ServicesPage() {
  const locale = useLocale();
  const text = copy[locale];
  return (
    <main>
      <PageIntro compact title={text.title} />

      <section className="page-grid bg-paper py-24 md:py-40" aria-label={text.overview}>
        <div className="col-span-12 md:col-span-8 md:col-start-4">
          {text.services.map((service, index) => (
            <Reveal className="grid grid-cols-8 gap-y-5 border-t border-ink py-8 md:gap-y-8 md:py-10" delay={index * 0.06} key={service.number}>
              <p className="nav-text col-span-1">{service.number}</p>
              <div className="col-span-7 col-start-2 space-y-5">
                <div className="image-frame relative aspect-[5/4] overflow-hidden">
                  <SiteImage src={service.image} alt={service.title} fill sizes="(max-width: 768px) 80vw, 58vw" className="object-cover" />
                </div>
                <h2 className="headline">{service.title}</h2>
                <div className="project-copy space-y-5">
                  <p>{service.intro}</p>
                  {service.copy && <p>{service.copy}</p>}
                  {service.items && (
                    <ul className="space-y-2 border-t border-ink pt-4">
                      {service.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-grid bg-paper py-24 md:py-40">
        <Reveal className="col-span-12 md:col-span-7 md:col-start-4">
          <p className="nav-text mb-7">{text.ctaLabel}</p>
          <h2 className="headline max-w-4xl">{text.ctaTitle}</h2>
          <Link className="nav-text mt-10 inline-block border-b border-ink pb-1" href={localizedHref(locale, "/contact")}>{text.cta}</Link>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
