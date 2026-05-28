import { useEffect, useState } from "react";
import logo from "@/assets/logo-synaptive.svg";

const DURATION = 3000;

export function SplashScreen() {
  // Render nothing on server to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    if (sessionStorage.getItem("synaptive_splash_shown")) return;
    setShow(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-out cubic: schnell starten, im letzten Stück deutlich langsamer
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) raf = requestAnimationFrame(tick);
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

  if (!mounted || !show) return null;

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
          className="h-full bg-primary"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}
