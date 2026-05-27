import laderachHero from "@/assets/laderach-hero.webp";
import laderachSticksHands from "@/assets/laderach-sticks-hands.webp";
import laderachPralineMoon from "@/assets/laderach-praline-moon.webp";
import laderachHalfmoonFlat from "@/assets/laderach-halfmoon-flat.webp";
import laderachHalfmoonHands from "@/assets/laderach-halfmoon-hands.webp";
import laderachOctagonFlat from "@/assets/laderach-octagon-flat.webp";
import laderachOctagonHands from "@/assets/laderach-octagon-hands.webp";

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
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
