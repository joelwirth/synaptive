import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontakt — Synaptive Studio" },
      {
        name: "description",
        content:
          "Lassen Sie uns über Ihr nächstes Projekt sprechen. Foto, Video & Visual Communication aus St. Gallen.",
      },
      { property: "og:title", content: "Kontakt — Synaptive Studio" },
      {
        property: "og:description",
        content:
          "Lassen Sie uns über Ihr nächstes Projekt sprechen. Foto, Video & Visual Communication aus St. Gallen.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />

      <section className="pt-40 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Kontakt</p>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] max-w-4xl">
            Lassen Sie uns über Ihr <span className="text-primary">Projekt</span> sprechen.
          </h1>
          <p className="mt-8 text-muted-foreground max-w-xl text-base">
            Egal ob Foto, Video, Web oder eine ganzheitliche Kampagne – wir freuen uns auf Ihre
            Anfrage und melden uns innerhalb von 24 Stunden zurück.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-start">
          <div className="space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">Direkt erreichbar</p>
              <div className="space-y-5">
                <a href="tel:+41712323710" className="flex items-start gap-4 group">
                  <span className="grid place-items-center w-10 h-10 rounded-full border border-border group-hover:border-primary group-hover:text-primary transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">Telefon</p>
                    <p className="text-base text-foreground group-hover:text-primary transition-colors">
                      +41 71 232 37 10
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <span className="grid place-items-center w-10 h-10 rounded-full border border-border">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">Studio</p>
                    <p className="text-base text-foreground">Schweizergasse 19</p>
                    <p className="text-base text-foreground">CH-9244 Niederuzwil</p>
                  </div>
                </div>
              </div>
            </div>


            <div className="border-t border-border pt-8">
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">Antwortzeit</p>
              <p className="text-sm text-muted-foreground max-w-sm">
                Wir antworten in der Regel innerhalb von 24 Stunden. Bei dringenden Anfragen erreichen
                Sie uns am schnellsten telefonisch.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  );
}
