import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Car, MapPin, Navigation, Train } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import rigaMap from "@/assets/riga26-map.webp";

const TITLE = "Parkplatz Riga26 Uzwil: Wo parkieren beim Synaptive-Besuch am Stand B8?";
const DESCRIPTION =
  "Sie besuchen Synaptive an der Riga26 in Uzwil am Stand B8? Hier finden Sie den Besucherparkplatz: Lageplan, Einfahrt, Google-Maps-Link und Fussweg zu unserem Stand – ohne Suchen ankommen.";
const URL = "https://synaptive.studio/blog/parkplatz-riga26";
const PARK_COORDS = "47.440789, 9.147917";
const PARK_MAPS = "https://www.google.com/maps/search/?api=1&query=47.440789,9.147917";

export const Route = createFileRoute("/blog/parkplatz-riga26")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Parkplatz Riga, Parkplatz Riga26, Parkplatz Riga 2026, Riga parkieren, Riga Uzwil parken, Parkplatz Riga Uzwil, Besucherparkplatz Riga26, Einfahrt Parkplatz Riga, Anfahrt Riga26, Schiiwise Uzwil parken, Synaptive Riga26, Stand B8 Riga, Synaptive besuchen Riga",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: TITLE,
              description: DESCRIPTION,
              datePublished: "2026-05-21",
              author: { "@type": "Organization", name: "Synaptive Studio" },
              mainEntityOfPage: URL,
            },
            {
              "@type": "Place",
              name: "Besucherparkplatz Riga26 Uzwil",
              description:
                "Offizieller Besucherparkplatz und Einfahrt zum Parkplatz der Riga26 auf dem Messegelände Schiiwise in Uzwil.",
              hasMap: PARK_MAPS,
              geo: {
                "@type": "GeoCoordinates",
                latitude: 47.440789,
                longitude: 9.147917,
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Uzwil",
                addressRegion: "SG",
                addressCountry: "CH",
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Wo ist der Parkplatz der Riga26 in Uzwil?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Der Besucherparkplatz der Riga26 liegt direkt beim Messegelände Schiiwise in Uzwil. Die Einfahrt zum Parkplatz befindet sich bei den Koordinaten 47.440789, 9.147917. Direkt in Google Maps öffnen: " +
                      PARK_MAPS,
                  },
                },
                {
                  "@type": "Question",
                  name: "Wie finde ich die Einfahrt zum Parkplatz der Riga26?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Die normale Google-Suche nach 'Parkplatz Riga' oder 'Riga parkieren' zeigt die Einfahrt nicht zuverlässig an. Nutzen Sie deshalb den direkten Google-Maps-Link oder die Koordinaten 47.440789, 9.147917 – damit fahren Sie ohne Umwege auf den Besucherparkplatz der Riga26.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Kann man an der Riga26 in Uzwil parkieren?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Ja, die Riga26 stellt ausgeschilderte Besucherparkplätze in der Nähe des Messegeländes Schiiwise in Uzwil zur Verfügung. Folgen Sie vor Ort der Signalisation oder fahren Sie die Einfahrt direkt über die Koordinaten 47.440789, 9.147917 an.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Wie komme ich mit dem ÖV an die Riga26?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Mit dem öffentlichen Verkehr reisen Sie bis zum Bahnhof Uzwil. Von dort verkehrt ein Riga26-Shuttle direkt zum Messegelände Schiiwise.",
                  },
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: ParkplatzPost,
});

function ParkplatzPost() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-24">
        <article className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="flex items-center gap-3 text-xs text-foreground/60">
            <span className="uppercase tracking-[0.2em] text-primary">Anfahrt</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              Uzwil, Schweiz
            </span>
          </div>
          <h1 className="mt-4 text-4xl md:text-6xl font-light tracking-tight">
            Parkplatz <span className="text-primary">Riga26</span> Uzwil – für Ihren Synaptive-Besuch am Stand B8
          </h1>
          <p className="mt-6 text-lg text-foreground/70">
            Sie möchten <strong>Synaptive an der Riga26</strong> in Uzwil am <strong>Stand B8</strong> besuchen und fragen sich, <strong>wo Sie parkieren</strong> können? Viele googeln „Parkplatz Riga", „Riga parkieren" oder „Parkplatz Riga 2026" – und finden die Einfahrt zum Besucherparkplatz trotzdem nicht. Hier sind Lageplan, direkter Maps-Link und der kurze Weg von dort zu unserem Stand.
          </p>

          {/* Übersichtsplan zuerst – damit Besucher die Lage sofort einordnen können */}
          <figure className="mt-10">
            <img
              src={rigaMap}
              alt="Übersichtsplan Riga26 Uzwil: Messegelände Schiiwise, Eingang, Synaptive Stand B8 und Einfahrt zum Besucherparkplatz"
              className="w-full rounded-xl border border-border"
              loading="lazy"
            />
            <figcaption className="mt-3 text-xs text-foreground/60">
              Übersichtsplan: Besucherparkplatz, Messegelände Schiiwise und Lage des Synaptive Stands B8 an der Riga26 in Uzwil.
            </figcaption>
          </figure>

          {/* Primärer Parking-CTA nach dem Übersichtsplan */}
          <div className="mt-10 rounded-2xl border border-primary/40 bg-primary/5 p-6 md:p-8">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
              <Car className="w-4 h-4" />
              Direkter Link zur Parkplatz-Einfahrt
            </div>
            <h2 className="mt-3 text-2xl md:text-3xl font-light tracking-tight">
              Einfahrt Besucherparkplatz Riga26: {PARK_COORDS}
            </h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              Mit diesem Link gelangen Sie direkt zur Einfahrt des Besucherparkplatzes der Riga26 – ohne Umwege über das Dorf oder das Messegelände. Von dort sind es nur wenige Minuten zu Fuss zum Synaptive Stand B8.
            </p>
            <a
              href={PARK_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Navigation className="w-4 h-4" />
              Parkplatz Riga26 in Google Maps öffnen
            </a>
          </div>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight flex items-center gap-3">
            <MapPin className="w-6 h-6 text-primary" />
            Wo parkieren beim Synaptive-Besuch an der Riga26?
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Die <strong>Besucherparkplätze der Riga26</strong> liegen direkt beim Messegelände Schiiwise in Uzwil. Der Parkplatz befindet sich auf einer Wiese, die für die Dauer der Messe als Besucherparkplatz dient und vor Ort klar signalisiert ist. Vom Parkplatz erreichen Sie in wenigen Gehminuten den Haupteingang – und von dort den <strong>Synaptive Stand B8</strong>.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Das Problem: Wer in Google „Parkplatz Riga", „Riga Uzwil parken" oder „Parkplatz Riga 2026" eingibt, landet meistens nicht direkt bei der richtigen Einfahrt. Damit Sie zu unserem Stand kommen, ohne im Dorf herumzufahren, haben wir diese Seite aufgesetzt.
          </p>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">
            Navigation zum Parkplatz Riga26 starten
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Öffnen Sie die Parkplatz-Einfahrt direkt in Ihrer Navi-App – damit landen Sie ohne Umwege beim Besucherparkplatz der Riga26:
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href={PARK_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Navigation className="w-4 h-4" />
              Google Maps
            </a>
            <a
              href={`https://maps.apple.com/?ll=47.440789,9.147917&q=${encodeURIComponent("Parkplatz Riga26")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium hover:border-primary transition-colors"
            >
              <Navigation className="w-4 h-4 text-primary" />
              Apple Maps
            </a>
            <a
              href="https://waze.com/ul?ll=47.440789,9.147917&navigate=yes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium hover:border-primary transition-colors"
            >
              <Navigation className="w-4 h-4 text-primary" />
              Waze
            </a>
          </div>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">
            So fahren Sie zum Parkplatz Riga26
          </h2>
          <ol className="mt-6 space-y-4 text-foreground/80 leading-relaxed list-decimal pl-5">
            <li>
              Öffnen Sie die Parkplatz-Einfahrt in Ihrer bevorzugten Navi-App (Google Maps, Apple Maps oder Waze – siehe Buttons oben).
            </li>
            <li>
              Folgen Sie der Route bis zur Einfahrt auf die Wiese – diese ist während der Riga26 als Besucherparkplatz ausgeschildert.
            </li>
            <li>
              Parkieren Sie auf dem signalisierten Bereich und gehen Sie in wenigen Minuten zu Fuss zum Messegelände Schiiwise.
            </li>
          </ol>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight flex items-center gap-3">
            <Train className="w-6 h-6 text-primary" />
            Anreise mit dem ÖV zur Riga26
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Wer kein Auto nutzen möchte: Reisen Sie mit dem Zug bis <strong>Bahnhof Uzwil</strong>. Von dort verkehrt ein <strong>Riga26-Shuttle</strong> direkt zum Messegelände Schiiwise. So vermeiden Sie die Parkplatzsuche komplett.
          </p>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">
            Häufige Fragen zum Parkplatz der Riga26
          </h2>
          <div className="mt-6 space-y-6">
            {[
              {
                q: "Wo ist der Parkplatz der Riga26 in Uzwil?",
                a: (
                  <>
                    Direkt beim Messegelände Schiiwise in Uzwil. Die Einfahrt zum Besucherparkplatz liegt bei den Koordinaten <strong>{PARK_COORDS}</strong>.
                  </>
                ),
              },
              {
                q: "Wie finde ich die Einfahrt zum Parkplatz der Riga26?",
                a: (
                  <>
                    Über die normale Google-Suche ist die Einfahrt schwer zu finden. Nutzen Sie den <a href={PARK_MAPS} target="_blank" rel="noopener noreferrer" className="text-primary underline">direkten Google-Maps-Link</a> oder die Koordinaten oben.
                  </>
                ),
              },
              {
                q: "Kann man an der Riga26 in Uzwil parkieren?",
                a: <>Ja, es stehen ausgeschilderte Besucherparkplätze direkt beim Messegelände zur Verfügung.</>,
              },
              {
                q: "Wie komme ich mit dem ÖV zur Riga26?",
                a: <>Mit dem Zug nach Bahnhof Uzwil. Von dort fährt ein Riga26-Shuttle direkt zum Messegelände Schiiwise.</>,
              },
            ].map((item) => (
              <div key={item.q} className="rounded-xl border border-border bg-card p-5">
                <h3 className="text-base font-medium text-foreground">{item.q}</h3>
                <p className="mt-2 text-sm text-foreground/80 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Cross-Link auf den Synaptive @ Riga26 Post */}
          <div className="mt-14 rounded-2xl border border-border bg-card p-6 md:p-8">
            <span className="text-xs uppercase tracking-[0.2em] text-primary">Auch interessant</span>
            <h3 className="mt-3 text-xl md:text-2xl font-light tracking-tight">
              Synaptive an der Riga26 – Stand B8 & Eröffnungsvideo
            </h3>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              Wir sind als Aussteller an der Riga26 am Stand B8 und haben den Imagefilm „Gewerberegion Uzwil & Oberbüren" als Eröffnungsvideo der Riga26 produziert.
            </p>
            <Link
              to="/blog/riga26"
              className="mt-5 inline-flex items-center gap-2 text-sm text-primary"
            >
              Zum Beitrag
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-16 rounded-2xl border border-border bg-card p-10 text-center">
            <h3 className="text-2xl md:text-3xl font-light tracking-tight">
              Bis bald an der Riga26 in Uzwil
            </h3>
            <p className="mt-4 text-foreground/70 max-w-xl mx-auto">
              Auf dem Parkplatz angekommen? Dann besuchen Sie uns am Synaptive Stand B8.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Kontakt aufnehmen
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
