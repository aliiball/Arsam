/**
 * /rehber/:slug — Uzun-form rehber detayı (M16).
 *
 * Sol panel (desktop, sticky): TOC.
 * Mobil: TOC üstte collapsible.
 * Adımlar sıralı (Adım 1, 2, ...), her adım kart şeklinde.
 */
import { useMemo, useState } from "react";
import { Link, useParams, type MetaFunction } from "react-router";
import {
  ArrowLeft,
  BookOpen,
  CaretDown,
  CaretRight,
  Clock,
  House,
  ListNumbers,
  ShareNetwork,
  User,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { cn } from "~/shared/lib/utils";

import {
  getGuideBySlug,
  getLatestGuides,
} from "~/modules/content/lib/mock";

export const meta: MetaFunction = ({ params }) => {
  const slug = (params.slug as string) ?? "";
  const guide = getGuideBySlug(slug);
  if (!guide) return [{ title: "Rehber bulunamadı — Arsam" }];
  return [
    { title: `${guide.title} — Arsam Rehber` },
    { name: "description", content: guide.description },
  ];
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

function stepIdFromIndex(idx: number): string {
  return `adim-${idx + 1}`;
}

function NotFound() {
  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="max-w-md mx-auto text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Rehber · 404
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-light tracking-tight text-foreground">
            Rehber bulunamadı
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Aradığın rehber bağlantısı geçersiz veya kaldırılmış olabilir.
          </p>
          <div className="mt-6">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 min-h-[44px]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Blog ana sayfasına dön
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function RehberDetailRoute() {
  const params = useParams();
  const slug = params.slug ?? "";
  const guide = getGuideBySlug(slug);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const otherGuides = useMemo(
    () => getLatestGuides(4).filter((g) => g.slug !== slug).slice(0, 3),
    [slug],
  );

  if (!guide) return <NotFound />;

  const handleShare = () => {
    console.log("mock paylaş rehber", guide.slug);
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard.writeText(
          typeof window !== "undefined" ? window.location.href : guide.title,
        );
      }
      alert("Rehber bağlantısı kopyalandı (mock).");
    } catch {
      alert("Bağlantı kopyalanamadı.");
    }
  };

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Sayfa konumu"
          className="flex items-center flex-wrap gap-1 text-xs sm:text-sm text-muted-foreground mb-6"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-foreground"
          >
            <House size={14} aria-hidden="true" /> Ana sayfa
          </Link>
          <CaretRight size={12} aria-hidden="true" />
          <Link to="/blog" className="hover:text-foreground">
            Rehberler
          </Link>
          <CaretRight size={12} aria-hidden="true" />
          <span className="text-foreground truncate max-w-[200px] sm:max-w-md">
            {guide.title}
          </span>
        </nav>

        {/* Hero */}
        <header className="mb-8 sm:mb-12 max-w-4xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Rehber · {guide.steps.length} adım
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-foreground leading-tight">
            {guide.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            {guide.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-border">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <User size={14} aria-hidden="true" />
                {guide.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={14} aria-hidden="true" />
                {formatDate(guide.published_at)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                {guide.reading_time_minutes} dk okuma
              </span>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-medium text-foreground hover:bg-muted/60 transition min-h-[44px]"
              aria-label="Rehberi paylaş"
            >
              <ShareNetwork size={16} aria-hidden="true" />
              Paylaş
            </button>
          </div>
        </header>

        {/* Mobil TOC */}
        <div className="lg:hidden mb-6">
          <button
            type="button"
            onClick={() => setMobileTocOpen((v) => !v)}
            aria-expanded={mobileTocOpen}
            aria-controls="mobile-toc"
            className="w-full inline-flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-left min-h-[44px]"
          >
            <span className="inline-flex items-center gap-2">
              <ListNumbers
                size={18}
                aria-hidden="true"
                className="text-muted-foreground"
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                İçindekiler
              </span>
              <span className="text-sm font-medium text-foreground">
                {guide.steps.length} adım
              </span>
            </span>
            <CaretDown
              size={16}
              aria-hidden="true"
              className={cn(
                "text-muted-foreground transition-transform",
                mobileTocOpen && "rotate-180",
              )}
            />
          </button>
          {mobileTocOpen && (
            <div
              id="mobile-toc"
              className="mt-2 rounded-2xl border border-border bg-card p-4"
            >
              <ol className="space-y-2">
                {guide.steps.map((step, idx) => (
                  <li key={idx}>
                    <a
                      href={`#${stepIdFromIndex(idx)}`}
                      onClick={() => setMobileTocOpen(false)}
                      className="flex items-start gap-2 text-sm text-foreground hover:opacity-80 min-h-[44px] py-1"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground tabular-nums pt-1">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{step.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* İki kolon layout (desktop) */}
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Desktop TOC */}
          <aside
            aria-labelledby="toc-heading"
            className="hidden lg:block"
          >
            <div className="sticky top-20 rounded-2xl border border-border bg-card p-5">
              <h2
                id="toc-heading"
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground inline-flex items-center gap-1.5"
              >
                <ListNumbers size={12} aria-hidden="true" />
                İçindekiler
              </h2>
              <ol className="mt-4 space-y-2.5">
                {guide.steps.map((step, idx) => (
                  <li key={idx}>
                    <a
                      href={`#${stepIdFromIndex(idx)}`}
                      className="group flex items-start gap-2 text-sm text-foreground/80 hover:text-foreground transition"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground tabular-nums w-6 flex-shrink-0 pt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 leading-snug">{step.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-5 pt-5 border-t border-border">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Toplam süre
                </p>
                <p className="mt-1 font-serif text-base text-foreground">
                  {guide.reading_time_minutes} dakika
                </p>
              </div>
            </div>
          </aside>

          {/* Ana içerik */}
          <article className="max-w-3xl">
            <ol className="space-y-10 sm:space-y-12">
              {guide.steps.map((step, idx) => (
                <li
                  key={idx}
                  id={stepIdFromIndex(idx)}
                  className="scroll-mt-20 rounded-2xl border border-border bg-card p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground font-mono text-sm font-semibold flex-shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-foreground">
                      {step.title}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4">
                    {step.content.split(/\n\n+/).map((para, pi) => {
                      const trimmed = para.trim();
                      const lines = trimmed.split(/\n/);
                      const isList = lines.every((l) =>
                        l.trim().startsWith("- "),
                      );
                      if (isList) {
                        return (
                          <ul
                            key={pi}
                            className="list-disc pl-6 space-y-2 text-foreground/90 leading-relaxed"
                          >
                            {lines.map((l, li) => (
                              <li
                                key={li}
                                className="text-base sm:text-lg"
                              >
                                {l.replace(/^-\s+/, "")}
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <p
                          key={pi}
                          className="text-base sm:text-lg leading-relaxed text-foreground/90"
                        >
                          {trimmed}
                        </p>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ol>

            {/* Yazar mini-card */}
            <section
              aria-labelledby="author-heading"
              className="mt-12 p-6 rounded-2xl border border-border bg-muted/30"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Bu rehberi hazırlayan
              </p>
              <div className="mt-3 flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="h-12 w-12 rounded-full bg-gradient-to-br from-accent to-accent/40 flex items-center justify-center flex-shrink-0"
                >
                  <span className="font-serif text-base font-medium text-accent-foreground">
                    {guide.author
                      .split(" ")
                      .map((s) => s.charAt(0))
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>
                <div>
                  <h3
                    id="author-heading"
                    className="font-serif text-base font-medium text-foreground"
                  >
                    {guide.author}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Arsam rehber yazarı
                  </p>
                </div>
              </div>
            </section>

            {/* Geri dön CTA */}
            <div className="mt-10 flex justify-center">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:bg-muted/60 transition min-h-[44px]"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Tüm rehberlere dön
              </Link>
            </div>
          </article>
        </div>

        {/* Diğer rehberler */}
        {otherGuides.length > 0 && (
          <section
            aria-labelledby="other-guides-heading"
            className="mt-16 sm:mt-20"
          >
            <h2
              id="other-guides-heading"
              className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-6"
            >
              Diğer rehberler
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherGuides.map((g) => (
                <Link
                  key={g.slug}
                  to={`/rehber/${g.slug}`}
                  className="group rounded-2xl border border-border bg-card p-5 sm:p-6 hover:border-foreground/30 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {g.steps.length} adım · {g.reading_time_minutes} dk
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-medium text-foreground line-clamp-2 leading-snug">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                    {g.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    Rehberi aç
                    <CaretRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
