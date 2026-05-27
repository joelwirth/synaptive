import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Quote } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { getCase, type CaseStudy } from "@/lib/cases";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const c = getCase(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.client} — Case Study | Synaptive` },
          { name: "description", content: loaderData.intro },
        ]
      : [],
  }),
  component: CasePage,
});

function CasePage() {
  const c = Route.useLoaderData() as CaseStudy;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header activeCase />

      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-12"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zu Case Studies
          </Link>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Case Study</p>
              <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
                {c.title} <span className="text-primary">{c.titleAccent}</span>
              </h1>
              <p className="mt-6 text-muted-foreground max-w-md">{c.intro}</p>

              <div className="mt-12 grid grid-cols-3 gap-6 text-xs">
                <div>
                  <p className="text-muted-foreground uppercase tracking-widest mb-2">Kunde</p>
                  <p className="text-sm">{c.client}</p>
                </div>
                <div>
                  <p className="text-muted-foreground uppercase tracking-widest mb-2">Leistungen</p>
                  <p className="text-sm">{c.services}</p>
                </div>
                <div>
                  <p className="text-muted-foreground uppercase tracking-widest mb-2">Jahr</p>
                  <p className="text-sm">{c.year}</p>
                </div>
              </div>
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-xl bg-card">
              <img src={c.heroImage} alt={c.client} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGE / SOLUTION */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-4">The Challenge</p>
            <p className="text-base text-muted-foreground leading-relaxed">{c.challenge}</p>
          </div>
          <div>
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-4">The Solution</p>
            <p className="text-base text-muted-foreground leading-relaxed">{c.solution}</p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-3 gap-4">
          {c.gallery.map((g, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-lg bg-card">
              <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* RESULT */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">The Result</p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              {c.resultTitle} <span className="text-primary">{c.resultAccent}</span>
            </h2>
            <ul className="mt-8 space-y-3">
              {c.resultBullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm">
                  <span className="grid place-items-center w-5 h-5 rounded-full border border-primary/50 text-primary">
                    <Check className="w-3 h-3" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-video overflow-hidden rounded-xl bg-card">
            <img src={c.resultImage} alt="Result" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="rounded-xl border border-border bg-card p-10 md:p-14">
            <Quote className="w-6 h-6 text-primary mb-4" />
            <p className="text-2xl md:text-3xl font-medium leading-snug max-w-3xl">
              {c.quote}
            </p>
            <p className="mt-6 text-sm text-muted-foreground">— {c.quoteAuthor}</p>
          </div>
        </div>
      </section>

      {/* BTS */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Behind the Scenes</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {c.bts.map((b, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg bg-card">
                <img src={b.src} alt={b.alt} loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-end">
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
            >
              Start your project
              <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
