import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/logo-synaptive.svg";

const nav = [
  { label: "Work", to: "/#work" },
  { label: "Services", to: "/#services" },
  { label: "Studio", to: "/#studio" },
  { label: "Case Studies", to: "/case-studies/moehl" },
  { label: "Contact", to: "/#contact" },
];

export function Header({ activeCase = false }: { activeCase?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-background/40 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex items-center justify-between">
        <Link to="/" aria-label="Synaptive home" className="block relative z-[60]" onClick={() => setOpen(false)}>
          <img src={logo} alt="Synaptive" className="h-7 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.to}
              data-cursor="hide"
              data-text={n.label}
              className={`nav-link relative inline-block py-1 transition-colors duration-200 ${
                activeCase && n.label === "Case Studies" ? "text-primary" : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="/#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors"
        >
          Let's create
          <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
            <ArrowRight className="w-3 h-3" />
          </span>
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? "Menü schliessen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="md:hidden relative z-[60] grid place-items-center w-11 h-11 rounded-full bg-primary text-primary-foreground hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="relative block w-5 h-[14px]">
            <span
              className={`absolute left-0 top-0 h-[2px] w-full bg-current rounded-full transition-all duration-300 ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 h-[2px] w-full bg-current rounded-full transition-all duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 bottom-0 h-[2px] w-full bg-current rounded-full transition-all duration-300 ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`md:hidden fixed inset-0 top-0 z-40 transition-all duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-background/95 backdrop-blur-2xl" />
        <nav className="relative h-full flex flex-col justify-center px-8 gap-2">
          {nav.map((n, i) => (
            <a
              key={n.label}
              href={n.to}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
              className={`text-4xl font-semibold tracking-tight transition-all duration-500 ${
                open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              } ${activeCase && n.label === "Case Studies" ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              {n.label}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${100 + nav.length * 60}ms` : "0ms" }}
            className={`mt-8 inline-flex items-center gap-3 self-start rounded-full bg-primary text-primary-foreground px-6 py-3 text-base font-medium transition-all duration-500 ${
              open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Let's create
            <ArrowRight className="w-4 h-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
