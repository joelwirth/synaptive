import { useEffect, useState } from "react";
import logo from "@/assets/logo-synaptive.svg";

export function SplashScreen() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return true;
    return !sessionStorage.getItem("synaptive_splash_shown");
  });
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    const fadeTimer = setTimeout(() => setFadeOut(true), 2600);
    const hideTimer = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("synaptive_splash_shown", "1");
      document.body.style.overflow = "";
    }, 3000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-background transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <img
        src={logo}
        alt=""
        className="w-48 md:w-64 animate-[splash-pulse_2.4s_ease-in-out_infinite]"
      />
      <style>{`
        @keyframes splash-pulse {
          0%, 100% { opacity: 0.4; transform: scale(0.96); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
