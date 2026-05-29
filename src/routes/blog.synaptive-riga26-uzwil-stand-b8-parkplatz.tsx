import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin, Clock, Navigation } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import rigaMap from "@/assets/riga26-map.webp";
import rigaLogo from "@/assets/riga26-logo.png";

const TITLE = "Synaptive an der Riga26 in Uzwil: Besuchen Sie uns am Stand B8";
const DESCRIPTION =
  "Synaptive ist an der Riga26 in Uzwil am Stand B8 vertreten. Hier finden Sie Öffnungszeiten, Anfahrt, Parkplätze und den direkten Google-Maps-Link zur Besucherparkplatz-Einfahrt.";
const URL = "https://synaptive.studio/blog/synaptive-riga26-uzwil-stand-b8-parkplatz";
const PARK_COORDS = "47.440789, 9.147917";
const PARK_MAPS = "https://www.google.com/maps/search/?api=1&query=47.440789,9.147917";

export const Route = createFileRoute("/blog/synaptive-riga26-uzwil-stand-b8-parkplatz")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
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
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: "2026-05-20",
          author: { "@type": "Organization", name: "Synaptive Studio" },
          mainEntityOfPage: URL,
          about: {
            "@type": "Event",
            name: "Riga26 – Regionale Industrie- & Gewerbeausstellung",
            startDate: "2026-05-28T11:30",
            endDate: "2026-05-31T17:00",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: {
              "@type": "Place",
              name: "Messegelände Schiiwise",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Uzwil",
                addressCountry: "CH",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 47.440789,
                longitude: 9.147917,
              },
            },
          },
        }),
      },
    ],
  }),
  component: RigaPost,
});

function RigaPost() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-24">
        <article className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="flex items-center gap-3 text-xs text-foreground/60">
            <span className="uppercase tracking-[0.2em] text-primary">Event</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              28.–31. Mai 2026
            </span>
          </div>
          <h1 className="mt-4 text-4xl md:text-6xl font-light tracking-tight">
            Synaptive an der <span className="text-primary">Riga26</span>: Besuchen Sie uns am Stand B8
          </h1>
          <p className="mt-6 text-lg text-foreground/70">
            Vom 28. bis 31. Mai 2026 findet die Riga26 auf dem Messegelände Schiiwise in Uzwil statt. Synaptive ist als Aussteller mit dabei. Sie finden uns vor Ort am <strong>Stand B8</strong>.
          </p>

          <div className="mt-10 rounded-xl border border-border bg-card p-6 flex items-center justify-center">
            <img src={rigaLogo} alt="Riga26 – Regionale Industrie- und Gewerbeausstellung Oberuzwil, Uzwil, Oberbüren" className="max-h-32 w-auto" />
          </div>

          <p className="mt-10 text-foreground/80 leading-relaxed">
            Wir freuen uns auf persönliche Gespräche, neue Kontakte und den Austausch mit Unternehmen, Organisationen und Besucherinnen und Besuchern aus der Region. Am Stand B8 zeigen wir, wie gute visuelle Kommunikation Marken, Projekte und Auftritte klarer, sichtbarer und wirkungsvoller macht.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Ob Website, Design, Content, digitale Kommunikation oder ein starker visueller Auftritt für Ihr Unternehmen: Kommen Sie vorbei, sagen Sie Hallo und lernen Sie Synaptive persönlich kennen.
          </p>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">
            Eröffnungsvideo Riga26: Imagefilm Gewerberegion Uzwil & Oberbüren
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Wir durften für die Riga26 den Imagefilm <strong>Gewerberegion Uzwil & Oberbüren</strong> produzieren – gezeigt als offizielles Eröffnungsvideo der Riga26. Der Film porträtiert die Vielfalt, Innovationskraft und Menschen der Region.
          </p>
          <div className="mt-6 rounded-xl overflow-hidden border border-border bg-black aspect-video">
            <iframe
              src="https://www.youtube.com/embed/60m3sbsfTz0"
              title="Imagefilm Gewerberegion Uzwil & Oberbüren – Eröffnungsvideo Riga26"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight flex items-center gap-3">
            <Clock className="w-6 h-6 text-primary" />
            Öffnungszeiten für Besucherinnen und Besucher
          </h2>
          <p className="mt-4 text-foreground/80">
            Die Riga26 findet auf dem Sportplatz Schii / Messegelände Schiiwise in Uzwil statt.
          </p>
          <ul className="mt-6 divide-y divide-border rounded-xl border border-border bg-card">
            {[
              ["Donnerstag, 28. Mai 2026", "11:30 – 23:00 Uhr"],
              ["Freitag, 29. Mai 2026", "07:30 – 23:00 Uhr"],
              ["Samstag, 30. Mai 2026", "10:00 – 23:00 Uhr"],
              ["Sonntag, 31. Mai 2026", "09:00 – 17:00 Uhr"],
            ].map(([d, h]) => (
              <li key={d} className="flex items-center justify-between px-5 py-4 text-sm">
                <span className="text-foreground">{d}</span>
                <span className="text-primary font-medium">{h}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-foreground/80">
            <strong>Unser Tipp:</strong> Wenn Sie gezielt mit uns sprechen möchten, besuchen Sie uns direkt am Synaptive Stand B8.
          </p>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight flex items-center gap-3">
            <MapPin className="w-6 h-6 text-primary" />
            Wo ist der Parkplatz der Riga26 in Uzwil?
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Viele Besucherinnen und Besucher suchen nach der besten Zufahrt zur Riga26. Die <strong>Parkplätze</strong> befinden sich in der Nähe des Messegeländes und werden vor Ort signalisiert. Die Einfahrt zum Besucherparkplatz liegt bei folgenden Koordinaten:
          </p>

          <div className="mt-6 rounded-xl border border-primary/40 bg-primary/5 p-6">
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Parkplatz-Einfahrt Riga26</div>
            <div className="mt-2 text-2xl font-light tracking-tight">{PARK_COORDS}</div>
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

          <p className="mt-6 text-foreground/80 leading-relaxed">
            Dort fahren Sie auf die Wiese und parkieren auf dem ausgeschilderten Parkplatzbereich. Von dort gelangen Sie zu Fuss zum Messegelände der Riga26.
          </p>

          <figure className="mt-10">
            <img
              src={rigaMap}
              alt="Lageplan Riga26 Uzwil mit Messegelände, Eingang und Einfahrt Besucherparkplatz"
              className="w-full rounded-xl border border-border"
              loading="lazy"
            />
            <figcaption className="mt-3 text-xs text-foreground/60">
              Lageplan: Messegelände Schiiwise und Einfahrt zum Besucherparkplatz der Riga26 in Uzwil.
            </figcaption>
          </figure>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">Anreise zur Riga26</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Die Riga26 findet auf dem Messegelände Schiiwise in Uzwil statt. Für die Anreise mit dem Auto folgen Sie am besten der Signalisation zur Riga26 und nutzen die ausgeschilderten Parkplätze. Wer mit dem öffentlichen Verkehr anreist, kann den Riga26-Shuttle nutzen, der unter anderem über den Bahnhof Uzwil verkehrt.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Für die Navigation zum Parkplatz empfehlen wir die oben verlinkten Koordinaten, da die genaue Parkplatzeinfahrt über die normale Google-Suche nicht immer eindeutig auffindbar ist.
          </p>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">Synaptive an der Riga26: Stand B8</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Sie möchten Synaptive kennenlernen oder über ein konkretes Projekt sprechen? Dann besuchen Sie uns an der Riga26 am <strong>Stand B8</strong>. Wir freuen uns auf Gespräche rund um visuelle Kommunikation, Markenauftritte und digitale Präsenz.
          </p>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
            {[
              ["Wann", "28. bis 31. Mai 2026"],
              ["Wo", "Messegelände Schiiwise, Uzwil"],
              ["Stand", "B8"],
              ["Parkplatz-Einfahrt", PARK_COORDS],
            ].map(([k, v]) => (
              <div key={k} className="bg-card p-5">
                <dt className="text-xs uppercase tracking-[0.2em] text-primary">{k}</dt>
                <dd className="mt-2 text-foreground">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-16 rounded-2xl border border-border bg-card p-10 text-center">
            <h3 className="text-2xl md:text-3xl font-light tracking-tight">
              Bis bald an der Riga26 in Uzwil
            </h3>
            <p className="mt-4 text-foreground/70 max-w-xl mx-auto">
              Sie können nicht vorbeikommen? Schreiben Sie uns – wir freuen uns auf Ihre Nachricht.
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
