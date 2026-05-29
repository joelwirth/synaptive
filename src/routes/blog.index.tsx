import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import rigaLogo from "@/assets/riga26-logo.png";
import rigaMap from "@/assets/riga26-map.webp";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Synaptive" },
      {
        name: "description",
        content:
          "Einblicke, Insights und Geschichten aus unserer Arbeit mit Foto, Video, Web und Kommunikation.",
      },
      { property: "og:title", content: "Blog — Synaptive" },
      {
        property: "og:description",
        content:
          "Einblicke, Insights und Geschichten aus unserer Arbeit.",
      },
    ],
  }),
  component: BlogPage,
});

const posts = [
  {
    slug: "riga26",
    title: "Synaptive an der Riga26 in Uzwil am Stand B8 – mit Eröffnungsvideo",
    excerpt:
      "Wir sind vom 28.–31. Mai 2026 an der Riga26 in Uzwil und haben das offizielle Eröffnungsvideo der Messe produziert.",
    date: "20. Mai 2026",
    category: "Event",
    href: "/blog/riga26",
    image: rigaLogo,
  },
  {
    slug: "parkplatz-riga26",
    title: "Parkplatz Riga26 Uzwil: Einfahrt, Anfahrt & Google-Maps-Link",
    excerpt:
      "Der Parkplatz der Riga26 in Uzwil ist über Google schwer zu finden. Hier sind Lageplan, Koordinaten und ein direkter Maps-Link zur Einfahrt.",
    date: "21. Mai 2026",
    category: "Anfahrt",
    href: "/blog/parkplatz-riga26",
    image: rigaMap,
  },
  {
    slug: "visual-storytelling-2026",
    title: "Visual Storytelling im Jahr 2026",
    excerpt:
      "Wie sich Bildsprache und Bewegtbild verändert haben – und worauf es heute wirklich ankommt.",
    date: "12. Mai 2026",
    category: "Insights",
  },
  {
    slug: "branding-mittelstand",
    title: "Branding für den Mittelstand",
    excerpt:
      "Warum starke Marken kein Luxus für Konzerne sind, sondern ein Hebel für jedes Unternehmen.",
    date: "28. April 2026",
    category: "Branding",
  },
  {
    slug: "behind-the-scenes-case",
    title: "Behind the Scenes: Unser neuester Case",
    excerpt:
      "Ein Blick hinter die Kulissen eines Projekts – vom ersten Briefing bis zum finalen Cut.",
    date: "10. April 2026",
    category: "Production",
  },
];

function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.2em] text-primary">
              Blog
            </span>
            <h1 className="mt-4 text-5xl md:text-7xl font-light tracking-tight">
              Gedanken, Stories &{" "}
              <span className="text-primary">Insights</span>
            </h1>
            <p className="mt-6 text-lg text-foreground/70 max-w-2xl">
              Was uns bewegt, beschäftigt und inspiriert. Aus unserem Studio –
              für dich.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => {
              const inner = (
                <>
                  <div className={`aspect-[16/10] relative overflow-hidden ${p.slug === "parkplatz-riga26" ? "bg-muted" : "bg-white"}`}>
                    {"image" in p && p.image ? (
                      <img
                        src={p.image as string}
                        alt={p.title}
                        className={`absolute inset-0 w-full h-full ${p.slug === "parkplatz-riga26" ? "object-cover" : "object-contain p-6"}`}
                      />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-primary/20 via-primary/5 to-background">
                        <span className="text-6xl font-light text-primary/30">
                          {p.category.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-foreground/60">
                      <span className="uppercase tracking-wider text-primary">
                        {p.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {p.date}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-medium tracking-tight group-hover:text-primary transition-colors">
                      {p.title}
                    </h2>
                    <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                      {p.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm text-primary">
                      {"href" in p && p.href ? "Beitrag lesen" : "Bald lesbar"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </>
              );
              const className =
                "group rounded-xl border border-border bg-card overflow-hidden hover:border-primary transition-colors block";
              return "href" in p && p.href ? (
                <Link key={p.slug} to={p.href as "/"} className={className}>
                  {inner}
                </Link>
              ) : (
                <article key={p.slug} className={className}>
                  {inner}
                </article>
              );
            })}
          </div>


          <div className="mt-24 rounded-2xl border border-border bg-card p-10 md:p-14 text-center">
            <h3 className="text-3xl md:text-4xl font-light tracking-tight">
              Lust auf ein Projekt mit uns?
            </h3>
            <p className="mt-4 text-foreground/70 max-w-xl mx-auto">
              Wir freuen uns auf deine Nachricht – egal ob konkrete Idee oder
              erster Gedanke.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Let's create
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
