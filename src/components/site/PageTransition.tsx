import { useEffect, useState } from "react";
import { useRouter } from "@tanstack/react-router";

const WIPE_IN_MS = 450;
const HOLD_MS = 80;
const WIPE_OUT_MS = 550;

export function PageTransition() {
  const router = useRouter();
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      if (
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#")
      )
        return;

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      // Same page (only hash change) – let default behaviour run.
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      )
        return;

      e.preventDefault();
      e.stopPropagation();

      const dest = url.pathname + url.search + url.hash;

      setPhase("in");
      // After wipe-in fully covers the screen, swap the page underneath,
      // then immediately start the wipe-out reveal.
      window.setTimeout(() => {
        router.history.push(dest);
        // Reset scroll while screen is covered so the new page starts at top.
        window.scrollTo(0, 0);
        window.setTimeout(() => setPhase("out"), HOLD_MS);
        window.setTimeout(() => setPhase("idle"), HOLD_MS + WIPE_OUT_MS);
      }, WIPE_IN_MS);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  if (phase === "idle") return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={`absolute inset-y-0 left-0 w-full bg-primary will-change-transform ${
          phase === "in" ? "animate-wipe-in" : "animate-wipe-out"
        }`}
      />
      <style>{`
        @keyframes wipe-in {
          0% { transform: translateX(-101%); }
          100% { transform: translateX(0%); }
        }
        @keyframes wipe-out {
          0% { transform: translateX(0%); }
          100% { transform: translateX(101%); }
        }
        .animate-wipe-in { animation: wipe-in ${WIPE_IN_MS}ms cubic-bezier(0.77, 0, 0.18, 1) forwards; }
        .animate-wipe-out { animation: wipe-out ${WIPE_OUT_MS}ms cubic-bezier(0.77, 0, 0.18, 1) forwards; }
      `}</style>
    </div>
  );
}
