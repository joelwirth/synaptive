import { useEffect, useState } from "react";
import { MessageCircle, Phone, Mail, X } from "lucide-react";

const PHONE = "+41 79 123 45 67";
const PHONE_HREF = "tel:+41791234567";

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [tipDismissed, setTipDismissed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!tipDismissed && !open) setShowTip(true);
    }, 5000);
    return () => clearTimeout(t);
  }, [tipDismissed, open]);

  const handleWrite = () => {
    setOpen(false);
    setShowTip(false);
    setTipDismissed(true);
    if (typeof window !== "undefined") {
      window.location.hash = "#contact";
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 print:hidden">
      {/* Expanded panel */}
      {open && (
        <div className="animate-scale-in origin-bottom-right rounded-2xl bg-background border border-border shadow-2xl p-2 min-w-[220px]">
          <button
            onClick={handleWrite}
            className="w-full flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-muted transition-colors text-left"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-primary/15 text-primary">
              <Mail className="w-4 h-4" />
            </span>
            <span className="text-sm font-medium text-foreground">Schreiben</span>
          </button>
          <a
            href={PHONE_HREF}
            className="w-full flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-muted transition-colors"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-primary/15 text-primary">
              <Phone className="w-4 h-4" />
            </span>
            <span className="text-sm font-medium text-foreground">Anrufen</span>
          </a>
        </div>
      )}

      {/* Tooltip + button row */}
      <div className="flex items-end gap-2">
        {showTip && !open && (
          <div className="relative animate-fade-in rounded-full bg-foreground text-background pl-4 pr-8 py-2 text-sm font-medium shadow-lg">
            Kontakt aufnehmen
            <button
              aria-label="Schliessen"
              onClick={(e) => {
                e.stopPropagation();
                setShowTip(false);
                setTipDismissed(true);
              }}
              className="absolute top-1/2 -translate-y-1/2 right-2 w-5 h-5 grid place-items-center rounded-full hover:bg-background/20"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <button
          aria-label={open ? "Kontakt schliessen" : "Kontakt öffnen"}
          onClick={() => {
            setOpen((v) => !v);
            setShowTip(false);
            setTipDismissed(true);
          }}
          className="relative grid place-items-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-[0_10px_30px_-5px_rgba(215,255,63,0.5)] hover:scale-105 transition-transform"
        >
          {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
