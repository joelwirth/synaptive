import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { CustomCursor } from "@/components/site/CustomCursor";
import { FloatingContact } from "@/components/site/FloatingContact";
import { SplashScreen } from "@/components/site/SplashScreen";
import { PageTransition } from "@/components/site/PageTransition";
import { Riga26Popup } from "@/components/site/Riga26Popup";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Seite nicht gefunden</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Die Seite, die Sie suchen, existiert nicht oder wurde verschoben.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Zur Startseite
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Diese Seite konnte nicht geladen werden
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Es ist etwas schiefgelaufen. Versuche es nochmals oder kehre zur Startseite zurück.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Nochmals versuchen
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Zur Startseite
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "DuFVWqTS2hlo-biKd5r-2I3qN-LpbQ5pdwuZrB9fJS4" },
      { title: "Synaptive – Visual Communication Studio" },
      { name: "description", content: "Foto, Video, Web und Kommunikation für Unternehmen, Marken und Produkte – individuell angepasst an Ziele, Anforderungen und Budget." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Synaptive – Visual Communication Studio" },
      { property: "og:description", content: "Foto, Video, Web und Kommunikation für Unternehmen, Marken und Produkte – individuell angepasst an Ziele, Anforderungen und Budget." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Synaptive – Visual Communication Studio" },
      { name: "twitter:description", content: "Foto, Video, Web und Kommunikation für Unternehmen, Marken und Produkte – individuell angepasst an Ziele, Anforderungen und Budget." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/qu3Gz0Yo43fh3oIjPbKV9F8ANMN2/social-images/social-1779919310385-favicon_synaptive.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/qu3Gz0Yo43fh3oIjPbKV9F8ANMN2/social-images/social-1779919310385-favicon_synaptive.webp" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Synaptive",
          url: "https://synaptive.studio",
          logo: "https://storage.googleapis.com/gpt-engineer-file-uploads/qu3Gz0Yo43fh3oIjPbKV9F8ANMN2/social-images/social-1779919310385-favicon_synaptive.webp",
          description:
            "Visual Communication Studio für Foto, Video, Web und Kommunikation.",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SplashScreen />
      <PageTransition />
      <CustomCursor />
      <FloatingContact />
      <Riga26Popup />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
