import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, Megaphone, Sparkles } from "lucide-react";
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

const clients = ["ARNOLD", "MÖHL", "Clientis", "Zwicky", "ELEVATE", "SCHELL"];

const services = [
  {
    icon: Camera,
    title: "Photo & Video Production",
    body: "High-end production for brands, products and people.",
  },
  {
    icon: Megaphone,
    title: "Communication & Branding",
    body: "Strong brands need clear messages and consistent visuals.",
  },
  {
    icon: Sparkles,
    title: "Strategy & Concept",
    body: "From idea to execution – we build concepts that make an impact.",
  },
];

const stats = [
  { n: "100+", l: "Projects completed" },
  { n: "50+", l: "Happy clients" },
  { n: "8+", l: "Years of experience" },
  { n: "2", l: "Creative minds" },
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
            We create visuals that <span className="text-primary">connect.</span>
          </h1>
          <p className="mt-8 text-muted-foreground max-w-md text-base">
            Photo, Video & Communication for brands that want to be seen and remembered.
          </p>
          <a
            href="#work"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
          >
            View our work
            <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="w-3 h-3" />
            </span>
          </a>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-10">
          <p className="text-xs text-muted-foreground mb-6">Trusted by forward-thinking brands</p>
          <div className="flex flex-wrap items-center gap-x-12 gap-y-4 opacity-80">
            {clients.map((c) => (
              <span key={c} className="text-xl font-semibold tracking-tight">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">What we do</p>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Ideas. Strategy.<br />Visuals. Impact.
            </h2>
            <p className="text-muted-foreground max-w-md">
              We combine strategic thinking with high-end visual production to create content that
              inspires, informs and moves your audience.
            </p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-xl border border-border bg-card p-8 hover:border-primary/60 transition-colors"
              >
                <div className="w-11 h-11 grid place-items-center rounded-full border border-primary/40 text-primary mb-8">
                  <s.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground mb-8">{s.body}</p>
                <a className="inline-flex items-center gap-2 text-sm text-primary" href="#work">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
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
                We don't just create content. We create <span className="text-primary">results.</span>
              </h3>
              <p className="mt-6 text-muted-foreground max-w-sm">
                Every project is built on strategy, crafted with passion and delivered with precision.
              </p>
              <Link
                to="/case-studies/$slug"
                params={{ slug: "moehl" }}
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
              >
                View our work
                <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.l}>
              <p className="text-5xl font-semibold text-primary">{s.n}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CASE STUDIES PREVIEW */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Case Studies</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-12">
            Recent work.
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {cases.map((c) => (
              <Link
                key={c.slug}
                to="/case-studies/$slug"
                params={{ slug: c.slug }}
                className="group block rounded-xl overflow-hidden border border-border bg-card hover:border-primary/60 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={c.heroImage}
                    alt={c.client}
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
        </div>
      </section>

      {/* STUDIO */}
      <section id="studio" className="py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">The Studio</p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Two minds.<br />One vision.
            </h2>
            <p className="mt-6 text-muted-foreground max-w-md">
              Synaptive stands for creative excellence, honest collaboration and visuals that make a
              difference.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm text-primary"
            >
              More about us <ArrowRight className="w-3.5 h-3.5" />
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

      <Footer />
    </div>
  );
}
