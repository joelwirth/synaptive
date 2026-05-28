import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const prev = useRef(pathname);
  const [active, setActive] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    setRunId((id) => id + 1);
    setActive(true);
    const doneTimer = setTimeout(() => setActive(false), 1250);
    return () => {
      clearTimeout(doneTimer);
    };
  }, [pathname]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden" aria-hidden="true">
      <div
        key={runId}
        className="absolute inset-y-0 left-0 w-full bg-primary will-change-transform animate-wipe-through"
      />
      <style>{`
        @keyframes wipe-through {
          0% { transform: translateX(-101%); }
          42% { transform: translateX(0%); }
          58% { transform: translateX(0%); }
          100% { transform: translateX(101%); }
        }
        .animate-wipe-through { animation: wipe-through 1.2s cubic-bezier(0.77, 0, 0.18, 1) forwards; }
      `}</style>
    </div>
  );
}
