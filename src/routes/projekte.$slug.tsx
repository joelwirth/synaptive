import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Quote, ZoomIn } from "lucide-react";
import { useRef, useState, useEffect, useMemo } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Lightbox, type LightboxImage } from "@/components/site/Lightbox";
import { getCase, type CaseStudy } from "@/lib/cases";

function BuhlerHorizontalScroll({
  items,
  onImageClick,
  startIndex,
}: {
  items: { src: string; alt: string }[];
  onImageClick: (i: number) => void;
  startIndex: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !stickyRef.current) return;
      const trackW = trackRef.current.scrollWidth;
      const viewW = stickyRef.current.clientWidth;
      setTravel(Math.max(0, trackW - viewW));
    };
    measure();
    window.addEventListener("resize", measure);
    const imgs = trackRef.current?.querySelectorAll("img") ?? [];
    imgs.forEach((img) => img.addEventListener("load", measure));
    return () => {
      window.removeEventListener("resize", measure);
      imgs.forEach((img) => img.removeEventListener("load", measure));
    };
  }, [items]);

  return (
    <section ref={ref} className="relative" style={{ height: `${items.length * 100}vh` }}>
      <div ref={stickyRef} className="sticky top-16 md:top-20 h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] w-full overflow-hidden flex items-center bg-background">
        <motion.div ref={trackRef} style={{ x }} className="flex h-full items-center gap-4 sm:gap-8 px-4 sm:px-8 lg:px-16 py-3 sm:py-8">
          {items.map((b, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onImageClick(startIndex + i)}
              className="h-full shrink-0 cursor-zoom-in group relative"
              aria-label={`${b.alt} – vergrössern`}
            >
              <img
                src={b.src}
                alt={b.alt}
                className="h-full w-auto max-w-none object-contain rounded-xl pointer-events-none"
              />
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/projekte/$slug")({
  loader: ({ params }) => {
    const c = getCase(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return { meta: [] };
    const title = `${loaderData.client} — ${loaderData.title} ${loaderData.titleAccent} | Synaptive`;
    const url = `https://synaptive.studio/projekte/${params.slug}`;
    const image = `https://synaptive.studio${loaderData.heroImage}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.intro },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.intro },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: loaderData.intro },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: `${loaderData.title} ${loaderData.titleAccent}`.trim(),
            creator: { "@type": "Organization", name: "Synaptive" },
            about: loaderData.client,
            description: loaderData.intro,
            image,
            url,
            dateCreated: loaderData.year,
          }),
        },
      ],
    };
  },
  component: CasePage,
});

function CasePage() {
  const c = Route.useLoaderData() as CaseStudy;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxImages = useMemo<LightboxImage[]>(() => {
    const heroAlt = `${c.client} – ${c.title} ${c.titleAccent}`;
    const resultAlt = `${c.client} – ${c.resultTitle} ${c.resultAccent}`;
    const gallery = c.slug === "buhler" ? [] : (c.gallery ?? []);
    return [
      { src: c.heroImage, alt: heroAlt },
      ...gallery.map((g) => ({ src: g.src, alt: g.alt })),
      { src: c.resultImage, alt: resultAlt },
      ...(c.bts ?? []).map((b) => ({ src: b.src, alt: b.alt })),
    ];
  }, [c]);

  const heroIndex = 0;
  const galleryStart = 1;
  const galleryLen = c.slug === "buhler" ? 0 : (c.gallery?.length ?? 0);
  const resultIndex = galleryStart + galleryLen;
  const btsStart = resultIndex + 1;

  const open = (i: number) => setLightboxIndex(i);


  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip">
      <Header activeCase />

      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            to="/projekte"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-12"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zu Work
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

              {(c.website || (c.links && c.links.length > 0)) && (
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                  {c.website && (
                    <a
                      href={c.website.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-xs text-primary hover:border-primary hover:bg-primary/10 transition-colors"
                    >
                      {c.website.label}
                    </a>
                  )}
                  {c.links?.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-xs text-primary hover:border-primary hover:bg-primary/10 transition-colors"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => open(heroIndex)}
              className="aspect-[4/5] overflow-hidden rounded-xl bg-card group relative cursor-zoom-in"
              aria-label="Hero-Bild vergrössern"
            >
              <img src={c.heroImage} alt={`${c.client} – ${c.title} ${c.titleAccent}`} className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02] ${c.slug === "riga26-imagefilm" ? "object-left" : ""}`} />
              <span className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-background/70 backdrop-blur text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>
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

      {/* DFB Film Embed */}
      {c.slug === "dfb" && (
        <section className="pb-8">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="aspect-video overflow-hidden rounded-xl bg-card">
              <iframe
                src="https://www.youtube.com/embed/pnDMNIxL40I"
                title="DFB – Kampagnenfilm"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </section>
      )}

      {/* Riga26 Imagefilm Embed */}
      {c.slug === "riga26-imagefilm" && (
        <section className="pb-8">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="aspect-video overflow-hidden rounded-xl bg-card">
              <iframe
                src="https://www.youtube.com/embed/60m3sbsfTz0"
                title="Riga26 – Eröffnungsvideo / Gewerbe-Imagefilm"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </section>
      )}


      {/* GALLERY */}
      {c.slug !== "buhler" && (
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-3 gap-4">
            {c.gallery.map((g, i) => (
              <button
                key={i}
                type="button"
                onClick={() => open(galleryStart + i)}
                aria-label={`${g.alt} – vergrössern`}
                className="aspect-square overflow-hidden rounded-lg bg-card group relative cursor-zoom-in"
              >
                <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-background/70 backdrop-blur text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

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
          <button
            type="button"
            onClick={() => open(resultIndex)}
            aria-label="Result-Bild vergrössern"
            className="aspect-video overflow-hidden rounded-xl bg-card group relative cursor-zoom-in"
          >
            <img src={c.resultImage} alt={`${c.client} – ${c.resultTitle} ${c.resultAccent}`} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <span className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-background/70 backdrop-blur text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4" />
            </span>
          </button>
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

      {/* Galerie */}
      {c.slug === "buhler" ? (
        <>
          <div className="mx-auto max-w-7xl px-6 lg:px-10 pb-6">
            <p className="text-primary text-xs tracking-[0.25em] uppercase">
              Magazin-Spreads
            </p>
          </div>
          <BuhlerHorizontalScroll items={c.bts} onImageClick={open} startIndex={btsStart} />
        </>
      ) : (
        <section className="pb-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Galerie</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {c.bts.map((b, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => open(btsStart + i)}
                  aria-label={`${b.alt} – vergrössern`}
                  className="aspect-square overflow-hidden rounded-lg bg-card group relative cursor-zoom-in"
                >
                  <img src={b.src} alt={b.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute top-2 right-2 grid place-items-center w-8 h-8 rounded-full bg-background/70 backdrop-blur text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Videos */}
      {c.videos && c.videos.length > 0 && (
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">In Motion</p>
            <div className="grid md:grid-cols-3 gap-6">
              {c.videos.map((v, i) => (
                <div key={i} className="aspect-[9/16] overflow-hidden rounded-xl bg-card">
                  <video
                    src={v.src}
                    aria-label={v.alt}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Credits */}
      {c.credits && c.credits.length > 0 && (
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-10">Credits</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
              {c.credits.map((group) => (
                <div key={group.title}>
                  <h3 className="text-sm font-semibold mb-5 text-foreground">{group.title}</h3>
                  <ul className="space-y-3 text-sm">
                    {group.entries.map((e, i) => (
                      <li key={i} className="text-muted-foreground">
                        {e.role && (
                          <span className="block text-[10px] uppercase tracking-widest text-muted-foreground/70">
                            {e.role}
                          </span>
                        )}
                        <span className="text-foreground/90">{e.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-10 md:p-20">
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
            <div className="relative grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-center">
              <div>
                <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Let's talk</p>
                <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
                  Lassen Sie uns über Ihr <span className="text-primary">Projekt</span> sprechen.
                </h2>
                <p className="mt-6 text-muted-foreground max-w-lg">
                  Erzählen Sie uns von Ihrer Idee, Ihrer Marke oder Ihrer Vision – wir entwickeln daraus
                  Visuals, die verbinden und im Gedächtnis bleiben.
                </p>
              </div>
              <div className="flex flex-col gap-4 lg:items-end">
                <Link
                  to="/kontakt"
                  className="inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-4 text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Let's create
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      <Footer />

      <Lightbox
        images={lightboxImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
