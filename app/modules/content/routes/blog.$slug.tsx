/**
 * /blog/:slug — Blog yazı detayı (M16).
 *
 * Breadcrumb → hero (kategori + başlık + meta + paylaşım) → featured kapak →
 * prose içerik → ilgili ilanlar grid → yazar bio → yorum placeholder → ilgili yazılar.
 */
import { useMemo } from "react";
import {
  Link,
  useParams,
  type MetaFunction,
} from "react-router";
import {
  ArrowLeft,
  Calendar,
  CaretRight,
  ChatCircle,
  Clock,
  FacebookLogo,
  House,
  LinkSimple,
  TwitterLogo,
  User,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  getBlogPostBySlug,
  getRelatedPosts,
} from "~/modules/content/lib/mock";
import type { BlogPost } from "~/modules/content/lib/types";

import { ListingCard } from "~/modules/listings/components/ListingCard";
import { MOCK_LISTINGS } from "~/modules/listings/lib/mock";

export const meta: MetaFunction = ({ params }) => {
  const slug = params.slug as string | undefined;
  const post = slug ? getBlogPostBySlug(slug) : undefined;
  if (!post) {
    return [{ title: "Yazı bulunamadı — Arsam" }];
  }
  return [
    { title: `${post.title} — Arsam Blog` },
    { name: "description", content: post.excerpt },
  ];
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

/**
 * Markdown-lite render: paragraflar `\n\n` ile ayrılır.
 * `## ` ile başlayan satırlar h2; `> ` alıntı; `- ` liste maddesi.
 */
function renderProseContent(content: string): React.ReactElement[] {
  const blocks = content.split(/\n\n+/);
  const out: React.ReactElement[] = [];
  let listBuffer: string[] = [];

  function flushList(key: number) {
    if (listBuffer.length === 0) return;
    out.push(
      <ul
        key={`ul-${key}`}
        className="my-5 space-y-2 list-disc pl-6 text-foreground/90 leading-relaxed"
      >
        {listBuffer.map((item, idx) => (
          <li key={idx} className="text-base sm:text-lg">
            {item}
          </li>
        ))}
      </ul>,
    );
    listBuffer = [];
  }

  blocks.forEach((block, i) => {
    const trimmed = block.trim();
    if (!trimmed) return;

    // Liste maddeleri (her satırı `- ` ile başlıyorsa tüm blok liste)
    const lines = trimmed.split(/\n/);
    const isList = lines.every((l) => l.trim().startsWith("- "));
    if (isList) {
      lines.forEach((l) => listBuffer.push(l.replace(/^-\s+/, "")));
      flushList(i);
      return;
    }

    flushList(i);

    if (trimmed.startsWith("## ")) {
      out.push(
        <h2
          key={i}
          className="mt-10 mb-4 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
        >
          {trimmed.replace(/^##\s+/, "")}
        </h2>,
      );
    } else if (trimmed.startsWith("> ")) {
      out.push(
        <blockquote
          key={i}
          className="my-6 border-l-4 border-accent pl-5 py-2 font-medium text-foreground/90 text-base sm:text-lg leading-relaxed"
        >
          {trimmed.replace(/^>\s+/, "")}
        </blockquote>,
      );
    } else {
      out.push(
        <p
          key={i}
          className="my-5 text-base sm:text-lg leading-relaxed text-foreground/90"
        >
          {trimmed}
        </p>,
      );
    }
  });

  flushList(blocks.length);
  return out;
}

function ShareButtons({ title }: { title: string }) {
  const handleShare = (target: string) => {
    console.log("mock paylaş", target, title);
    if (target === "kopyala") {
      try {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          navigator.clipboard.writeText(
            typeof window !== "undefined" ? window.location.href : title,
          );
        }
        alert("Bağlantı kopyalandı (mock).");
      } catch {
        alert("Bağlantı kopyalanamadı.");
      }
    } else {
      alert(`${target} ile paylaş (mock).`);
    }
  };

  const btnClass =
    "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted/60 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => handleShare("Twitter")}
        aria-label="Twitter'da paylaş"
        className={btnClass}
      >
        <TwitterLogo size={18} weight="duotone" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => handleShare("Facebook")}
        aria-label="Facebook'ta paylaş"
        className={btnClass}
      >
        <FacebookLogo size={18} weight="duotone" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => handleShare("WhatsApp")}
        aria-label="WhatsApp'ta paylaş"
        className={btnClass}
      >
        <WhatsappLogo size={18} weight="duotone" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => handleShare("kopyala")}
        aria-label="Bağlantıyı kopyala"
        className={btnClass}
      >
        <LinkSimple size={18} weight="duotone" aria-hidden="true" />
      </button>
    </div>
  );
}

function NotFound() {
  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="max-w-md mx-auto text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Blog · 404
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-light tracking-tight text-foreground">
            Yazı bulunamadı
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Aradığın blog yazısı kaldırılmış veya bağlantı yanlış olabilir.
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

function RelatedPostMini({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-foreground/30 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div
        aria-hidden="true"
        className="aspect-[16/10] w-full bg-gradient-to-br from-accent/30 via-muted/40 to-accent/15"
      />
      <div className="flex flex-col gap-2 p-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {post.category}
        </span>
        <h4 className="font-serif text-base font-medium text-foreground line-clamp-2 leading-snug">
          {post.title}
        </h4>
        <p className="text-xs text-muted-foreground mt-1">
          {post.author} · {post.reading_time_minutes} dk
        </p>
      </div>
    </Link>
  );
}

export default function BlogDetailRoute() {
  const params = useParams();
  const slug = params.slug ?? "";
  const post = getBlogPostBySlug(slug);

  const relatedListings = useMemo(() => MOCK_LISTINGS.slice(0, 3), []);
  const relatedPosts = useMemo(() => getRelatedPosts(slug, 3), [slug]);

  if (!post) return <NotFound />;

  const proseElements = renderProseContent(post.content);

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
            Blog
          </Link>
          <CaretRight size={12} aria-hidden="true" />
          <span className="text-foreground">{post.category}</span>
          <CaretRight size={12} aria-hidden="true" />
          <span className="truncate max-w-[180px] sm:max-w-xs">
            {post.title}
          </span>
        </nav>

        <article className="max-w-4xl mx-auto">
          {/* Hero başlık alanı */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-accent text-accent-foreground rounded-full px-2.5 py-1">
                {post.category}
              </span>
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] uppercase tracking-[0.16em] bg-foreground/5 text-foreground/70 rounded-full px-2.5 py-1"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-foreground leading-tight">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <User size={14} aria-hidden="true" />
                  {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} aria-hidden="true" />
                  {formatDate(post.published_at)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} aria-hidden="true" />
                  {post.reading_time_minutes} dk okuma
                </span>
              </div>
              <ShareButtons title={post.title} />
            </div>
          </header>

          {/* Kapak — gradient */}
          <div
            aria-hidden="true"
            className="aspect-[16/9] w-full rounded-2xl bg-gradient-to-br from-accent/50 via-accent/25 to-muted/60 relative overflow-hidden mb-10"
          >
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-foreground/[0.05] blur-3xl" />
            <div className="absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
          </div>

          {/* İçerik */}
          <div className="text-foreground">{proseElements}</div>

          {/* İlgili ilanlar gömülü */}
          <section
            aria-labelledby="related-listings-heading"
            className="my-12 sm:my-16 p-5 sm:p-8 rounded-2xl border border-border bg-muted/30"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Bu yazıya ait
            </p>
            <h3
              id="related-listings-heading"
              className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-foreground"
            >
              İlgili ilanlar
            </h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
              Yazıda anlatılan bölgelerden ve özelliklerden öne çıkan üç ilan.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedListings.map((l) => (
                <ListingCard key={l.ilan_id} listing={l} />
              ))}
            </div>
            <div className="mt-6">
              <Link
                to="/ilan"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
              >
                Tüm ilanlara göz at
                <CaretRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* Yazar bio */}
          <section
            aria-labelledby="author-heading"
            className="my-12 p-6 sm:p-8 rounded-2xl border border-border bg-card"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Yazar
            </p>
            <div className="mt-4 flex gap-4 items-start">
              <div
                aria-hidden="true"
                className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-accent to-accent/40 flex items-center justify-center flex-shrink-0"
              >
                <span className="font-serif text-lg sm:text-xl font-medium text-accent-foreground">
                  {post.author
                    .split(" ")
                    .map((s) => s.charAt(0))
                    .slice(0, 2)
                    .join("")}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3
                  id="author-heading"
                  className="font-serif text-lg font-medium text-foreground"
                >
                  {post.author}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {post.author_bio}
                </p>
              </div>
            </div>
          </section>

          {/* Yorum placeholder */}
          <section
            aria-labelledby="comments-heading"
            className="my-12 p-6 sm:p-8 rounded-2xl border border-dashed border-border bg-muted/20 text-center"
          >
            <ChatCircle
              size={32}
              weight="thin"
              className="mx-auto text-muted-foreground"
              aria-hidden="true"
            />
            <h3
              id="comments-heading"
              className="mt-3 font-serif text-lg font-medium text-foreground"
            >
              Yorumlar
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Yorum yapmak için giriş yapmanız gerekiyor.
            </p>
            <div className="mt-4">
              <Link
                to="/giris"
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 min-h-[44px]"
              >
                Giriş yap
                <CaretRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </article>

        {/* İlgili yazılar */}
        {relatedPosts.length > 0 && (
          <section
            aria-labelledby="related-posts-heading"
            className="max-w-6xl mx-auto mt-16"
          >
            <h2
              id="related-posts-heading"
              className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-6"
            >
              İlgili yazılar
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((p) => (
                <RelatedPostMini key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
