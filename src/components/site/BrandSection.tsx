import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import logoUrl from "@/assets/logo-synaptive.svg";

const colors = [
  { name: "Primary Black", hex: "#050505", role: "Background" },
  { name: "Secondary Black", hex: "#0D0D0D", role: "Surface / Card" },
  { name: "Accent Lime", hex: "#D7FF3F", role: "Primary Accent" },
  { name: "White", hex: "#F5F5F3", role: "Foreground" },
];

const pngSizes = [256, 512, 1024, 2048];

function download(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

async function downloadSvg() {
  const res = await fetch(logoUrl);
  const text = await res.text();
  const blob = new Blob([text], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  download(url, "synaptive-logo.svg");
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function downloadPng(size: number, bg: "transparent" | "dark" | "light" = "transparent") {
  const res = await fetch(logoUrl);
  const text = await res.text();
  const blob = new Blob([text], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = url;
  });
  const ratio = img.width / img.height || 4;
  const w = size;
  const h = Math.round(size / ratio);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  if (bg === "dark") {
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, w, h);
  } else if (bg === "light") {
    ctx.fillStyle = "#F5F5F3";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, 0, 0, w, h);
  URL.revokeObjectURL(url);
  canvas.toBlob((b) => {
    if (!b) return;
    const u = URL.createObjectURL(b);
    download(u, `synaptive-logo-${size}-${bg}.png`);
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }, "image/png");
}

function ColorSwatch({ name, hex, role }: { name: string; hex: string; role: string }) {
  const [copied, setCopied] = useState(false);
  const isLight = hex.toLowerCase() === "#f5f5f3" || hex.toLowerCase() === "#d7ff3f";

  const copy = async () => {
    await navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group text-left border border-border bg-card hover:border-primary transition-colors flex flex-col"
    >
      <div
        className="aspect-[4/3] w-full flex items-end justify-between p-4"
        style={{ backgroundColor: hex, color: isLight ? "#050505" : "#F5F5F3" }}
      >
        <span className="text-xs tracking-[0.2em] uppercase opacity-70">{role}</span>
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4 opacity-0 group-hover:opacity-70 transition-opacity" />}
      </div>
      <div className="p-4 flex items-center justify-between">
        <div>
          <p className="font-medium text-sm">{name}</p>
          <p className="text-xs text-muted-foreground font-mono mt-1">{hex}</p>
        </div>
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground group-hover:text-primary transition-colors">
          {copied ? "Copied" : "Copy"}
        </span>
      </div>
    </button>
  );
}

export function BrandSection() {
  const [bg, setBg] = useState<"transparent" | "dark" | "light">("transparent");
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // preload svg
    fetch(logoUrl).catch(() => {});
  }, []);

  return (
    <section id="brand" className="py-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-6">Brand</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
            Farben & Logo zum Download
          </h2>
          <p className="mt-6 text-muted-foreground">
            Unsere Markenfarben mit einem Klick kopieren. Logo als SVG oder PNG in
            verschiedenen Grössen herunterladen.
          </p>
        </div>

        {/* Colors */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {colors.map((c) => (
            <ColorSwatch key={c.hex} {...c} />
          ))}
        </div>

        {/* Logo + Favicon downloads */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Logo card */}
          <div className="border border-border bg-card p-6 md:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground">Logo</p>
              <div className="flex gap-1 border border-border p-1">
                {(["transparent", "dark", "light"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setBg(opt)}
                    className={`text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 transition-colors ${
                      bg === opt
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={previewRef}
              className="flex-1 min-h-[200px] flex items-center justify-center p-10 mb-6 border border-border"
              style={{
                backgroundColor:
                  bg === "dark" ? "#050505" : bg === "light" ? "#F5F5F3" : "transparent",
                backgroundImage:
                  bg === "transparent"
                    ? "linear-gradient(45deg, #1a1a1a 25%, transparent 25%), linear-gradient(-45deg, #1a1a1a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1a1a1a 75%), linear-gradient(-45deg, transparent 75%, #1a1a1a 75%)"
                    : undefined,
                backgroundSize: bg === "transparent" ? "20px 20px" : undefined,
                backgroundPosition:
                  bg === "transparent" ? "0 0, 0 10px, 10px -10px, -10px 0px" : undefined,
              }}
            >
              <img src={logoUrl} alt="Synaptive Logo" className="max-h-16 w-auto" />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={downloadSvg}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" /> SVG
              </button>
              {pngSizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => downloadPng(s, bg)}
                  className="inline-flex items-center gap-2 border border-border px-4 py-2.5 text-xs tracking-[0.15em] uppercase hover:border-primary hover:text-primary transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> PNG {s}
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              SVG ist vektorbasiert und beliebig skalierbar. PNG wird im gewählten Hintergrund
              gerendert.
            </p>
          </div>

          {/* Favicon card */}
          <div className="border border-border bg-card p-6 md:p-8 flex flex-col">
            <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-6">
              Favicon
            </p>
            <div className="flex-1 min-h-[200px] flex items-center justify-center gap-8 p-10 mb-6 border border-border">
              <div className="flex flex-col items-center gap-3">
                <img src="/favicon.png" alt="Favicon 64" className="w-16 h-16" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">64px</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <img src="/favicon.png" alt="Favicon 32" className="w-8 h-8" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">32px</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <img src="/favicon.png" alt="Favicon 16" className="w-4 h-4" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">16px</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="/favicon.png"
                download="synaptive-favicon.png"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" /> PNG
              </a>
              <a
                href="/favicon.ico"
                download="synaptive-favicon.ico"
                className="inline-flex items-center gap-2 border border-border px-4 py-2.5 text-xs tracking-[0.15em] uppercase hover:border-primary hover:text-primary transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> ICO
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Für Browser-Tabs und App-Icons. ICO für klassische Kompatibilität, PNG für moderne
              Anwendungen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
