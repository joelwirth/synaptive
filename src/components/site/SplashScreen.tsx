import { useEffect, useState } from "react";
import logo from "@/assets/logo-synaptive.svg";

const DURATION = 3000;

export function SplashScreen() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return true;
    return !sessionStorage.getItem("synaptive_splash_shown");
  });
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const fadeTimer = setTimeout(() => setFadeOut(true), DURATION - 400);
    const hideTimer = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("synaptive_splash_shown", "1");
      document.body.style.overflow = "";
    }, DURATION);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <img src={logo} alt="" className="w-48 md:w-64" />
      <div className="mt-8 h-[2px] w-48 md:w-64 overflow-hidden rounded-full bg-border/40">
        <div
          className="h-full bg-primary transition-[width] duration-100 ease-linear"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}
