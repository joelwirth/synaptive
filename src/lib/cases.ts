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
  credits?: CreditGroup[];
};

export const cases: CaseStudy[] = [
  {
    slug: "laderach",
    client: "LÄDERACH",
    title: "LÄDERACH – Ramadan",
    titleAccent: "Mubarak.",
    intro:
      "Internationale Ramadan-Kampagne für Läderach – hochwertige Foto- und Video-Assets für Franchise-Partner in den Emiraten, der Türkei, Indonesien, UK und Nordamerika.",
    services: "Foto, Video, Kampagne",
    year: "2025",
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
      "Cineastischer Kurzfilm für die Dampfbahn Furka-Bergstrecke – eine emotionale Reise durch die Schweizer Alpen, die Nostalgie, Landschaft und Technik zu einem zeitlosen Erlebnis verbindet.",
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
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
