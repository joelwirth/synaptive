import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const prev = useRef(pathname);
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");

  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    setPhase("in");
    // Nach dem reinwischen kurz halten, dann rauswischen
    const outTimer = setTimeout(() => setPhase("out"), 450);
    const doneTimer = setTimeout(() => setPhase("idle"), 1050);
    return () => {
      clearTimeout(outTimer);
      clearTimeout(doneTimer);
    };
  }, [pathname]);

  if (phase === "idle") return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden" aria-hidden="true">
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
        .animate-wipe-in { animation: wipe-in 0.45s cubic-bezier(0.77, 0, 0.18, 1) forwards; }
        .animate-wipe-out { animation: wipe-out 0.55s cubic-bezier(0.77, 0, 0.18, 1) forwards; }
      `}</style>
    </div>
  );
}
