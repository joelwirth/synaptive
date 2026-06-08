import laderachHero from "@/assets/laderach-hero.webp";
import laderachSticksHands from "@/assets/laderach-sticks-hands.webp";
import laderachPralineMoon from "@/assets/laderach-praline-moon.webp";
import laderachHalfmoonFlat from "@/assets/laderach-halfmoon-flat.webp";
import laderachHalfmoonHands from "@/assets/laderach-halfmoon-hands.webp";
import laderachOctagonFlat from "@/assets/laderach-octagon-flat.webp";
import laderachOctagonHands from "@/assets/laderach-octagon-hands.webp";

import dfbViaduct from "@/assets/dfb-viaduct.webp";
import dfbConductorPortrait from "@/assets/dfb-conductor-portrait.webp";
import dfbPlatform from "@/assets/dfb-platform.webp";
import dfbPressureGauges from "@/assets/dfb-pressure-gauges.webp";
import dfbEngineerCabin from "@/assets/dfb-engineer-cabin.webp";
import dfbDining from "@/assets/dfb-dining.webp";
import dfbConductorTicket from "@/assets/dfb-conductor-ticket.webp";
import dfbWindowNight from "@/assets/dfb-window-night.webp";
import dfbPortraitWoman from "@/assets/dfb-portrait-woman.webp";
import dfbMountainPass from "@/assets/dfb-mountain-pass.webp";
import dfbConductorHat from "@/assets/dfb-conductor-hat.webp";
import dfbValleyTrain from "@/assets/dfb-valley-train.webp";
import dfbWomanDoorway from "@/assets/dfb-woman-doorway.webp";

import buhlerSpread1 from "@/assets/buhler-spread-1.webp";
import buhlerSpread2 from "@/assets/buhler-spread-2.webp";
import buhlerSpread3 from "@/assets/buhler-spread-3.webp";
import buhlerSpread4 from "@/assets/buhler-spread-4.webp";
import buhlerHero from "@/assets/buhler-hero.webp";
const buhlerMagazineMock = "/buhler-magazine-final.jpg";

import rigaPlaceholder from "@/assets/riga26-placeholder.svg";
import rigaMap from "@/assets/riga26-new-map.webp";
import rigaHeroAsset from "@/assets/riga26-hero.webp.asset.json";
import rigaLandscape from "@/assets/riga-landscape.webp";
import rigaStill7 from "@/assets/riga26-still-7.webp.asset.json";
import rigaStill10 from "@/assets/riga26-still-10.webp.asset.json";
import rigaStill11 from "@/assets/riga26-still-11.webp.asset.json";
import rigaStill15 from "@/assets/riga26-still-15.webp.asset.json";
import rigaStill16 from "@/assets/riga26-still-16.webp.asset.json";
import rigaStill17 from "@/assets/riga26-still-17.webp.asset.json";
import rigaStill19 from "@/assets/riga26-still-19.webp.asset.json";
import rigaStill20 from "@/assets/riga26-still-20.webp.asset.json";
import rigaStill2 from "@/assets/riga26-still-2.webp.asset.json";
import rigaStill118 from "@/assets/riga26-still-118.webp.asset.json";
const rigaHero = rigaHeroAsset.url;

export type CreditGroup = {
  title: string;
  entries: { role?: string; name: string }[];
};

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  titleAccent: string;
  intro: string;
  services: string;
  year: string;
  heroImage: string;
  challenge: string;
  solution: string;
  gallery: { src: string; alt: string }[];
  resultTitle: string;
  resultAccent: string;
  resultBullets: string[];
  resultImage: string;
  quote: string;
  quoteAuthor: string;
  bts: { src: string; alt: string }[];
  videos?: { src: string; alt: string }[];
  website?: { label: string; href: string };
  links?: { label: string; href: string }[];
  credits?: CreditGroup[];
};

export const cases: CaseStudy[] = [
  {
    slug: "riga26-imagefilm",
    client: "GV Uzwil, GV Oberbüren, AGV Uzwil",
    title: "Riga26 – Gewerbe-",
    titleAccent: "Imagefilm.",
    intro:
      "Offizielles Eröffnungsvideo der riga26 in Uzwil und langlebiger Imagefilm der GV Uzwil, GV Oberbüren sowie der AGV Uzwil – cineastisch erzählt, mit Fokus auf Menschen, Handwerk und Industrie der Region.",
    services: "Director, DoP, Edit, Score",
    year: "2026",
    heroImage: rigaHero,
    challenge:
      "Zur Eröffnung der riga26 – der Regionalen Industrie- und Gewerbeausstellung 2026 in Uzwil – galt es, einen Imagefilm zu schaffen, der die Vielfalt, das Können und den Charakter der Region in wenigen Minuten emotional erlebbar macht. Der Film sollte am Eröffnungstag auf grosser Leinwand wirken – und darüber hinaus den beteiligten Verbänden (GV Uzwil, GV Oberbüren, AGV Uzwil) als langfristig einsetzbares Imagevideo der Region dienen.",
    solution:
      "Wir entwickelten ein cineastisches Storytelling-Konzept, das die Menschen und Betriebe der Region in den Mittelpunkt stellt. Ruhige, präzise komponierte Bilder treffen auf authentische Momente aus Werkstatt, Produktion, Handwerk und Alltag – ergänzt um historische Aufnahmen der Vereinigung für Kulturgut Uzwil und der Gemeinde Uzwil. So entsteht ein zeitloses Porträt einer lebendigen Wirtschaftsregion, das über die riga26 hinaus als Imagefilm der GV Uzwil, GV Oberbüren und AGV Uzwil weiterlebt.",
    gallery: [
      { src: rigaStill19.url, alt: "Riga26 Imagefilm – Luftaufnahme Industriegebiet Uzwil bei Tag" },
      { src: rigaStill7.url, alt: "Riga26 Imagefilm – Schreiner an der Kreissäge im Werkstatt" },
      { src: rigaStill16.url, alt: "Riga26 Imagefilm – Portrait Unternehmer im Interview" },
    ],
    resultTitle: "Ein emotionales Porträt der",
    resultAccent: "Gewerberegion.",
    resultBullets: [
      "Offizielles Eröffnungsvideo der riga26 in Uzwil",
      "Premiere vor geladenem Publikum am Eröffnungstag",
      "Langfristiger Imagefilm der GV Uzwil, GV Oberbüren und AGV Uzwil",
      "Cineastische Bildsprache mit Fokus auf Menschen, Handwerk und Industrie",
      "Einsatz auf Social Media, Websites der Verbände und in der Messekommunikation",
    ],
    resultImage: rigaLandscape,
    quote:
      "Die Gewerberegion Uzwil & Oberbüren steht für Unternehmertum, Innovation, Vielfalt und starke regionale Zusammenarbeit – vom traditionellen Handwerk bis zu modernen Industriebetrieben.",
    quoteAuthor: "GV Uzwil, GV Oberbüren, AGV Uzwil",
    bts: [
      { src: rigaStill10.url, alt: "Riga26 Imagefilm – Klavierbauerin bei der Arbeit am Instrument" },
      { src: rigaStill11.url, alt: "Riga26 Imagefilm – Detailaufnahme Hände beim Klavierstimmen" },
      { src: rigaStill15.url, alt: "Riga26 Imagefilm – Bühler-Mitarbeiter an Produktionsanlage" },
      { src: rigaStill17.url, alt: "Riga26 Imagefilm – Industriehalle mit Bediener an Maschine" },
      { src: rigaStill20.url, alt: "Riga26 Imagefilm – Luftaufnahme Uzwil mit Alpenpanorama" },
      { src: rigaStill2.url, alt: "Riga26 Imagefilm – Historische Aufnahme Werkstatt Uzwil" },
      { src: rigaMap, alt: "Riga26 – Lageplan Messegelände Uzwil" },
      { src: rigaStill118.url, alt: "Riga26 Imagefilm – Chocolatier bei der Arbeit mit Schoggi-Masse" },
    ],
    links: [
      { label: "Zum Blogbeitrag", href: "/blog/riga26" },
      { label: "Gewerbeverein Uzwil", href: "https://www.gewerbeverein-uzwil.ch" },
      { label: "GV Oberbüren", href: "https://www.gv-oberbueren.ch" },
      { label: "AGV Uzwil", href: "https://www.agv-uzwil.ch" },
    ],
    credits: [
      {
        title: "Produktion",
        entries: [
          { role: "Director / DoP / Edit", name: "Fabio Reichmuth · Synaptive" },
        ],
      },
      {
        title: "Musik",
        entries: [{ name: "D'Amore Film Music Productions" }],
      },
      {
        title: "Historische Aufnahmen",
        entries: [
          { name: "Vereinigung für Kulturgut Uzwil" },
          { name: "Gemeinde Uzwil" },
        ],
      },
    ],
  },
  {
    slug: "laderach",
    client: "LÄDERACH",
    title: "LÄDERACH – Ramadan",
    titleAccent: "Mubarak.",
    intro:
      "Internationale Ramadan-Kampagne für Läderach mit Foto- und Video-Assets für Franchise-Partner in fünf Regionen weltweit.",
    services: "Foto, Video, Kampagne",
    year: "2026",
    heroImage: laderachHero,
    challenge:
      "Im Rahmen der internationalen Ramadan-Kampagne von Läderach galt es, hochwertige Foto- und Video-Assets für Franchise-Partner in den Regionen Emirate, Türkei, Indonesien, United Kingdom sowie Nordamerika zu realisieren – konsequent ausgerichtet auf die Premium-Positionierung der Marke.",
    solution:
      "Wir führten die bestehende Bildsprache präzise weiter und stärkten sie in Qualität und zeitgemässer Ausrichtung. Produktaufnahmen wurden mit subtilen, menschlichen Elementen ergänzt, die das Teilen und Schenken während Ramadan atmosphärisch aufgreifen – in einer warmen, intimen Lichtstimmung nach Sonnenuntergang.",
    gallery: [
      { src: laderachHalfmoonFlat, alt: "Läderach Halfmoon Box – Pralinen Selection" },
      { src: laderachOctagonFlat, alt: "Läderach Velvet Octagon Box – 49pc Pralinen" },
      { src: laderachPralineMoon, alt: "Läderach Praline mit Ramadan-Mond-Motiv" },
    ],
    resultTitle: "Eine Bildwelt mit ruhiger Eleganz und",
    resultAccent: "zeitloser Tiefe.",
    resultBullets: [
      "Konsequente Weiterführung der Premium-Bildsprache",
      "Foto- und Video-Assets für 5 internationale Regionen",
      "Warme, intime Lichtstimmung nach Sonnenuntergang",
      "Atmosphärisches Storytelling rund um Teilen und Schenken",
    ],
    resultImage: laderachHalfmoonHands,
    quote:
      "Seit jeher steht Läderach für handwerkliche Perfektion, hochwertige Zutaten und Schweizer Chocolatierskunst auf höchstem Niveau.",
    quoteAuthor: "Läderach – laderach.com",
    bts: [
      { src: laderachSticksHands, alt: "Frisch Schoggi Sticks Selection" },
      { src: laderachOctagonHands, alt: "Velvet Octagon Box wird geöffnet" },
    ],
    videos: [
      { src: "/videos/laderach-octagon.mp4", alt: "Velvet Octagon Box – 49pc Pralinen" },
      { src: "/videos/laderach-halfmoon.mp4", alt: "Halfmoon Box – 26pc Pralinen" },
      { src: "/videos/laderach-sticks.mp4", alt: "Frisch Schoggi Sticks Selection" },
    ],
  },
  {
    slug: "dfb",
    client: "DFB",
    title: "DFB – Kampagnen",
    titleAccent: "Film.",
    intro:
      "Cineastischer Kurzfilm für die Dampfbahn Furka-Bergstrecke – eine emotionale Reise durch die Schweizer Alpen voller Nostalgie und Technik.",
    services: "Director, DoP, Edit, Kampagne",
    year: "2026",
    heroImage: dfbViaduct,
    challenge:
      "Im Rahmen einer schweizweiten Kampagne für die Dampfbahn Furka-Bergstrecke galt es, die historische Bahn nicht nur als Eisenbahn, sondern als zeitloses Erlebnis voller Atmosphäre, Begegnungen und Geschichten zu inszenieren – mit einer modernen Bildsprache, die die Faszination der Dampftechnik ehrt.",
    solution:
      "Entstanden ist ein cineastischer Kurzfilm sowie ein umfangreiches Asset-Paket für TV- und Radiospots, Social Media und die Passenger Screens der Schweizerischen Südostbahn (SOB). Ruhige, filmische Aufnahmen treffen auf authentische Momente, eindrucksvolle Landschaften und die besondere Stimmung der Furka-Bergstrecke.",
    gallery: [
      { src: dfbConductorPortrait, alt: "DFB Schaffner am Wagen" },
      { src: dfbEngineerCabin, alt: "Lokführer im Führerstand" },
      { src: dfbPlatform, alt: "Dampflok im Bahnhof an der Furka" },
    ],
    resultTitle: "Eine cineastische Reise durch Nostalgie,",
    resultAccent: "Landschaft und Technik.",
    resultBullets: [
      "Schweizweite Kampagne mit Kurzfilm als Herzstück",
      "Assets für TV, Radio, Social Media und Passenger Screens der Schweizerischen Südostbahn (SOB)",
      "Cineastische Bildsprache trifft historische Dampftechnik",
      "Eigens komponierter Original Score »Furka«",
    ],
    resultImage: dfbMountainPass,
    quote:
      "Seit Jahrzehnten steht die Dampfbahn Furka-Bergstrecke für gelebte Eisenbahngeschichte, Freiwilligenarbeit und eines der eindrucksvollsten Bahnerlebnisse der Schweizer Alpen.",
    quoteAuthor: "Dampfbahn Furka-Bergstrecke – dfb.ch",
    bts: [
      { src: dfbPressureGauges, alt: "Manometer im Führerstand der Dampflok" },
      { src: dfbDining, alt: "Passagiere beim Dinner im historischen Wagen" },
      { src: dfbConductorTicket, alt: "Schaffner kontrolliert ein Ticket" },
      { src: dfbWindowNight, alt: "Blick aus dem Wagenfenster bei Nacht" },
      { src: dfbPortraitWoman, alt: "Portrait einer Passagierin im Wagen" },
      { src: dfbMountainPass, alt: "Dampfzug auf der Furka-Bergstrecke" },
      { src: dfbConductorHat, alt: "Schaffner grüsst mit Mütze im historischen Wagen" },
      { src: dfbValleyTrain, alt: "Dampfzug im Furkatal mit Viadukt" },
      { src: dfbWomanDoorway, alt: "Passagierin im Türrahmen des historischen Wagens" },
    ],
    website: { label: "www.dfb.ch", href: "https://www.dfb.ch" },
    credits: [
      {
        title: "Crew",
        entries: [
          { role: "Director / DoP / Editor", name: "Fabio Reichmuth" },
          { role: "1st Assistant Camera", name: "Oliver Pailer" },
          { role: "Drone Unit / Gaffer", name: "Marcel Binder" },
          { role: "Drone Unit / Assistant Director", name: "Joel Wirth" },
          { role: "B-Camera Operator", name: "Elias Bamert" },
          { role: "C-Camera Operator", name: "Livio Karrer" },
          { role: "Set Assistant", name: "Sandro Habicher" },
          { role: "Production Assistants", name: "Adrian Reichmuth, Maria Reichmuth" },
        ],
      },
      {
        title: "Cast",
        entries: [
          { name: "Yasemin Arifoska" },
          { name: "Andreas Daratos" },
          { name: "Ezra Pirk" },
          { name: "Laura Erne" },
          { name: "Jaqueline Blume" },
          { name: "Jennice Wirth" },
          { name: "Lilly Erne" },
          { name: "Carlo Fuso" },
          { name: "Addissa Teresa Locher" },
          { name: "Daniel Scheidegger" },
          { name: "Martin Allemann" },
        ],
      },
      {
        title: "Original Score »Furka«",
        entries: [
          { name: "Michele D'Amore" },
          { name: "D'AMORE FILM MUSIC PRODUCTIONS" },
        ],
      },
      {
        title: "Equipment & Support",
        entries: [
          { name: "OCTAMAS rental" },
          { name: "Cinelight GmbH" },
          { name: "LSTS Light & Sound Technik GmbH" },
          { name: "Blickwerk GmbH" },
        ],
      },
    ],
  },
  {
    slug: "buhler",
    client: "Bühler Group",
    title: "Bühler Group – Oat Mill",
    titleAccent: "Finland.",
    intro:
      "Stimmungsvolle Fotoaufnahmen der modernsten Hafermühle Finnlands für das Bühler-Magazin – entstanden auf einer eigens unternommenen Reise nach Rauma.",
    services: "Fotografie, Reportage, Editorial",
    year: "2024",
    heroImage: buhlerHero,
    challenge:
      "Für einen Artikel des Bühler-Magazins galt es, die modernste Hafermühle Finnlands in stimmungsvollen Bildern festzuhalten – ein markantes Industriegebäude im Hafen von Rauma, kombiniert mit technischen Details und Portraits der beteiligten Personen vor Ort.",
    solution:
      "Im Rahmen einer eigens dafür unternommenen Reise nach Rauma entstanden Aufnahmen, die das industrielle Umfeld, feine technische Details sowie die Menschen hinter dem Projekt zu einer kohärenten Bildstrecke verbinden. Die Bilder kamen in der redaktionellen und visuellen Kommunikation von Bühler zum Einsatz.",
    gallery: [
      { src: buhlerSpread1, alt: "Bühler Diagram Magazin – A Towering Transformation Spread" },
      { src: buhlerSpread2, alt: "Bühler Diagram Magazin – Kiln und Team Spread" },
      { src: buhlerSpread3, alt: "Bühler Diagram Magazin – Portrait und Anlagen Spread" },
    ],
    resultTitle: "Eine editoriale Bildstrecke mit",
    resultAccent: "industrieller Tiefe.",
    resultBullets: [
      "Reportage-Shooting vor Ort in Rauma, Finnland",
      "Industriearchitektur, technische Details und Portraits",
      "Veröffentlichung im Bühler-Magazin »Diagram« #190",
      "Einsatz in redaktioneller und visueller Unternehmenskommunikation",
    ],
    resultImage: buhlerMagazineMock,
    quote:
      "Die Bühler Group ist ein multinationaler Schweizer Maschinen- und Anlagenbauer, bekannt für Anlagen und Dienstleistungen rund um die Verarbeitung von Lebensmitteln und die Herstellung fortschrittlicher Materialien.",
    quoteAuthor: "Bühler Group – buhlergroup.com",
    bts: [
      { src: buhlerSpread1, alt: "Magazin-Spread 1 – A Towering Transformation" },
      { src: buhlerSpread2, alt: "Magazin-Spread 2 – Kiln und Team" },
      { src: buhlerSpread3, alt: "Magazin-Spread 3 – Portrait und Bühler-Huller" },
      { src: buhlerSpread4, alt: "Magazin-Spread 4 – Schlussportrait und Bühler-Anzeige" },
    ],
    links: [
      {
        label: "Link zum Artikel",
        href: "https://www.buhlergroup.com/global/en/stories/inspiration-hub/oat-mill-finland.html",
      },
      { label: "www.buhlergroup.com", href: "https://www.buhlergroup.com" },
      { label: "www.oatmillfinland.fi", href: "https://www.oatmillfinland.fi" },
    ],
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
