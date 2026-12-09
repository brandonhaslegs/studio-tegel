import { type Localized, shy } from "@/lib/i18n";

export const images = {
  hero: "/images/legacy/69ed57be-722a-4d0f-9227-d7a681188908-Nachhaltige-Holzwerkstatt-Studio-Tegel-Tischlerei-Berlin-Flughafen.jpg",
  workshop: "/images/legacy/08051dfc-b21b-4117-847a-d69f7511cc89-Zirkulaere-Holzwerkstatt-Studio-Tegel-Tischlerei-Berlin-Recycling-Holzprodukte.jpg",
  storage: "/images/legacy/efeedd12-2c25-43ad-be3e-d7908397f79d-Massgefertigte-Stauraumloesungen-Studio-Tegel-Tischlerei-Berlin-Recycling-Holzprodukte.jpg",
  modular: "/images/legacy/dc50463d-bfce-4c88-9464-6efbd2a907f0-Modulares-Design-Berlin-Studio-Tegel-Tischlerei-Berlin-Modulares-Moebeldesign.jpg",
  team: "/images/legacy/be47878a-c2e1-4557-ae33-b5c50557846a-Nachhaltige-Holzwerkstatt-Team-Studio-Tegel-Tischlerei-Berlin-draussen.jpg",
};

export type Project = {
  slug: string;
  title: Localized;
  type: Localized;
  image: string;
  gallery: string[];
  description: Localized;
  /** Place and year, e.g. "Berlin-Charlottenburg, 2026". Same in both languages. */
  place?: string;
  credits?: Localized;
  /** An extra line under the credits, e.g. "Same building as …". */
  note?: Localized;
  meta?: { label: Localized; value: Localized };
};

// Photos live in /public/images/projects/<slug>/ as studio-tegel-<slug>-01.jpg …; 01 is the cover.
function photos(slug: string, count: number) {
  const gallery = Array.from({ length: count }, (_, index) => `/images/projects/${slug}/studio-tegel-${slug}-${String(index + 1).padStart(2, "0")}.jpg`);
  return { image: gallery[0], gallery };
}

const ownDesign: Localized = { de: "Entwurf, Ausführungsplanung & Bau", en: "Design, detailing & build" };

// Projects sent by Lisa in December 2026. Text is hers; categories and English titles are first drafts.
const recentProjects: Project[] = [
  {
    slug: "showroom-graef",
    title: { de: "Showroom Gräf", en: "Gräf Showroom" },
    type: { de: "Innenausbau", en: "Interior fit-out" },
    ...photos("showroom-graef", 8),
    place: "Berlin-Charlottenburg, 2026",
    credits: { de: "Entwurf: Gräf · Ausführungsplanung & Bau", en: "Design: Gräf · detailing & build" },
    description: {
      de: "Drei Arbeiten für einen Raum. Die Akustikwand ist aus den abgehängten Deckenmodulen der ehemaligen Terminalhalle des Flughafens Tegel gebaut. Die Stacked Stories sind modulare Regale in drei Größen aus geretteter Spanplatte aus dem Messebau. Der Konferenztisch ist aus Fliesen zusammengesetzt, gefertigt aus geretteten Materialien aus ganz Berlin: Linoleum, Gründerzeitdielen, CNC-Opferplatten und mehr.",
      en: "Three pieces for one space. The acoustic wall is built from the suspended ceiling modules of the former terminal hall at Berlin Tegel Airport. Stacked Stories is a modular shelving system in three sizes, made from particle board salvaged from old trade-fair stands. The conference table is pieced together from tiles cut from materials salvaged across Berlin: linoleum, Gründerzeit floorboards, CNC spoil boards and more.",
    },
  },
  {
    slug: "kueche-check-in",
    title: { de: "Küche Check-in", en: "Check-in Kitchen" },
    type: { de: "Küche", en: "Kitchen" },
    ...photos("kueche-check-in", 5),
    place: "Berlin-Charlottenburg, 2026",
    credits: ownDesign,
    description: {
      de: "Hier ist alles gerettet. Die Arbeitsplatte ist aus 40 mm Multiplex aus den Check-in-Tresen des Flughafens Tegel. Die Korpusse sind aus Spanplatte aus dem Messebau. Die Fronten sind mit Bodenlinoleum aus der Lagerauflösung eines Bodenlegers belegt. Als Griffleisten dienen Messing-Teppichleisten, als Spritzschutz PVC-Fliesen.",
      en: "Everything here is salvaged. The worktop is 40 mm plywood from the check-in counters of Berlin Tegel Airport. The cabinet bodies are particle board from old trade-fair stands. Fronts are faced with floor linoleum from a flooring fitter's stock clearance. The handles are brass carpet trims, and the splashback is made of PVC tiles.",
    },
  },
  {
    slug: "gewaechshauskueche",
    title: { de: shy("Gewächs|haus|küche"), en: shy("Green|house Kitchen") },
    type: { de: "Küche", en: "Kitchen" },
    ...photos("gewaechshauskueche", 6),
    place: "Berlin-Prenzlauer Berg, 2026",
    credits: { de: "Entwurf gemeinsam mit Hirsch Meyer Schindler Architekten, Ausführungsplanung & Bau", en: "Design with Hirsch Meyer Schindler Architekten, detailing & build" },
    description: {
      de: "Sichtbar: Dreischichtplatte Fichte, 19 mm. Dahinter: gerettete Dreischichtplatte von einer Kunstveranstaltung und gerettete Spanplatte. Die Arbeitsplatte aus HIMACS ist Neuware.",
      en: "Visible surfaces in 19 mm three-ply spruce. Behind them: three-ply board salvaged from an art event, plus reclaimed particle board. The HIMACS worktop is newly sourced.",
    },
  },
  {
    slug: "kueche-kodorf",
    title: { de: "Küche KoDorf", en: "KoDorf Kitchen" },
    type: { de: "Küche", en: "Kitchen" },
    ...photos("kueche-kodorf", 7),
    place: "KoDorf Wiesenburg, 2026",
    credits: ownDesign,
    description: {
      de: "Arbeitsplatte und Holzlisenen sind aus den alten Bürotischen der Bauherren gebaut, Buche-Leimholz. Die Fronten sind gerettete Spanplatte, belegt mit gerettetem Bodenlinoleum. Auch Korpusse und alle verdeckten Teile sind aus geretteter Spanplatte. Die Küche steht im KoDorf, einem genossenschaftlichen Bauprojekt anderthalb Stunden von Berlin.",
      en: "Worktop and timber trims are made from the clients' old office desks, solid laminated beech. Fronts are salvaged particle board faced with reclaimed floor linoleum. The cabinet bodies and all concealed parts are salvaged particle board as well. The kitchen is part of KoDorf, a cooperative housing project 90 minutes from Berlin.",
    },
  },
  {
    slug: "kueche-luebitz",
    title: { de: "Küche Lübitz", en: "Lübitz Kitchen" },
    type: { de: "Küche", en: "Kitchen" },
    ...photos("kueche-luebitz", 7),
    place: "Berlin-Weißensee, 2025–2026",
    credits: ownDesign,
    description: {
      de: "Die Korpusse sind aus Spanplatte aus dem Messebau, die Fronten mit Desktop-Linoleum belegt. Die Arbeitsplatte ist Spanplatte mit Boden-PVC als Belag. Die Griffe sind aus alten Feuerwehrschläuchen gefertigt. Alles gerettet.",
      en: "The cabinet bodies are particle board from old trade-fair stands, and the fronts are faced with Desktop linoleum. The worktop is particle board topped with PVC flooring. The handles are made from old fire hoses. All salvaged.",
    },
  },
  {
    slug: "stauraumtreppe-kodorf",
    title: { de: shy("Stau|raum|treppe KoDorf"), en: "KoDorf Storage Staircase" },
    type: { de: "Stauraum", en: "Storage" },
    ...photos("stauraumtreppe-kodorf", 4),
    place: "KoDorf Wiesenburg, 2026",
    credits: ownDesign,
    note: { de: "Im selben Haus wie die Küche KoDorf", en: "Same house as the KoDorf Kitchen" },
    description: {
      de: "Gebaut aus 40 mm Dreischichtplatte, gerettet aus einem Hotel am Kurfürstendamm. Dort waren die Platten früher Tische und Bänke im Außenbereich.",
      en: "Built from 40 mm three-ply board salvaged from a hotel on Kurfürstendamm, where it once served as outdoor tables and benches.",
    },
  },
  {
    slug: "verkleidung-klimageraete",
    title: { de: shy("Ver|klei|dung Klima|geräte"), en: shy("Air Condi|tioner Cladding") },
    type: { de: "Sonderanfertigung", en: "Custom build" },
    ...photos("verkleidung-klimageraete", 4),
    place: "Berlin-Prenzlauer Berg, 2026",
    credits: ownDesign,
    note: { de: "Im selben Haus wie die Gewächshausküche", en: "Same building as the Greenhouse Kitchen" },
    description: {
      de: "Die Gitter sind individuell aus HIMACS gefräst, als Neuware. Alles Unsichtbare ist gerettet: Spanplatte aus dem Messebau und eine Unterkonstruktion aus Theaterlatten, die bei einer Materialrettung von Kubix geborgen wurden.",
      en: "The grilles are individually milled from new HIMACS. Everything unseen is salvaged: particle board from old trade-fair stands and a substructure of theatre battens recovered in a material rescue by Kubix.",
    },
  },
  {
    slug: "stauraumtreppe-luebitz",
    title: { de: shy("Stau|raum|treppe Lübitz"), en: "Lübitz Storage Staircase" },
    type: { de: "Stauraum", en: "Storage" },
    ...photos("stauraumtreppe-luebitz", 5),
    place: "Berlin-Weißensee, 2026",
    credits: { de: "Entwurf: Michael Bader, Urban Clean Building · Ausführungsplanung & Bau", en: "Design: Michael Bader, Urban Clean Building · detailing & build" },
    description: {
      de: "Gefertigt aus Dreischichtplatte Fichte, zum größten Teil Neuware.",
      en: "Made from three-ply spruce, mostly newly sourced.",
    },
  },
  {
    slug: "waschtische-luebitz",
    title: { de: shy("Wasch|tische Lübitz"), en: shy("Lübitz Wash|stands") },
    type: { de: "Bad", en: "Bathroom" },
    ...photos("waschtische-luebitz", 6),
    place: "Berlin-Weißensee, 2026",
    credits: { de: "Entwurf: Michael Bader, Urban Clean Building · Ausführungsplanung & Bau", en: "Design: Michael Bader, Urban Clean Building · detailing & build" },
    description: {
      de: "Gebaut aus 40 mm Dreischichtplatte Fichte, gerettet aus einem Hotel am Kurfürstendamm. Dort war sie früher Tisch und Bank im Außenbereich. Aus demselben Material ist auch die Stauraumtreppe KoDorf.",
      en: "Built from 40 mm three-ply spruce salvaged from a hotel on Kurfürstendamm, where it once served as outdoor tables and benches. The same material went into the KoDorf storage staircase.",
    },
  },
  {
    slug: "spirit-yoga",
    title: { de: "Spirit Yoga", en: "Spirit Yoga" },
    type: { de: "Gewerbeausbau", en: "Commercial fit-out" },
    ...photos("spirit-yoga", 6),
    place: "Berlin-Charlottenburg, 2025",
    credits: { de: "Entwurf gemeinsam mit Britta Weißer, Innenarchitektin · Ausführungsplanung & Bau", en: "Design with interior architect Britta Weißer · detailing & build" },
    description: {
      de: "Eine Küche ganz aus Linoleum: Neue Fronten, Arbeitsplatte und Spritzschutz sind aus geretteter Span- und MDF-Platte gebaut und mit gerettetem Bodenlinoleum belegt. Der Empfangstresen ist aus einer alten Informationswand eines früheren Spirit-Yoga-Studios gefertigt, die im Keller stand. Das Schranksystem ist aus geretteten Eichenfurnierplatten von Esprit gebaut, der Arbeitstisch aus Spanplatte mit Bodenlinoleum.",
      en: "A kitchen made entirely of linoleum: new fronts, worktop and splashback are built from salvaged particle board and MDF, faced with reclaimed floor linoleum. The reception desk was made from an old information wall from a former Spirit Yoga studio, found in storage. The cabinets are built from salvaged oak-veneered panels from Esprit; the worktable is particle board with linoleum.",
    },
  },
  {
    slug: "kueche-bika",
    title: { de: "Küche Bika", en: "Bika Kitchen" },
    type: { de: "Küche", en: "Kitchen" },
    ...photos("kueche-bika", 6),
    place: "Berlin, 2024",
    credits: { de: "Entwurf: Someplace Studio · Ausführungsplanung & Bau", en: "Design: Someplace Studio · detailing & build" },
    description: {
      de: "Die Fronten sind aus Edelstahl auf durchgefärbtem grauem Valchromat, beides Neuware. Die Unterkonstruktion der Bank und alle verdeckten Teile sind aus geretteter Spanplatte aus dem Messebau gebaut.",
      en: "Fronts in stainless steel on through-coloured grey Valchromat, both newly sourced. The bench substructure and all concealed parts are built from particle board salvaged from old trade-fair stands.",
    },
  },
];

const earlierProjects: Project[] = [
  {
    slug: "spaeti",
    title: { de: "Späti", en: "Späti" },
    type: { de: "Gewerbeausbau", en: "Commercial fit-out" },
    image: "/images/legacy/b7c7d543-a588-4369-8130-4da10eeb2e27-4B4E741D-1455-48B5-BE96-A0F14BCFE452.JPG",
    gallery: [
      "/images/legacy/b7c7d543-a588-4369-8130-4da10eeb2e27-4B4E741D-1455-48B5-BE96-A0F14BCFE452.JPG",
      "/images/legacy/c90cc4ed-05e6-4925-a9d1-fd88939dea18-IMG_5009.jpg",
      "/images/legacy/a9883c6e-7d3e-4ecc-973d-69cdf11eb7a6-IMG_4960.jpg",
      "/images/legacy/890a7e85-bfb9-4a93-97d4-fc59c58399f6-IMG_4739.jpg",
    ],
    description: { de: "Ausbau eines ehemaligen Büroraumes zu einem Späti mit Verkaufsfläche, Küchenzeile und Ladentresen.", en: "Conversion of a former office into a Späti, a Berlin corner shop, with a sales floor, kitchenette and shop counter." },
    meta: { label: { de: "Fläche", en: "Area" }, value: { de: "40 m²", en: "40 m²" } },
  },
  {
    slug: "zirkulaere-kueche",
    title: { de: "Zirkuläre Küche", en: "Circular Kitchen" },
    type: { de: "Umbau", en: "Refit" },
    image: "/images/legacy/14e045c5-7285-4555-bb1a-64458c206d99-IMG_0271.JPG",
    gallery: [
      "/images/legacy/14e045c5-7285-4555-bb1a-64458c206d99-IMG_0271.JPG",
      "/images/legacy/6b4f964e-2e9e-4e9c-8a78-7cf6b4cbdf06-IMG_0067.JPG",
      "/images/legacy/f0272cfb-6507-493d-a02a-2f33af1c9f6c-IMG_0190.JPG",
      "/images/legacy/baec1fbf-7a22-4db2-8ee2-659a53e3a51c-IMG_0259.JPG",
    ],
    description: { de: "Aus einer alten Küche aus Pressspan wurde mit neuen Holzkanten, Holzgriffen und frischem Linoleumbelag ein modernes, individuelles Schmuckstück. Alle Materialien hatten bereits ein Leben im Kreislauf.", en: "New timber edges, wooden handles and fresh linoleum turned an old particle-board kitchen into a modern, one-of-a-kind piece. Every material used had already had a previous life." },
  },
  {
    slug: "community-kitchen",
    title: { de: shy("Commu|nity-Kitchen"), en: "Community Kitchen" },
    type: { de: "Innenausbau", en: "Interior fit-out" },
    image: "/images/legacy/1347b3e1-7029-4047-bf1f-27b33109cd1e-IMG_4743.jpg",
    gallery: [
      "/images/legacy/1347b3e1-7029-4047-bf1f-27b33109cd1e-IMG_4743.jpg",
      "/images/legacy/bdad6709-7c60-42a9-8941-1da5d039f0b4-IMG_2498.jpg",
      "/images/legacy/4d8310a8-67b5-4763-a514-79e656115202-IMG_2155.jpg",
      "/images/legacy/886b4404-1a71-4ed4-ab9f-778ec5e3404f-IMG_3796.JPG",
      "/images/legacy/774b1cc8-5686-44e9-a5b9-cfc1df72a484-IMG_3980.jpg",
    ],
    description: { de: "Ausbau einer leeren Lagerbox zu einer großzügigen Community-Küche mit drei separaten Kochinseln, einer langen Küchenzeile und einem offenen Essbereich.", en: "An empty storage unit turned into a generous community kitchen with three separate cooking islands, a long kitchen run and an open dining area." },
    meta: { label: { de: "Fläche", en: "Area" }, value: { de: "200 m²", en: "200 m²" } },
  },
  {
    slug: "eingangsbereich",
    title: { de: shy("Eingangs|bereich"), en: "Entrance Area" },
    type: { de: "Barrierefreiheit & Möblierung", en: "Accessibility & furniture" },
    image: "/images/legacy/e8861862-d5be-4f8b-9bfb-1f99cc47d1a8-IMG_2280.jpg",
    gallery: [
      "/images/legacy/e8861862-d5be-4f8b-9bfb-1f99cc47d1a8-IMG_2280.jpg",
      "/images/legacy/06f1ad75-048b-4812-b378-2082b7e3710d-IMG_2514.jpg",
      "/images/legacy/7ad874af-c21e-4fd5-819e-b080c8a98b40-IMG_2980-2.jpg",
      "/images/legacy/5d264581-4e56-4e55-8bb6-630bc652bc9b-IMG_2994-2.jpg",
      "/images/legacy/4279ef01-f54c-45de-ae33-f08889d49ec8-IMG_2661.jpg",
      "/images/legacy/95f639d2-73e3-4df1-b31a-2de4c6939732-IMG_2555.jpg",
      "/images/legacy/89271186-7421-4775-9864-d6530aaaa033-IMG_2554.jpg",
      "/images/legacy/be97c4f9-70d9-42a1-9c00-6d7e1c4f6db0-IMG_2533.jpg",
      "/images/legacy/cb04b796-af28-416e-bc64-2fa89b02d89b-1058f983-88a7-4501-a9ce-abb3af2e0b9d.JPG",
    ],
    description: { de: "Bau einer Rampe zur barrierefreien Erschließung des Haupteinganges, einer Sitztreppe, zweier Eingangs-Totems sowie kleiner Sitzhocker und Tische.", en: "A ramp for step-free access to the main entrance, seating steps, two entrance totems, and small stools and tables." },
  },
  {
    slug: "copyshop-regal",
    title: { de: "Copyshop-Regal", en: "Copy Shop Shelf" },
    type: { de: "Sonderanfertigung", en: "Custom build" },
    image: "/images/legacy/b55848e2-1ca7-456e-81f1-fceb42f4f025-IMG_4858.jpg",
    gallery: [
      "/images/legacy/b55848e2-1ca7-456e-81f1-fceb42f4f025-IMG_4858.jpg",
      "/images/legacy/60f44b0f-a980-4e63-a6ce-6726cb6d282a-IMG_4848.jpg",
    ],
    description: { de: "Geschwungenes Regal im Copyshop der .GUT-Community.", en: "A curved shelf for the copy shop of the .GUT community." },
    meta: { label: { de: "Größe", en: "Size" }, value: { de: "3,10 m × 2,40 m", en: "3.10 m × 2.40 m" } },
  },
  {
    slug: "grossraumbuero",
    title: { de: shy("Groß|raum|büro Wand- und Decken-Ab|koffe|rung"), en: "Open-Plan Office Wall and Ceiling Bulkheads" },
    type: { de: "Büroausbau", en: "Office fit-out" },
    image: "/images/legacy/cda63897-663e-4c0d-8110-5d83d62ac6c5-IMG_0093.jpg",
    gallery: [
      "/images/legacy/cda63897-663e-4c0d-8110-5d83d62ac6c5-IMG_0093.jpg",
      "/images/legacy/e589f945-a882-4c7f-bbeb-c0df98f2277b-IMG_0091.jpg",
      "/images/legacy/5c56d5f0-fab5-4a3a-88ed-ea014e1734dc-IMG_0066.jpg",
    ],
    description: { de: "Umbau kleiner, geschlossener Büroräume zu offenen Großraumbüros mit Abkofferungen zur abgehängten Flurdecke.", en: "Small, closed-off offices converted into open-plan workspaces, with bulkheads boxing in the transition to the suspended corridor ceiling." },
    meta: { label: { de: "Fläche", en: "Area" }, value: { de: "2.000 m²", en: "2,000 m²" } },
  },
  {
    slug: "buero-sitzbank",
    title: { de: "Büro Sitzbank", en: "Office Bench" },
    type: { de: "Maßgefertigte Möbel", en: "Custom furniture" },
    image: "/images/legacy/138518af-61d9-4703-93b8-4e30e3aaa51d-IMG_0694.jpg",
    gallery: [
      "/images/legacy/138518af-61d9-4703-93b8-4e30e3aaa51d-IMG_0694.jpg",
      "/images/legacy/90129ec7-9a82-49d4-b6b1-ad9f6e54f79b-IMG_0691.jpg",
      "/images/legacy/9c1ff907-a517-4c3f-ae84-3da65df877fc-IMG_0374.jpg",
      "/images/legacy/03d3f420-9e9b-41c6-81fa-efb38f2ac4c7-IMG_0679.jpg",
    ],
    description: { de: "Bau einladender Sitzmöbel als sanfter Übergang zwischen offenem Bürospace und Flurfläche.", en: "Inviting seating that forms a gentle transition between the open office and the corridor." },
    meta: { label: { de: "Größe", en: "Size" }, value: { de: "2,70 m × 1,10 m", en: "2.70 m × 1.10 m" } },
  },
  {
    slug: "umbau-gartenlaube",
    title: { de: shy("Umbau Garten|laube"), en: "Garden House Conversion" },
    type: { de: "Wohnraum", en: "Living space" },
    image: "/images/legacy/c4654eee-825c-4fbe-afe9-2b659714fec5-7E131B63-4639-4A12-9B60-EE29DCF57F24.JPG",
    gallery: [
      "/images/legacy/c4654eee-825c-4fbe-afe9-2b659714fec5-7E131B63-4639-4A12-9B60-EE29DCF57F24.JPG",
      "/images/legacy/76c750a3-6789-4b4f-acd9-f906a0233e23-064AEEAB-7109-4E62-9E92-19FD5ACD1D1D.JPG",
      "/images/legacy/34d09978-a734-4e1f-9c64-eba326c8ddb5-IMG_2467.jpg",
      "/images/legacy/9e8087f2-71ca-41ac-a967-e46c56cbff2d-IMG_2569.JPG",
      "/images/legacy/fbbc71e5-bae9-4fc5-811d-a02eb9e4026a-IMG_1576.jpg",
      "/images/legacy/e366889a-1526-4aed-85f5-cbe5b77eeae3-IMG_2271.jpg",
      "/images/legacy/cf9e3460-8949-4d52-a960-252a8afd8a06-IMG_2256.jpg",
    ],
    description: { de: "Umbau einer kleinen Gartenlaube zur optimalen Stauraumnutzung. Die vorhandene Küche wurde weiterentwickelt und zwei separate Schlafnischen im gemeinsamen Wohnzimmer geschaffen.", en: "A small garden house reworked to make the most of its storage. The existing kitchen was developed further, and two separate sleeping nooks were created in the shared living room." },
    meta: { label: { de: "Fläche", en: "Area" }, value: { de: "24 m²", en: "24 m²" } },
  },
];

// Newest first: Lisa's projects lead, then the earlier ones.
export const projects: Project[] = [...recentProjects, ...earlierProjects];

export const projectBySlug: Record<string, Project | undefined> = Object.fromEntries(projects.map((project) => [project.slug, project]));
