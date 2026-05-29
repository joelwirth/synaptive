import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin, Clock, Navigation, Car } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import rigaMap from "@/assets/riga26-map.webp";
import rigaLogo from "@/assets/riga26-logo.png";

const TITLE = "Parkplatz Riga26 Uzwil: Anfahrt, Einfahrt & Besucherparkplatz | Synaptive Stand B8";
const DESCRIPTION =
  "Parkplatz Riga26 in Uzwil: Hier finden Sie die genaue Einfahrt zum Besucherparkplatz, Anfahrt, Lageplan, Öffnungszeiten und den direkten Google-Maps-Link. Synaptive ist am Stand B8.";
const URL = "https://synaptive.studio/blog/riga26";
const PARK_COORDS = "47.440789, 9.147917";
const PARK_MAPS = "https://www.google.com/maps/search/?api=1&query=47.440789,9.147917";

export const Route = createFileRoute("/blog/riga26")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Parkplatz Riga, Parkplatz Riga26, Riga parkieren, Riga Uzwil parken, Parkplatz Riga 2026, Besucherparkplatz Riga26, Anfahrt Riga26, Riga26 Uzwil, Schiiwise Uzwil, Synaptive Riga26 Stand B8",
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
                hasMap: PARK_MAPS,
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
            {
              "@type": "Place",
              name: "Besucherparkplatz Riga26 Uzwil",
              description:
                "Besucherparkplatz und Einfahrt zum Parkplatz der Riga26 auf dem Messegelände Schiiwise in Uzwil.",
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
                    text: "Der Besucherparkplatz der Riga26 liegt direkt beim Messegelände Schiiwise in Uzwil. Die Einfahrt zum Parkplatz befindet sich bei den Koordinaten 47.440789, 9.147917. Über Google Maps öffnen: " +
                      PARK_MAPS,
                  },
                },
                {
                  "@type": "Question",
                  name: "Wie finde ich die Einfahrt zum Parkplatz der Riga26?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Die normale Google-Suche nach 'Parkplatz Riga' zeigt die Einfahrt nicht zuverlässig an. Nutzen Sie deshalb den direkten Google-Maps-Link mit den Koordinaten 47.440789, 9.147917 – damit gelangen Sie ohne Umwege zur Besucherparkplatz-Einfahrt der Riga26.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Kann man an der Riga26 in Uzwil gratis parkieren?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Die Riga26 stellt ausgeschilderte Besucherparkplätze in der Nähe des Messegeländes Schiiwise in Uzwil zur Verfügung. Folgen Sie vor Ort der Signalisation oder fahren Sie die Einfahrt direkt über die Koordinaten 47.440789, 9.147917 an.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Wie komme ich mit dem ÖV an die Riga26?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Mit dem öffentlichen Verkehr reisen Sie bis zum Bahnhof Uzwil. Von dort verkehrt ein Riga26-Shuttle direkt zum Messegelände Schiiwise.",
                  },
                },
              ],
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
            Parkplatz <span className="text-primary">Riga26</span> Uzwil: Einfahrt, Anfahrt & Stand B8
          </h1>
          <p className="mt-6 text-lg text-foreground/70">
            Auf der Suche nach dem <strong>Parkplatz der Riga26</strong> in Uzwil? Auf dieser Seite finden Sie die genaue Einfahrt zum Besucherparkplatz, einen direkten Google-Maps-Link, den Lageplan, die Öffnungszeiten und alle Infos zur Anfahrt. Synaptive ist als Aussteller vor Ort – am <strong>Stand B8</strong>.
          </p>

          {/* Quick parking CTA — was Besucher zuerst sehen sollen */}
          <div className="mt-10 rounded-2xl border border-primary/40 bg-primary/5 p-6 md:p-8">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
              <Car className="w-4 h-4" />
              Parkplatz Riga26 – direkte Einfahrt
            </div>
            <h2 className="mt-3 text-2xl md:text-3xl font-light tracking-tight">
              Einfahrt Besucherparkplatz: {PARK_COORDS}
            </h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              Die Parkplatz-Einfahrt der Riga26 in Uzwil ist über die normale Google-Suche nach „Parkplatz Riga" nicht eindeutig auffindbar. Nutzen Sie deshalb diesen direkten Link – damit fahren Sie ohne Umwege auf den Besucherparkplatz.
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
            Wo ist der Parkplatz der Riga26 in Uzwil?
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Die <strong>Besucherparkplätze der Riga26</strong> befinden sich direkt beim Messegelände Schiiwise in Uzwil. Wer mit dem Auto anreist, sucht häufig nach „Parkplatz Riga", „Riga parkieren" oder „Parkplatz Riga26 Uzwil" – die genaue Einfahrt zum Parkplatz ist über die normale Google-Suche jedoch nicht immer eindeutig zu finden.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Auf dem folgenden Lageplan sehen Sie das Messegelände, den Eingang und die Einfahrt zum offiziellen Besucherparkplatz der Riga26:
          </p>

          <figure className="mt-8">
            <img
              src={rigaMap}
              alt="Lageplan Riga26 Uzwil mit Messegelände Schiiwise, Eingang und Einfahrt zum Besucherparkplatz"
              className="w-full rounded-xl border border-border"
              loading="lazy"
            />
            <figcaption className="mt-3 text-xs text-foreground/60">
              Lageplan: Messegelände Schiiwise und Einfahrt zum Besucherparkplatz der Riga26 in Uzwil.
            </figcaption>
          </figure>

          <p className="mt-8 text-foreground/80 leading-relaxed">
            Folgen Sie der Einfahrt auf die Wiese und parkieren Sie auf dem ausgeschilderten Parkplatzbereich. Von dort gelangen Sie in wenigen Minuten zu Fuss zum Messegelände der Riga26. Die exakten Koordinaten der Parkplatz-Einfahrt:
          </p>

          <div className="mt-6 rounded-xl border border-primary/40 bg-primary/5 p-6">
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Koordinaten Parkplatz-Einfahrt Riga26</div>
            <div className="mt-2 text-2xl font-light tracking-tight">{PARK_COORDS}</div>
            <a
              href={PARK_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Navigation className="w-4 h-4" />
              Route zum Parkplatz Riga26 starten
            </a>
          </div>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">Anfahrt zur Riga26 in Uzwil</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Die Riga26 findet auf dem Messegelände Schiiwise in Uzwil statt. Für die <strong>Anfahrt mit dem Auto</strong> folgen Sie der lokalen Signalisation zur Riga26 oder nutzen Sie direkt die oben verlinkten Koordinaten zur Parkplatz-Einfahrt. Mit dem <strong>öffentlichen Verkehr</strong> reisen Sie bis Bahnhof Uzwil – von dort verkehrt der Riga26-Shuttle direkt zum Messegelände.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Tipp: Wer „Parkplatz Riga", „Riga parkieren" oder „Parkplatz Riga 2026" googelt, landet oft nicht direkt bei der Einfahrt. Speichern Sie sich deshalb am besten den Google-Maps-Link oben ab oder geben Sie die Koordinaten <strong>{PARK_COORDS}</strong> direkt im Navi ein.
          </p>

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight flex items-center gap-3">
            <Clock className="w-6 h-6 text-primary" />
            Öffnungszeiten Riga26 für Besucherinnen und Besucher
          </h2>
          <p className="mt-4 text-foreground/80">
            Die Riga26 ist an vier Tagen geöffnet – planen Sie Ihren Besuch und Ihren Parkplatz entsprechend:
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

          <h2 className="mt-14 text-2xl md:text-3xl font-light tracking-tight">Synaptive an der Riga26: Stand B8</h2>
          <div className="mt-6 rounded-xl border border-border bg-white p-10 flex items-center justify-center min-h-[320px]">
            <img
              src={rigaLogo}
              alt="Riga26 – Regionale Industrie- und Gewerbeausstellung Oberuzwil, Uzwil, Oberbüren"
              className="max-h-64 w-auto"
            />
          </div>
          <p className="mt-8 text-foreground/80 leading-relaxed">
            Sie möchten Synaptive kennenlernen oder über ein konkretes Projekt sprechen? Dann besuchen Sie uns an der Riga26 am <strong>Stand B8</strong>. Wir freuen uns auf Gespräche rund um visuelle Kommunikation, Markenauftritte, Websites und digitale Präsenz – genau das, was Ihrem Unternehmen auch hilft, online besser gefunden zu werden.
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

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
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
