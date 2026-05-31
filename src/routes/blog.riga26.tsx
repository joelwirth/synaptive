import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import rigaLogo from "@/assets/riga26-logo.png";

const TITLE = "Synaptive an der Riga26 in Uzwil am Stand B8 – mit Eröffnungsvideo Gewerberegion Uzwil & Oberbüren";
const DESCRIPTION =
  "Synaptive ist an der Riga26 in Uzwil am Stand B8. Wir haben das offizielle Eröffnungsvideo der Riga26 – den Imagefilm Gewerberegion Uzwil & Oberbüren – produziert. Alle Infos, Öffnungszeiten und Anfahrt.";
const URL = "https://synaptive.studio/blog/riga26";

export const Route = createFileRoute("/blog/riga26")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Riga26, Riga 2026, Riga Uzwil, Synaptive Riga, Stand B8 Riga, Eröffnungsvideo Riga26, Imagefilm Gewerberegion Uzwil Oberbüren, Aussteller Riga26",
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
              datePublished: "2026-05-20",
              author: { "@type": "Organization", name: "Synaptive Studio" },
              mainEntityOfPage: URL,
              video: {
                "@type": "VideoObject",
                name: "Imagefilm Gewerberegion Uzwil & Oberbüren – Eröffnungsvideo Riga26",
                description:
                  "Offizielles Eröffnungsvideo der Riga26: Imagefilm der Gewerberegion Uzwil & Oberbüren, produziert von Synaptive.",
                uploadDate: "2026-05-20",
                embedUrl: "https://www.youtube.com/embed/60m3sbsfTz0",
                contentUrl: "https://youtu.be/60m3sbsfTz0",
              },
            },
            {
              "@type": "Event",
              name: "Riga26 – Regionale Industrie- & Gewerbeausstellung",
              startDate: "2026-05-28T11:30",
              endDate: "2026-05-31T17:00",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              location: {
                "@type": "Place",
                name: "Messegelände Schiiwise, Uzwil",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Uzwil",
                  addressRegion: "SG",
                  addressCountry: "CH",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 47.440789,
                  longitude: 9.147917,
                },
              },
            },
          ],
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
            Synaptive an der <span className="text-primary">Riga26</span> in Uzwil am Stand B8
          </h1>
          <p className="mt-6 text-lg text-foreground/70">
            Vom 28. bis 31. Mai 2026 findet die <strong>Riga26</strong> – die regionale Industrie- und Gewerbeausstellung Oberuzwil, Uzwil und Oberbüren – auf dem Messegelände Schiiwise in Uzwil statt. Synaptive ist als Aussteller mit dabei. Sie finden uns vor Ort am <strong>Stand B8</strong>.
          </p>

          <div className="mt-10 rounded-xl border border-border bg-white p-10 flex items-center justify-center min-h-[320px]">
            <img
              src={rigaLogo}
              alt="Riga26 – Regionale Industrie- und Gewerbeausstellung Oberuzwil, Uzwil, Oberbüren"
              className="max-h-64 w-auto"
            />
          </div>

          <p className="mt-10 text-foreground/80 leading-relaxed">
            Wir freuen uns auf persönliche Gespräche, neue Kontakte und den Austausch mit Unternehmen, Organisationen und Besucherinnen und Besuchern aus der Region. Am <strong>Stand B8</strong> zeigen wir, wie gute visuelle Kommunikation Marken, Projekte und Auftritte klarer, sichtbarer und wirkungsvoller macht.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Ob Website, Design, Foto, Video, Content oder digitale Kommunikation: Kommen Sie vorbei, sagen Sie Hallo und lernen Sie Synaptive persönlich kennen.
          </p>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">
            Eröffnungsvideo Riga26: Imagefilm Gewerberegion Uzwil & Oberbüren
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Wir durften für die Riga26 den Imagefilm <strong>Gewerberegion Uzwil & Oberbüren</strong> produzieren – gezeigt als offizielles <strong>Eröffnungsvideo der Riga26</strong>. Der Film porträtiert die Vielfalt, Innovationskraft und Menschen der Region und macht sichtbar, was diesen Wirtschaftsraum auszeichnet.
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
          <p className="mt-6 text-foreground/80 leading-relaxed">
            Für uns ein besonderes Projekt: Ein Imagefilm, der nicht nur ein Unternehmen, sondern eine ganze Region erzählt – und der als Eröffnungsmoment der Riga26 ein grosses Publikum erreicht.
          </p>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight flex items-center gap-3">
            <Clock className="w-6 h-6 text-primary" />
            Öffnungszeiten Riga26
          </h2>
          <ul className="mt-6 divide-y divide-border rounded-xl border border-border bg-card">
            {[
              ["Donnerstag, 28. Mai 2026", "11:30 – 20:00 Uhr"],
              ["Freitag, 29. Mai 2026", "07:30 – 20:00 Uhr"],
              ["Samstag, 30. Mai 2026", "10:00 – 20:00 Uhr"],
              ["Sonntag, 31. Mai 2026", "09:00 – 17:00 Uhr"],
            ].map(([d, h]) => (
              <li key={d} className="flex items-center justify-between px-5 py-4 text-sm">
                <span className="text-foreground">{d}</span>
                <span className="text-primary font-medium">{h}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-foreground/70">
            Hinweis: Die Ausstellungshallen sind von Donnerstag bis Samstag jeweils bis 20:00 Uhr geöffnet. Festwirtschaft und Rahmenprogramm laufen darüber hinaus.
          </p>
          <p className="mt-6 text-foreground/80">
            <strong>Unser Tipp:</strong> Wenn Sie gezielt mit uns sprechen möchten, besuchen Sie uns direkt am Synaptive Stand B8.
          </p>


          {/* Kurzer Parking-Hinweis mit Verlinkung auf den dedizierten Parkplatz-Post */}
          <div className="mt-14 rounded-2xl border border-primary/40 bg-primary/5 p-6 md:p-8">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
              <MapPin className="w-4 h-4" />
              Anreise & Parkplatz
            </div>
            <h3 className="mt-3 text-xl md:text-2xl font-light tracking-tight">
              Parkplatz Riga26 in Uzwil – so finden Sie die Einfahrt
            </h3>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              Die genaue Einfahrt zum Besucherparkplatz der Riga26 ist über die normale Google-Suche nicht eindeutig auffindbar. In einem separaten Beitrag haben wir Lageplan, Koordinaten und Google-Maps-Link für die Anfahrt zusammengestellt.
            </p>
            <Link
              to="/blog/parkplatz-riga26"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Zum Parkplatz- & Anfahrts-Beitrag
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">Besuchen Sie uns am Stand B8</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Sie möchten Synaptive kennenlernen oder über ein konkretes Projekt sprechen? Dann besuchen Sie uns an der Riga26 am <strong>Stand B8</strong>. Wir freuen uns auf Gespräche rund um visuelle Kommunikation, Markenauftritte, Websites und digitale Präsenz.
          </p>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
            {[
              ["Wann", "28. bis 31. Mai 2026"],
              ["Wo", "Messegelände Schiiwise, Uzwil"],
              ["Stand", "B8"],
              ["Eröffnungsvideo", "Imagefilm Gewerberegion Uzwil & Oberbüren"],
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
              to="/kontakt"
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
