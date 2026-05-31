import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BrandSection } from "@/components/site/BrandSection";
import founder1 from "@/assets/founder-1.jpg";
import founder2 from "@/assets/founder-2.jpg";

export const Route = createFileRoute("/ueber-uns")({
  head: () => ({
    meta: [
      { title: "Über uns — Synaptive" },
      {
        name: "description",
        content:
          "Lerne das Team hinter Synaptive kennen und lade unsere Markenfarben, Logos und Favicons herunter.",
      },
      { property: "og:title", content: "Über uns — Synaptive" },
      {
        property: "og:description",
        content:
          "Zwei Köpfe, eine Vision. Plus Brand-Assets zum Download.",
      },
    ],
  }),
  component: AboutPage,
});

const team = [
  {
    img: founder1,
    name: "Fabio Reichmuth",
    role: "Co-Founder & Visual Production",
    bio: "Bewegtbild, Foto und Produktion mit Auge fürs Detail.",
  },
  {
    img: founder2,
    name: "Joel Wirth",
    role: "Co-Founder & Communication",
    bio: "Konzept, Strategie und Kommunikation, die hängen bleibt.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />

      {/* INTRO */}
      <section className="pt-40 pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Über uns</p>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] max-w-3xl">
            Zwei Köpfe.<br />Eine Vision.
          </h1>
          <p className="mt-8 text-muted-foreground max-w-xl text-base">
            Synaptive steht für kreative Exzellenz, ehrliche Zusammenarbeit und Visuals, die einen
            Unterschied machen. Wir verbinden strategisches Denken mit High-End-Produktion.
          </p>
        </div>
      </section>

      {/* TEAM */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-8">
            {team.map((p) => (
              <div key={p.name} className="group">
                <div className="aspect-[4/5] overflow-hidden bg-card">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-lg font-medium">{p.name}</p>
                  <p className="text-sm text-primary mt-1">{p.role}</p>
                  <p className="text-sm text-muted-foreground mt-3 max-w-sm">{p.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BrandSection />

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="relative overflow-hidden border border-border bg-card p-10 md:p-20">
            <div className="relative grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
              <div>
                <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Let's talk</p>
                <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
                  Lust auf ein Projekt mit uns?
                </h2>
              </div>
              <div className="flex lg:justify-end">
                <Link
                  to="/kontakt"
                  className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Kontakt aufnehmen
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
