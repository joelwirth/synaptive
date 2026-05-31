import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { cases } from "@/lib/cases";

export const Route = createFileRoute("/projekte/")({
  head: () => ({
    meta: [
      { title: "Work — Synaptive" },
      {
        name: "description",
        content:
          "Ausgewählte Arbeiten von Synaptive – Foto, Video und Branding für Marken, die gesehen und erinnert werden wollen.",
      },
      { property: "og:title", content: "Work — Synaptive" },
      {
        property: "og:description",
        content: "Ausgewählte Cases & Projekte des Synaptive Studios.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header activeCase />

      <section className="pt-40 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Work</p>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] max-w-3xl">
            Ausgewählte <span className="text-primary">Arbeiten.</span>
          </h1>
          <p className="mt-6 text-muted-foreground max-w-xl">
            Projekte, die strategisch gedacht, mit Leidenschaft umgesetzt und mit Präzision
            geliefert wurden.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-6">
            {cases.map((c) => (
              <Link
                key={c.slug}
                to="/projekte/$slug"
                params={{ slug: c.slug }}
                className="group block rounded-xl overflow-hidden border border-border bg-card hover:border-primary/60 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={c.heroImage}
                    alt={`${c.client} – ${c.title} ${c.titleAccent}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">
                    {c.client} · {c.year}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    {c.title} <span className="text-primary">{c.titleAccent}</span>
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{c.intro}</p>
                  <p className="mt-4 text-xs uppercase tracking-widest text-primary">
                    {c.services}
                  </p>
                </div>
              </Link>
            ))}

            <a
              href="https://www.fabioreichmuth.ch/#work"
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl overflow-hidden border border-dashed border-primary/40 bg-card hover:border-primary transition-colors"
            >
              <div className="aspect-[4/3] flex items-center justify-center bg-gradient-to-br from-primary/10 to-transparent">
                <div className="text-center px-6">
                  <p className="text-xs text-primary uppercase tracking-[0.25em] mb-3">
                    Mehr sehen
                  </p>
                  <p className="text-3xl md:text-4xl font-semibold leading-tight">
                    Weitere <span className="text-primary">Projekte →</span>
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground uppercase tracking-widest">
                  External · Portfolio
                </p>
                <h2 className="mt-2 text-2xl font-semibold">
                  fabioreichmuth<span className="text-primary">.ch</span>
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Weitere ausgewählte Arbeiten und Projekte im persönlichen Portfolio.
                </p>
                <p className="mt-4 text-xs uppercase tracking-widest text-primary">
                  Zum Portfolio
                </p>
              </div>
            </a>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
