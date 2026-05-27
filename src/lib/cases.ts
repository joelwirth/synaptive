import caseHero from "@/assets/case-hero.jpg";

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
};

export const cases: CaseStudy[] = [
  {
    slug: "moehl",
    client: "MÖHL",
    title: "MÖHL – Eine Marke mit Tradition und",
    titleAccent: "Vision.",
    intro:
      "Eine visuelle Identität und Kampagne, die das Erbe würdigt und gleichzeitig selbstbewusst in die Zukunft blickt.",
    services: "Foto, Video, Branding-Kampagne",
    year: "2024",
    heroImage: caseHero,
    challenge:
      "Möhl ist ein Schweizer Unternehmen mit über 125 Jahren Geschichte. Unsere Aufgabe war es, den Markenauftritt zu modernisieren und gleichzeitig die Wurzeln und Authentizität zu bewahren.",
    solution:
      "Wir haben ein visuelles Konzept entwickelt, das natürliche Elemente, authentische Momente und eine moderne Bildsprache verbindet – um die Relevanz der Marke zu stärken.",
    gallery: [
      { src: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800&q=80", alt: "Äpfel Nahaufnahme" },
      { src: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=800&q=80", alt: "Hände mit Äpfeln" },
      { src: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?w=800&q=80", alt: "Obstgarten im Sonnenuntergang" },
    ],
    resultTitle: "Ein starker Markenauftritt über",
    resultAccent: "alle Kanäle.",
    resultBullets: [
      "Konsistente visuelle Identität",
      "Emotionales Storytelling",
      "Stärkere Markenbindung",
      "Höhere Markenbekanntheit",
    ],
    resultImage: caseHero,
    quote:
      "Synaptive hat unsere Geschichte verstanden und in Visuals übersetzt, die unsere Marke wirklich repräsentieren.",
    quoteAuthor: "Sandro Möhl, CEO Möhl",
    bts: [
      { src: "https://images.unsplash.com/photo-1518930259200-3e5b8f0d9514?w=600&q=80", alt: "BTS Kamera" },
      { src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&q=80", alt: "BTS Team" },
      { src: "https://images.unsplash.com/photo-1517603516294-4b289d12d49a?w=600&q=80", alt: "BTS Shoot" },
      { src: "https://images.unsplash.com/photo-1610397962076-02407a169a82?w=600&q=80", alt: "BTS Äpfel" },
    ],
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
