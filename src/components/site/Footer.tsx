import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-synaptive.svg";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight max-w-2xl">
            Let's create something amazing <span className="text-primary">together.</span>
          </h2>
          <a
            href="mailto:hello@synaptive.studio"
            className="inline-flex items-center gap-3 self-start rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
          >
            Get in touch
            <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="w-3 h-3" />
            </span>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pt-10 border-t border-border text-sm text-muted-foreground">
          <Link to="/" aria-label="Synaptive home" className="col-span-2 md:col-span-1">
            <img src={logo} alt="Synaptive" className="h-6 w-auto" />
          </Link>
          <div>
            <p className="text-foreground">Studio in St. Gallen</p>
            <p>Switzerland</p>
          </div>
          <div>
            <p className="text-foreground">hello@synaptive.studio</p>
            <p>+41 79 123 45 67</p>
          </div>
          <div>
            <p className="text-foreground">Instagram</p>
            <p>LinkedIn</p>
          </div>
          <div className="text-right md:text-left">
            <p>© 2026 Synaptive Studio</p>
            <p>Imprint · Privacy</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
