import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  Sun,
  Moon,
  List,
  X,
  MagnifyingGlass,
  User,
  Heart,
} from "@phosphor-icons/react/dist/ssr";
import { cn } from "~/shared/lib/utils";

const NAV_ITEMS = [
  { path: "/", label: "Ana sayfa" },
  { path: "/ilan", label: "İlanlar" },
  { path: "/harita", label: "Harita" },
];

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // storage erişim engeli
    }
  }

  function isActive(path: string) {
    return path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);
  }

  return (
    <>
      <header className="glass-nav sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground group-hover:text-foreground transition">
              Emlak
            </span>
            <span className="font-serif text-lg font-medium text-foreground tracking-tight">
              Arsam
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-xl transition",
                  isActive(item.path)
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              to="/ilan"
              aria-label="Ara"
              className="hidden sm:inline-flex p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition min-h-[44px] min-w-[44px] items-center justify-center"
            >
              <MagnifyingGlass size={18} weight="duotone" />
            </Link>

            <Link
              to="/giris"
              className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-xl bg-accent text-accent-foreground font-medium hover:opacity-90 transition min-h-[44px]"
            >
              <User size={16} weight="duotone" />
              Giriş / Kayıt
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Tema değiştir"
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              {mounted && isDark ? (
                <Sun size={18} weight="duotone" />
              ) : (
                <Moon size={18} weight="duotone" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Menüyü aç"
              aria-expanded={drawerOpen}
              className="sm:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <List size={20} weight="duotone" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-[60] sm:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobil menü"
        >
          <button
            type="button"
            aria-label="Menüyü kapat"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm cursor-default"
          />

          <div className="absolute right-0 top-0 bottom-0 w-[82%] max-w-sm bg-card border-l border-border shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-5 h-14 border-b border-border">
              <span className="font-serif text-base font-medium text-foreground">
                Arsam
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Menüyü kapat"
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X size={20} weight="duotone" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setDrawerOpen(false)}
                  className={cn(
                    "block px-5 py-3 text-base transition",
                    isActive(item.path)
                      ? "bg-accent text-accent-foreground font-medium"
                      : "text-foreground hover:bg-muted/60",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-border mt-2 pt-2">
                <Link
                  to="/giris"
                  onClick={() => setDrawerOpen(false)}
                  className="px-5 py-3 text-base text-foreground hover:bg-muted/60 transition flex items-center gap-2"
                >
                  <User size={18} weight="duotone" />
                  Giriş / Kayıt
                </Link>
                <Link
                  to="/uye/favorilerim"
                  onClick={() => setDrawerOpen(false)}
                  className="px-5 py-3 text-base text-foreground hover:bg-muted/60 transition flex items-center gap-2"
                >
                  <Heart size={18} weight="duotone" />
                  Favorilerim
                </Link>
              </div>
            </nav>
            <div className="px-5 py-4 border-t border-border">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Arsam · Sahibinden tarzı emlak
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
