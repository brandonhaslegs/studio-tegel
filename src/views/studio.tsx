"use client";

import { Footer } from "@/components/footer";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { SiteImage } from "@/components/site-image";
import { type Localized, shy } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";
import { images } from "@/lib/site";

const copy: Localized<{ title: string; intro: string; teamAlt: string; visionLabel: string; visionTitle: string; visionText: string; missionLabel: string; missionTitle: string; mission: string[]; principlesLabel: string; principles: { number: string; title: string; copy: string }[] }> = {
  de: {
    title: shy("Wir sind kreative Pla|ner*innen, Archi|tekt*innen und Tisch|ler*innen."),
    intro: "Wir hinterfragen herkömmliche Produktionsprozesse und setzen bereits im Designprozess neue, ressourcenschonende Maßstäbe.",
    teamAlt: "Das Team von Studio Tegel",
    visionLabel: "Unsere Vision",
    visionTitle: "Zirkuläres Bauen für die Stadt von morgen.",
    visionText: "Die Baubranche soll vom größten CO₂-Verursacher zur nachhaltigsten Branche werden.",
    missionLabel: "Unsere Mission",
    missionTitle: "Wir denken bestehende Prozesse in der Baubranche neu.",
    mission: [
      "Wir retten und verbauen bestehende Materialien für maßgefertigte Kundenprojekte.",
      "Wir verlängern die Nutzungsdauer von Gebäuden und Möbeln durch modulare Bauweisen und Demontagefähigkeit.",
      "Wo neue Baustoffe nötig sind, setzen wir auf kreislauffähige Materialien.",
    ],
    principlesLabel: "Wie arbeiten wir",
    principles: [
      { number: "01", title: shy("Wieder|verwertung von Bau|stoffen"), copy: "Wir verarbeiten Baumaterialien, die sonst auf der Deponie landen würden, zu neuen Möbeln und Produkten. Ein Netzwerk aus Abriss-, Messebau- und Sanierungsunternehmen versorgt uns mit Materialien für den nächsten Kreislauf." },
      { number: "02", title: shy("Modular bauen, de|mon|tier|bar denken"), copy: "Gebäude und Möbel sollen sich nach ihrer Nutzung wieder zerlegen lassen. So werden sie zu Materiallagern für kommende Projekte, statt zu Abfall." },
      { number: "03", title: shy("Wenn neu, dann kreis|lauf|fähig"), copy: "Wo neue Materialien nötig sind, wählen wir sie bewusst: Holz aus nachhaltiger Forstwirtschaft, Linoleum und andere kreislauffähige Baustoffe ergänzen wiedergewonnene Materialien." },
    ],
  },
  en: {
    title: "We are creative planners, architects and joiners.",
    intro: "We question conventional production processes and set new, resource-saving standards from the design stage onwards.",
    teamAlt: "The Studio Tegel team",
    visionLabel: "Our vision",
    visionTitle: "Circular building for the city of tomorrow.",
    visionText: "We want construction to go from being the biggest source of CO₂ to the most sustainable industry.",
    missionLabel: "Our mission",
    missionTitle: "We rethink the way the construction industry works.",
    mission: [
      "We rescue existing materials and build them into custom client projects.",
      "We extend the life of buildings and furniture through modular construction and design for disassembly.",
      "Where new materials are needed, we choose circular ones.",
    ],
    principlesLabel: "How we work",
    principles: [
      { number: "01", title: "Reusing building materials", copy: "We turn building materials that would otherwise end up in landfill into new furniture and products. A network of demolition, trade-fair and renovation companies supplies us with materials for their next cycle." },
      { number: "02", title: shy("Build modular, think de|mount|able"), copy: "Buildings and furniture should come apart again once they have served their purpose. That way they become material stores for future projects instead of waste." },
      { number: "03", title: "If new, then circular", copy: "Where new materials are needed, we choose them carefully: timber from sustainable forestry, linoleum and other circular building materials complement reclaimed ones." },
    ],
  },
};

export function StudioPage() {
  const locale = useLocale();
  const text = copy[locale];
  return (
    <main>
      <PageIntro compact title={text.title}>
        {text.intro}
      </PageIntro>

      <section className="page-grid pb-24 md:pb-40">
        <Reveal className="image-frame relative col-span-12 aspect-[3/2] md:col-span-8 md:col-start-3">
          <SiteImage src={images.team} alt={text.teamAlt} fill sizes="(max-width: 768px) 100vw, 66vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="page-grid bg-ink py-24 text-paper md:py-40">
        <p className="nav-text col-span-12 md:col-span-2">{text.visionLabel}</p>
        <Reveal className="col-span-12 mt-8 md:col-span-7 md:col-start-4 md:mt-0">
          <h2 className="headline">{text.visionTitle}</h2>
          <p className="project-copy mt-10 max-w-2xl">{text.visionText}</p>
        </Reveal>
      </section>

      <section className="page-grid bg-paper py-24 md:py-40">
        <p className="nav-text col-span-12 md:col-span-2">{text.missionLabel}</p>
        <Reveal className="col-span-12 mt-8 md:col-span-7 md:col-start-4 md:mt-0">
          <h2 className="headline max-w-5xl">{text.missionTitle}</h2>
          <ol className="project-copy mt-16 space-y-7">
            {text.mission.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </Reveal>
      </section>

      <section className="page-grid py-24 md:py-40">
        <p className="nav-text col-span-12 md:col-span-2">{text.principlesLabel}</p>
        <div className="col-span-12 mt-10 md:col-span-8 md:col-start-4 md:mt-0">
          {text.principles.map((principle, index) => (
            <Reveal className="grid grid-cols-8 gap-y-5 border-t border-ink py-8 md:gap-y-8 md:py-10" delay={index * 0.06} key={principle.number}>
              <p className="nav-text col-span-1">{principle.number}</p>
              <h2 className="headline col-span-7 md:col-span-5">{principle.title}</h2>
              <p className="project-copy col-span-7 col-start-2 mt-2 md:mt-5">{principle.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
