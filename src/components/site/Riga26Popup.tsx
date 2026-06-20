import { useEffect, useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { X, ArrowRight, MapPin } from "lucide-react";

const STORAGE_KEY = "riga26-popup-dismissed";
const DELAY_MS = 3000;

export function Riga26Popup() {
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Don't show on the Riga blog posts or the case study itself
    if (
      location.pathname.startsWith("/blog/riga26") ||
      location.pathname.startsWith("/blog/parkplatz-riga26") ||
      location.pathname.startsWith("/projekte/riga26-imagefilm")
    ) {
      return;
    }
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const t = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(t);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/70 px-4 py-8 animate-fade-in"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-labelledby="riga26-popup-title"
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-border bg-background shadow-2xl animate-scale-in overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Schliessen"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur border border-border text-foreground/70 hover:text-foreground hover:bg-background transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 md:p-8">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
            <MapPin className="h-3.5 w-3.5" />
            Riga26 · Stand B8
          </div>
          <h2
            id="riga26-popup-title"
            className="mt-3 text-2xl md:text-3xl font-light tracking-tight"
          >
            Wir waren an der <span className="text-primary">Riga 2026</span> – danke für Ihren Besuch!
          </h2>
          <p className="mt-3 text-sm md:text-base text-foreground/70 leading-relaxed">
            Wir durften das offizielle Eröffnungsvideo der Riga26 produzieren – ein Imagefilm der Gewerberegion Uzwil & Oberbüren.
          </p>

          <div className="mt-5 aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
            <iframe
              src="https://www.youtube.com/embed/60m3sbsfTz0"
              title="Eröffnungsvideo Riga26 – Imagefilm Gewerberegion Uzwil & Oberbüren"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
          <p className="mt-3 text-xs text-foreground/60">
            Eröffnungsvideo der Riga26: Imagefilm Gewerberegion Uzwil & Oberbüren – produziert von Synaptive.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                close();
                navigate({ to: "/projekte/$slug", params: { slug: "riga26-imagefilm" } });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Zur Case Study
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                close();
                navigate({ to: "/blog/riga26" });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card text-foreground px-5 py-3 text-sm font-medium hover:border-primary transition-colors"
            >
              Zum Blogbeitrag
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
