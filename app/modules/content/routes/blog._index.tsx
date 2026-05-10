/**
 * /blog — Public blog ana sayfası (M16).
 *
 * Hero + featured article + kategori filter chip + yazı grid +
 * "daha fazla yükle" pagination + desktop sidebar (popüler & rehberler).
 */
import { useMemo, useState } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CaretRight,
  Clock,
  Tag,
  User,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  getFeaturedPost,
  getLatestGuides,
  getPopularPosts,
  getPostsByCategory,
} from "~/modules/content/lib/mock";
import type { BlogCategory, BlogPost } from "~/modules/content/lib/types";

export const meta: MetaFunction = () => [
  { title: "Blog & Rehber — Arsam" },
  {
    name: "description",
    content:
      "Emlak dünyasından rehber, ipucu ve haberler. Tapu, kredi, yatırım, şehir analizleri ve daha fazlası Arsam blog'da.",
  },
];

type FilterCategory = BlogCategory | "Tümü";

const CATEGORY_CHIPS: FilterCategory[] = [
  "Tümü",
  "Tapu",
  "Kredi",
  "Yatırım",
  "Şehir",
  "İç Tasarım",
  "Vergi",
];

const PAGE_SIZE = 6;

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

/** Token-uyumlu gradient blok — fotoğraf yerine */
function GradientCover({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-accent/40 via-accent/20 to-muted/60",
        className,
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-foreground/5 to-transparent" />
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-foreground/[0.04] blur-2xl" />
      <div className="absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
    </div>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={cn(
        "group flex flex-col rounded-2xl border border-border bg-card overflow-hidden",
        "hover:border-foreground/30 transition",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      )}
    >
      <GradientCover className="aspect-[4/3] w-full" />
      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-accent text-accent-foreground rounded-full px-2.5 py-1">
            {post.category}
          </span>
          <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
            <Clock size={12} aria-hidden="true" /> {post.reading_time_minutes} dk
          </span>
        </div>
        <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground leading-snug line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {post.excerpt}
        </p>
        <div className="mt-2 pt-3 border-t border-border flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <User size={12} aria-hidden="true" /> {post.author}
          </span>
          <span>{formatDate(post.published_at)}</span>
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground opacity-80 group-hover:opacity-100 transition">
          Devamını oku
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

export default function BlogIndexRoute() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("Tümü");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const featured = getFeaturedPost();
  const popular = useMemo(() => getPopularPosts(4), []);
  const latestGuides = useMemo(() => getLatestGuides(3), []);

  const filteredPosts = useMemo(() => {
    const all = getPostsByCategory(activeCategory).filter(
      (p) => p.slug !== featured.slug,
    );
    return all;
  }, [activeCategory, featured.slug]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = filteredPosts.length > visibleCount;

  function handleCategoryClick(cat: FilterCategory) {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Hero */}
        <header className="mb-8 sm:mb-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Content · M16
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-foreground">
            Arsam Blog
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl">
            Emlak dünyasından rehber, ipucu ve haberler. Tapu, kredi, yatırım,
            şehir analizleri ve daha fazlası.
          </p>
        </header>

        {/* Featured */}
        <section aria-labelledby="featured-heading" className="mb-10 sm:mb-14">
          <h2 id="featured-heading" className="sr-only">
            Öne çıkan yazı
          </h2>
          <Link
            to={`/blog/${featured.slug}`}
            className={cn(
              "group block rounded-2xl border border-border bg-card overflow-hidden",
              "hover:border-foreground/30 transition",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "grid grid-cols-1 lg:grid-cols-2",
            )}
          >
            <GradientCover className="aspect-[16/10] lg:aspect-auto lg:h-full w-full" />
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-foreground text-background rounded-full px-2.5 py-1">
                  Öne çıkan
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-accent text-accent-foreground rounded-full px-2.5 py-1">
                  {featured.category}
                </span>
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                  <Clock size={12} aria-hidden="true" />{" "}
                  {featured.reading_time_minutes} dk okuma
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-foreground leading-tight">
                {featured.title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed line-clamp-3">
                {featured.excerpt}
              </p>
              <div className="mt-2 flex items-center justify-between gap-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <User size={14} aria-hidden="true" />
                  {featured.author}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar size={14} aria-hidden="true" />
                  {formatDate(featured.published_at)}
                </span>
              </div>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                Yazıyı oku
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </section>

        {/* Kategori filtreler */}
        <section aria-labelledby="categories-heading" className="mb-6 sm:mb-8">
          <h2 id="categories-heading" className="sr-only">
            Kategoriler
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_CHIPS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                aria-pressed={activeCategory === cat}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition min-h-[44px]",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  activeCategory === cat
                    ? "bg-foreground text-background"
                    : "bg-card border border-border text-foreground hover:bg-muted/60",
                )}
              >
                {cat === "Tümü" ? (
                  <BookOpen size={14} aria-hidden="true" />
                ) : (
                  <Tag size={14} aria-hidden="true" />
                )}
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Ana grid + sidebar */}
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <section aria-labelledby="posts-heading">
            <h2 id="posts-heading" className="sr-only">
              Blog yazıları
            </h2>
            {visiblePosts.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-10 text-center">
                <BookOpen
                  size={36}
                  weight="thin"
                  className="mx-auto text-muted-foreground"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm text-muted-foreground">
                  Bu kategoride henüz yazı yok.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {visiblePosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            )}

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <Button
                  variant="outline"
                  onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
                  className="min-h-[44px]"
                >
                  Daha fazla yükle
                </Button>
              </div>
            )}
          </section>

          {/* Sidebar — desktop only */}
          <aside
            className="hidden lg:block space-y-6"
            aria-labelledby="sidebar-heading"
          >
            <h2 id="sidebar-heading" className="sr-only">
              Yan içerikler
            </h2>

            {/* Popüler yazılar */}
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Popüler yazılar
              </p>
              <ul className="mt-4 space-y-3">
                {popular.map((p, idx) => (
                  <li key={p.slug}>
                    <Link
                      to={`/blog/${p.slug}`}
                      className="group flex gap-3 items-start hover:opacity-80 transition"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground tabular-nums w-5 flex-shrink-0 pt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-serif text-sm text-foreground line-clamp-2 group-hover:text-foreground">
                          {p.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {p.category} · {p.reading_time_minutes} dk
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Yeni rehberler */}
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Yeni rehberler
              </p>
              <ul className="mt-4 space-y-3">
                {latestGuides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      to={`/rehber/${g.slug}`}
                      className="group flex gap-2 items-start hover:opacity-80 transition"
                    >
                      <CaretRight
                        size={14}
                        aria-hidden="true"
                        className="text-accent mt-1 flex-shrink-0"
                      />
                      <div>
                        <p className="font-serif text-sm text-foreground line-clamp-2">
                          {g.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {g.reading_time_minutes} dk · {g.steps.length} adım
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/rehber/konut-kredisi-alma-rehberi"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
              >
                Tüm rehberleri gör
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
