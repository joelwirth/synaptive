import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Camera, Megaphone, Sparkles } from "lucide-react";
import { BrandSection } from "@/components/site/BrandSection";


const ROTATING_PHRASES = [
  { action: "gestalten", noun: "Visuals", verb: "verbinden" },
  { action: "inszenieren", noun: "Fotos", verb: "berühren" },
  { action: "produzieren", noun: "Videos", verb: "bewegen" },
  { action: "entwickeln", noun: "Strategien", verb: "wirken" },
];

function RotatingPhrase() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % ROTATING_PHRASES.length);
        setVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const { action, noun, verb } = ROTATING_PHRASES[index];

  return (
    <span
      className={`inline-block transition-opacity duration-400 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      Wir {action} {noun}, die <span className="text-primary">{verb}.</span>
    </span>
  );
}
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import heroWave from "@/assets/hero-wave.jpg";
import cameraRig from "@/assets/camera-rig.jpg";
import founder1 from "@/assets/founder-1.jpg";
import founder2 from "@/assets/founder-2.jpg";
import { cases } from "@/lib/cases";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Synaptive — Visual Communication Studio" },
      {
        name: "description",
        content:
          "Synaptive is a visual communication studio. Photo, video and branding for brands that want to be seen and remembered.",
      },
      { property: "og:title", content: "Synaptive — Visual Communication Studio" },
      {
        property: "og:description",
        content:
          "Photo, video and branding for brands that want to be seen and remembered.",
      },
    ],
  }),
  component: Landing,
});

const clients = ["LÄDERACH", "ARNOLD", "Clientis", "Zwicky", "ELEVATE", "SCHELL"];

const services = [
  {
    icon: Camera,
    title: "Photo & Video Production",
    body: "High-End Produktion für Marken, Produkte und Menschen.",
  },
  {
    icon: Megaphone,
    title: "Communication & Branding",
    body: "Starke Marken brauchen klare Botschaften und konsistente Visuals.",
  },
  {
    icon: Sparkles,
    title: "Strategie & Konzept",
    body: "Von der Idee bis zur Umsetzung – wir bauen Konzepte mit Wirkung.",
  },
];


function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />

      {/* HERO */}
      <section className="relative pt-40 pb-32 min-h-screen flex items-center">
        <img
          src={heroWave}
          alt=""
          width={1600}
          height={1000}
          className="absolute inset-0 w-full h-full object-cover opacity-90 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 w-full">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">
            Visual Communication Studio
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.05] max-w-4xl">
            <RotatingPhrase />
          </h1>
          <p className="mt-8 text-muted-foreground max-w-md text-base">
            Foto, Video & Kommunikation für Marken, die gesehen und erinnert werden wollen.
          </p>
          <Link
            to="/work"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
          >
            Unsere Arbeiten ansehen
            <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        </div>
      </section>


      {/* SERVICES */}
      <section id="services" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">What we do</p>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Ideen. Strategie.<br />Visuals. Wirkung.
            </h2>
            <p className="text-muted-foreground max-w-md">
              Wir verbinden strategisches Denken mit High-End-Produktion und schaffen Inhalte, die
              dein Publikum inspirieren, informieren und bewegen.
            </p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-xl border border-border bg-card p-8 hover:border-primary/60 transition-colors"
              >
                <div className="text-primary mb-8">
                  <s.icon className="w-12 h-12" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground mb-8">{s.body}</p>
                <a className="inline-flex items-center gap-2 text-sm text-primary" href="#work">
                  Mehr erfahren <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section id="work" className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-xl border border-border bg-card">
            <img
              src={cameraRig}
              alt="Camera production"
              loading="lazy"
              width={1200}
              height={900}
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-card via-card/80 to-transparent" />
            <div className="relative p-10 md:p-16 max-w-xl">
              <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">
                Visuals that work
              </p>
              <h3 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
                Wir erschaffen nicht nur Content. Wir liefern <span className="text-primary">Ergebnisse.</span>
              </h3>
              <p className="mt-6 text-muted-foreground max-w-sm">
                Jedes Projekt basiert auf Strategie, ist mit Leidenschaft umgesetzt und mit Präzision
                geliefert.
              </p>
              <Link
                to="/work/$slug"
                params={{ slug: "laderach" }}
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
              >
                Unsere Arbeiten ansehen
                <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* CASE STUDIES PREVIEW */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Unsere Arbeiten</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Ausgewählte Projekte.
            </h2>
            <p className="text-muted-foreground max-w-sm">
              Ein Auszug unserer jüngsten Arbeiten – von Kampagne bis Editorial.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {cases.slice(0, 3).map((c) => (
              <Link
                key={c.slug}
                to="/work/$slug"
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
                  <h3 className="mt-2 text-xl font-semibold">
                    {c.title} <span className="text-primary">{c.titleAccent}</span>
                  </h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link
              to="/work"
              className="inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
            >
              Weitere entdecken
              <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* STUDIO */}
      <section id="studio" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Über uns</p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Zwei Köpfe.<br />Eine Vision.
            </h2>
            <p className="mt-6 text-muted-foreground max-w-md">
              Synaptive steht für kreative Exzellenz, ehrliche Zusammenarbeit und Visuals, die einen
              Unterschied machen.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm text-primary"
            >
              Mehr über uns <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { img: founder1, name: "Fabio Reichmuth", role: "Co-Founder & Visual Production" },
              { img: founder2, name: "Joel Wirth", role: "Co-Founder & Communication" },
            ].map((p) => (
              <div key={p.name}>
                <div className="aspect-[4/5] overflow-hidden rounded-lg bg-card">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    width={600}
                    height={700}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-4 font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BrandSection />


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
                  Lass uns über dein <span className="text-primary">Projekt</span> sprechen.
                </h2>
                <p className="mt-6 text-muted-foreground max-w-lg">
                  Erzähl uns von deiner Idee, deiner Marke oder deiner Vision – wir entwickeln daraus
                  Visuals, die verbinden und im Gedächtnis bleiben.
                </p>
              </div>
              <div className="flex flex-col gap-4 lg:items-end">
                <Link
                  to="/contact"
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
    </div>
  );
}
