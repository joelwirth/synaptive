import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo-synaptive.svg";
import { cases } from "@/lib/cases";
import { posts } from "@/lib/posts";

type MegaItem = {
  title: string;
  subtitle?: string;
  href: string;
  image?: string;
  imageFit?: "cover" | "contain";
};

type NavItem = {
  label: string;
  to: string;
  hash?: string;
  mega?: { items: MegaItem[]; moreHref: string; moreLabel: string };
};

const projekteItems: MegaItem[] = cases.slice(0, 3).map((c) => ({
  title: `${c.title} ${c.titleAccent}`,
  subtitle: `${c.client} · ${c.year}`,
  href: `/projekte/${c.slug}`,
  image: c.heroImage,
  imageFit: "cover",
}));

const blogItems: MegaItem[] = posts.slice(0, 3).map((p) => ({
  title: p.title,
  subtitle: `${p.category} · ${p.date}`,
  href: p.href,
  image: p.image,
  imageFit: p.imageFit,
}));

const nav: NavItem[] = [
  {
    label: "Projekte",
    to: "/projekte",
    mega: { items: projekteItems, moreHref: "/projekte", moreLabel: "Alle Projekte" },
  },
  { label: "Services", to: "/", hash: "services" },
  { label: "Über uns", to: "/ueber-uns" },
  { label: "Kontakt", to: "/kontakt" },
  {
    label: "Blog",
    to: "/blog",
    mega: { items: blogItems, moreHref: "/blog", moreLabel: "Alle Beiträge" },
  },
];

export function Header({ activeCase = false }: { activeCase?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMega(null), 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] transition-colors duration-300 ${
          scrolled || open || openMega
            ? "bg-background/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
            : "bg-transparent"
        }`}

      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-3 md:py-6 flex items-center justify-between">
          <Link to="/" aria-label="Synaptive home" className="flex items-center relative z-[60]" onClick={() => setOpen(false)}>
            <img src={logo} alt="Synaptive" className="h-7 md:h-7 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {nav.map((n) => {
              const isMega = !!n.mega;
              const isOpen = openMega === n.label;
              return (
                <div
                  key={n.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (isMega) {
                      cancelClose();
                      setOpenMega(n.label);
                    }
                  }}
                  onMouseLeave={() => {
                    if (isMega) scheduleClose();
                  }}
                >
                  <Link
                    to={n.to}
                    hash={n.hash}
                    data-cursor="hide"
                    data-text={n.label}
                    onClick={() => setOpenMega(null)}
                    className={`nav-link relative inline-flex items-center gap-1 whitespace-nowrap py-1 transition-colors duration-200 ${
                      activeCase && n.label === "Projekte" ? "text-primary" : "text-foreground/80 hover:text-foreground"
                    }`}
                    aria-haspopup={isMega || undefined}
                    aria-expanded={isMega ? isOpen : undefined}
                  >
                    <span>{n.label}</span>
                    {isMega && (
                      <ChevronDown
                        className={`w-3 h-3 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>
          <Link
            to="/kontakt"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors"
          >
            Let's create
            <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="w-3 h-3" />
            </span>
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={open ? "Menü schliessen" : "Menü öffnen"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden relative z-[70] -mr-1.5 p-1.5 text-primary hover:opacity-80 transition-opacity flex items-center justify-center"
          >
            <span className="relative block w-6 h-5">
              <span className={`absolute left-0 top-0 block h-0.5 w-6 bg-current transition-transform duration-300 ease-out ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`absolute left-0 top-2 block h-0.5 w-6 bg-current transition-opacity duration-200 ease-out ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 top-4 block h-0.5 w-6 bg-current transition-transform duration-300 ease-out ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        {/* Desktop mega menu panel */}
        {nav.map((n) => {
          if (!n.mega) return null;
          const isOpen = openMega === n.label;
          return (
            <div
              key={`mega-${n.label}`}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className={`hidden md:block absolute left-0 right-0 top-full transition-all duration-200 ${
                isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="mx-auto max-w-7xl px-6 lg:px-10 pb-8">
                <div className="rounded-2xl border border-white/10 bg-background shadow-[0_20px_60px_rgba(0,0,0,0.4)] p-6">
                  <div className="flex items-stretch gap-4">
                    <div className="grid grid-cols-3 gap-4 flex-1">
                      {n.mega.items.map((it) => (
                        <Link
                          key={it.href}
                          to={it.href as "/"}
                          onClick={() => setOpenMega(null)}
                          className="group rounded-xl overflow-hidden border border-border bg-card hover:border-primary transition-colors"
                        >
                          <div className={`aspect-[16/10] relative overflow-hidden ${it.imageFit === "contain" ? "bg-white" : "bg-muted"}`}>
                            {it.image && (
                              <img
                                src={it.image}
                                alt={it.title}
                                loading="lazy"
                                className={`absolute inset-0 w-full h-full ${
                                  it.imageFit === "contain" ? "object-contain p-4" : "object-cover group-hover:scale-105 transition-transform duration-700"
                                }`}
                              />
                            )}
                          </div>
                          <div className="p-4">
                            {it.subtitle && (
                              <p className="text-[10px] uppercase tracking-widest text-primary">{it.subtitle}</p>
                            )}
                            <p className="mt-1.5 text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors">
                              {it.title}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <Link
                      to={n.mega.moreHref as "/"}
                      onClick={() => setOpenMega(null)}
                      className="group w-32 shrink-0 rounded-xl overflow-hidden border border-dashed border-primary/40 bg-card hover:border-primary transition-colors flex flex-col"
                    >
                      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-primary/15 to-transparent">
                        <ArrowRight className="w-10 h-10 text-primary transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                      <div className="p-4">
                        <p className="text-[10px] uppercase tracking-widest text-primary">Mehr</p>
                        <p className="mt-1.5 text-sm font-medium">{n.mega.moreLabel}</p>
                      </div>
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`md:hidden fixed inset-0 z-[55] transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-background" />
        <nav className="relative h-full overflow-y-auto flex flex-col px-8 pt-28 pb-12 gap-5">
          {nav.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              hash={n.hash}
              onClick={() => setOpen(false)}
              className={`text-3xl font-light tracking-tight ${
                activeCase && n.label === "Projekte" ? "text-primary" : "text-foreground hover:text-primary transition-colors"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/kontakt"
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
