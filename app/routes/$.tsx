import type { MetaFunction } from "react-router";
import { Link, useLocation } from "react-router";
import Header from "~/shared/components/Header";
import Footer from "~/shared/components/Footer";

export const meta: MetaFunction = () => [
  { title: "Bulunamadı — Workshop" },
];

const KNOWN_PATHS = [
  { path: "/", label: "Ana sayfa" },
  { path: "/style-guide", label: "Tasarım sistemi" },
  { path: "/components", label: "Bileşenler" },
];

function suggest(pathname: string) {
  const term = pathname.replace(/^\/+/, "").split(/[/?#]/)[0]?.toLowerCase() ?? "";
  if (!term) return null;
  return (
    KNOWN_PATHS.find((p) => p.path.includes(term)) ??
    KNOWN_PATHS.find((p) => p.label.toLowerCase().includes(term)) ??
    null
  );
}

export default function CatchAllRoute() {
  const location = useLocation();
  const hint = suggest(location.pathname);

  return (
    <>
      <Header />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-3 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
          Sayfa bulunamadı
        </h1>
        <p className="mt-4 text-muted-foreground">
          Aradığınız adres{" "}
          <code className="font-mono text-foreground">{location.pathname}</code>{" "}
          atölyede yok.
        </p>

        {hint ? (
          <p className="mt-6 text-foreground">
            Belki şunu mu kastettiniz?{" "}
            <Link
              to={hint.path}
              className="underline decoration-dotted underline-offset-4 hover:text-accent-foreground hover:bg-accent px-1 rounded transition"
            >
              {hint.label}
            </Link>
          </p>
        ) : null}

        <div className="mt-10 flex items-center justify-center gap-3">
          <Link
            to="/"
            className="bg-accent text-accent-foreground px-5 py-2.5 rounded-xl font-medium hover:opacity-90 transition"
          >
            Ana sayfaya dön
          </Link>
          <Link
            to="/components"
            className="bg-card text-foreground border border-border px-5 py-2.5 rounded-xl font-medium hover:bg-muted/60 transition"
          >
            Bileşenleri gör
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
