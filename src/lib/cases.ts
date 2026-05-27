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
    title: "MÖHL – A brand with tradition and",
    titleAccent: "vision.",
    intro:
      "A visual identity and campaign that honours heritage while looking confidently to the future.",
    services: "Photo, Video, Branding Campaign",
    year: "2024",
    heroImage: caseHero,
    challenge:
      "Möhl is a Swiss company with over 125 years of history. Our task was to modernize their brand presence while keeping their roots and authenticity intact.",
    solution:
      "We developed a visual concept that combines natural elements, authentic moments and a modern visual language to strengthen the brand's relevance.",
    gallery: [
      { src: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800&q=80", alt: "Apples close-up" },
      { src: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=800&q=80", alt: "Hands holding apples" },
      { src: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?w=800&q=80", alt: "Orchard at sunset" },
    ],
    resultTitle: "A strong brand presence across",
    resultAccent: "all channels.",
    resultBullets: [
      "Consistent visual identity",
      "Emotional storytelling",
      "Stronger brand connection",
      "Increase in brand awareness",
    ],
    resultImage: caseHero,
    quote:
      "Synaptive understood our story and turned it into visuals that truly represent our brand.",
    quoteAuthor: "Sandro Möhl, CEO Möhl",
    bts: [
      { src: "https://images.unsplash.com/photo-1518930259200-3e5b8f0d9514?w=600&q=80", alt: "BTS camera" },
      { src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&q=80", alt: "BTS crew" },
      { src: "https://images.unsplash.com/photo-1517603516294-4b289d12d49a?w=600&q=80", alt: "BTS shoot" },
      { src: "https://images.unsplash.com/photo-1610397962076-02407a169a82?w=600&q=80", alt: "BTS apples" },
    ],
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
