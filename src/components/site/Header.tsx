import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/logo-synaptive.svg";

const nav = [
  { label: "Work", to: "/#work" },
  { label: "Services", to: "/#services" },
  { label: "Studio", to: "/#studio" },
  { label: "Case Studies", to: "/case-studies/moehl" },
  { label: "Contact", to: "/#contact" },
];

export function Header({ activeCase = false }: { activeCase?: boolean }) {
  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex items-center justify-between">
        <Link to="/" aria-label="Synaptive home" className="block">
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
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors"
        >
          Let's create
          <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
            <ArrowRight className="w-3 h-3" />
          </span>
        </a>
      </div>
    </header>
  );
}
