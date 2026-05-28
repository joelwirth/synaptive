import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/logo-synaptive.svg";

const nav = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/#services" },
  { label: "Über uns", to: "/about" },
  { label: "Contact", to: "/contact" },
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
          scrolled || open
            ? "bg-background/40 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-3 md:py-6 flex items-center justify-between">
          <Link to="/" aria-label="Synaptive home" className="flex items-center relative z-[60]" onClick={() => setOpen(false)}>
            <img src={logo} alt="Synaptive" className="h-7 md:h-7 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {nav.map((n) => {
              const isHash = n.to.includes("#");
              const className = `nav-link relative inline-block py-1 transition-colors duration-200 ${
                activeCase && n.label === "Work" ? "text-primary" : "text-foreground/80 hover:text-foreground"
              }`;
              return isHash ? (
                <a key={n.label} href={n.to} data-cursor="hide" data-text={n.label} className={className}>
                  {n.label}
                </a>
              ) : (
                <Link key={n.label} to={n.to} data-cursor="hide" data-text={n.label} className={className}>
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors"
          >
            Let's create
            <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="w-3 h-3" />
            </span>
          </Link>


          {/* Mobile hamburger - animates to X */}
          <button
            type="button"
            aria-label={open ? "Menü schliessen" : "Menü öffnen"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden relative z-[70] -mr-1.5 p-1.5 text-primary hover:opacity-80 transition-opacity flex items-center justify-center"
          >
            <span className="relative block w-6 h-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-6 bg-current transition-transform duration-300 ease-out ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-2 block h-0.5 w-6 bg-current transition-opacity duration-200 ease-out ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-4 block h-0.5 w-6 bg-current transition-transform duration-300 ease-out ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile menu overlay - outside header to avoid backdrop-filter containing block */}
      <div
        className={`md:hidden fixed inset-0 z-[55] transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-background" />
        <nav className="relative h-full overflow-y-auto flex flex-col px-8 pt-28 pb-12 gap-5">
          {nav.map((n) => {
            const isHash = n.to.includes("#");
            const className = `text-3xl font-light tracking-tight ${
              activeCase && n.label === "Work" ? "text-primary" : "text-foreground hover:text-primary transition-colors"
            }`;
            return isHash ? (
              <a key={n.label} href={n.to} onClick={() => setOpen(false)} className={className}>
                {n.label}
              </a>
            ) : (
              <Link key={n.label} to={n.to} onClick={() => setOpen(false)} className={className}>
                {n.label}
              </Link>
            );
          })}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-primary text-primary-foreground px-6 py-3 text-base font-medium"
          >
            Let's create
            <ArrowRight className="w-4 h-4" />
          </Link>

        </nav>
      </div>
    </>
  );
}

