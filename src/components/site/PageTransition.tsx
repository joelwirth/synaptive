import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

export function PageTransition() {
  const status = useRouterState({ select: (s) => s.status });
  const location = useRouterState({ select: (s) => s.location.pathname });
  const [animating, setAnimating] = useState(false);
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    if (status === "pending") {
      setPhase("in");
      setAnimating(true);
    } else if (animating) {
      // Route resolved → play out
      const t = setTimeout(() => setPhase("out"), 150);
      const end = setTimeout(() => setAnimating(false), 900);
      return () => {
        clearTimeout(t);
        clearTimeout(end);
      };
    }
  }, [status, location, animating]);

  if (!animating) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden" aria-hidden="true">
      <div
        className={`absolute inset-y-0 left-0 w-full bg-primary will-change-transform ${
          phase === "in" ? "animate-wipe-in" : "animate-wipe-out"
        }`}
      />
      <style>{`
        @keyframes wipe-in {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0%); }
        }
        @keyframes wipe-out {
          0% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
        .animate-wipe-in { animation: wipe-in 0.45s cubic-bezier(0.77, 0, 0.18, 1) forwards; }
        .animate-wipe-out { animation: wipe-out 0.55s cubic-bezier(0.77, 0, 0.18, 1) forwards; }
      `}</style>
    </div>
  );
}
