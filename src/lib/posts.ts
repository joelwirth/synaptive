import rigaLogo from "@/assets/riga26-logo.png";
import rigaMap from "@/assets/riga26-map.webp";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // human-readable
  isoDate: string; // ISO for sitemap lastmod & schema
  category: string;
  href: `/blog/${string}`;
  image?: string;
  imageFit?: "cover" | "contain";
};

/**
 * Single source of truth for blog posts.
 * Add a new entry here → it appears in /blog and /sitemap.xml automatically.
 * Only entries with `href` are linked (published).
 */
export const posts: BlogPost[] = [
  {
    slug: "riga26",
    title: "Synaptive an der Riga26 in Uzwil am Stand B8 – mit Eröffnungsvideo",
    excerpt:
      "Wir sind vom 28.–31. Mai 2026 an der Riga26 in Uzwil und haben das offizielle Eröffnungsvideo der Messe produziert.",
    date: "20. Mai 2026",
    isoDate: "2026-05-20",
    category: "Event",
    href: "/blog/riga26",
    image: rigaLogo,
    imageFit: "contain",
  },
  {
    slug: "parkplatz-riga26",
    title: "Parkplatz Riga26 Uzwil: Einfahrt, Anfahrt & Google-Maps-Link",
    excerpt:
      "Der Parkplatz der Riga26 in Uzwil ist über Google schwer zu finden. Hier sind Lageplan, Koordinaten und ein direkter Maps-Link zur Einfahrt.",
    date: "21. Mai 2026",
    isoDate: "2026-05-21",
    category: "Anfahrt",
    href: "/blog/parkplatz-riga26",
    image: rigaMap,
    imageFit: "cover",
  },
];
