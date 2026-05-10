import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
} from "react-router";
import type { LinksFunction, MetaFunction } from "react-router";

import "./shared/styles/app.scss";

export const meta: MetaFunction = () => [
  { title: "Arsam — Türkiye'nin Emlak Rehberi" },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
  {
    name: "description",
    content:
      "Sahibinden tarzı emlak ilan platformu. Satılık, kiralık, harita araması, premium filtreler. Mobile-first, hızlı, tasarım odaklı.",
  },
];

export const links: LinksFunction = () => [
  // BASE_URL: local dev "/", GitHub Pages build "/arsam/"
  { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg`, type: "image/svg+xml" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lora:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}if(typeof window!=='undefined'&&typeof window.requestIdleCallback==='undefined'){window.requestIdleCallback=function(cb){return setTimeout(cb,0)};window.cancelIdleCallback=function(id){clearTimeout(id)};}})();`,
          }}
        />
        <Meta />
        <Links />
      </head>
      <body suppressHydrationWarning>
        <div className="mesh-bg" aria-hidden="true" />
        <div className="relative" style={{ zIndex: 10 }}>
          {children}
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function HydrateFallback() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      <div className="glass p-8 text-center">
        <div className="inline-block w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
        <p className="mt-4 text-muted-foreground">Yükleniyor…</p>
      </div>
    </main>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  let message = "Beklenmeyen bir hata oluştu";
  let details = "";
  if (isRouteErrorResponse(error)) {
    message = `${error.status} ${error.statusText}`;
    details = typeof error.data === "string" ? error.data : "";
  } else if (error instanceof Error) {
    details = error.message;
  }
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="glass p-8">
        <h1 className="font-serif text-2xl font-light text-foreground">
          {message}
        </h1>
        {details ? (
          <p className="mt-2 text-muted-foreground">{details}</p>
        ) : null}
        <a
          href="/"
          className="mt-6 inline-block text-foreground hover:opacity-80"
        >
          ← Ana sayfa
        </a>
      </div>
    </main>
  );
}
