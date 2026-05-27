import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-synaptive.svg";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pt-10 border-t border-border text-sm text-muted-foreground">
          <Link to="/" aria-label="Synaptive home" className="col-span-2 md:col-span-1">
            <img src={logo} alt="Synaptive" className="h-6 w-auto" />
          </Link>
          <div>
            <p className="text-foreground">Synaptive Studio</p>
            <p>Schweizergasse 19</p>
            <p>CH-9244 Niederuzwil</p>
          </div>
          <div>
            <p className="text-foreground">+41 71 232 37 10</p>
            <Link to="/contact" className="hover:text-primary transition-colors">Kontaktformular</Link>
          </div>
          <div>
            <p className="text-foreground">Instagram</p>
            <p>LinkedIn</p>
          </div>
          <div className="text-right md:text-left">
            <p>© 2026 Synaptive Studio</p>
            <p>Impressum · Datenschutz</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
