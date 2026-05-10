/**
 * /uye/gelen-kutusu — Mesaj listesi (M12).
 *
 * - Filter: Tümü / Okunmamış / Arşiv
 * - Mock search bar (state-only)
 * - Avatar (initial harfler), son mesaj preview, saat/tarih, unread badge,
 *   ilan başlığı mini chip
 * - Empty state
 * - Mobile: tek kolon kart liste; Desktop: 2 kolon (sol liste, sağ "seç" kart)
 */
import { useMemo, useState } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  Archive,
  ChatCircle,
  Envelope,
  MagnifyingGlass,
  PaperPlaneTilt,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { cn } from "~/shared/lib/utils";

import {
  MOCK_CONVERSATIONS,
  getUnreadCount,
} from "~/modules/messaging/lib/mock";
import type { Conversation } from "~/modules/messaging/lib/types";

export const meta: MetaFunction = () => [
  { title: "Mesajlarım — Arsam" },
  {
    name: "description",
    content:
      "Arsam mesaj kutusu: alıcılar, satıcılar ve danışmanlarla tüm sohbetlerin tek yerde.",
  },
];

type FilterKey = "all" | "unread" | "archived";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "unread", label: "Okunmamış" },
  { key: "archived", label: "Arşiv" },
];

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? "").join("") || "?";
}

function formatRelative(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) {
    return new Intl.DateTimeFormat("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  }
  const diffDays = Math.floor(
    (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diffDays === 1) return "Dün";
  if (diffDays < 7) {
    return new Intl.DateTimeFormat("tr-TR", { weekday: "short" }).format(d);
  }
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
  }).format(d);
}

export default function GelenKutusuRoute() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");

  const filtered: Conversation[] = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return MOCK_CONVERSATIONS.filter((c) => {
      if (filter === "unread" && c.unread_count === 0) return false;
      if (filter === "archived" && !c.archived) return false;
      if (filter === "all" && c.archived) return false;
      if (q.length === 0) return true;
      return (
        c.participant_name.toLocaleLowerCase("tr-TR").includes(q) ||
        c.last_message_preview.toLocaleLowerCase("tr-TR").includes(q) ||
        (c.listing_title?.toLocaleLowerCase("tr-TR").includes(q) ?? false)
      );
    }).sort(
      (a, b) =>
        new Date(b.last_message_at).getTime() -
        new Date(a.last_message_at).getTime(),
    );
  }, [filter, query]);

  const totalUnread = getUnreadCount();

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Messaging · Gelen kutusu
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Mesajlarım
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {totalUnread > 0
              ? `${totalUnread} okunmamış mesajın var.`
              : "Tüm mesajların okundu."}
          </p>
        </header>

        {/* Filter + search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-5">
          <div
            role="tablist"
            aria-label="Mesaj filtreleri"
            className="flex items-center gap-1 rounded-2xl border border-border bg-card p-1 w-full sm:w-auto"
          >
            {FILTERS.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "flex-1 sm:flex-none min-h-[40px] px-3 sm:px-4 rounded-xl text-sm transition",
                  filter === f.key
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <MagnifyingGlass
              size={18}
              weight="duotone"
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Sohbetlerde ara"
              className={cn(
                "w-full min-h-[44px] rounded-xl border border-border bg-background",
                "pl-10 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              )}
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Sohbet listesi */}
          <section aria-label="Sohbet listesi">
            {filtered.length === 0 ? (
              <EmptyState filter={filter} />
            ) : (
              <ul className="flex flex-col gap-2">
                {filtered.map((c) => (
                  <li key={c.conversation_id}>
                    <Link
                      to={`/uye/mesaj/${c.conversation_id}`}
                      className={cn(
                        "block rounded-2xl border border-border bg-card",
                        "px-4 py-3 sm:px-5 sm:py-4 transition",
                        "hover:bg-muted/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      )}
                    >
                      <div className="flex items-start gap-3 sm:gap-4">
                        <div
                          aria-hidden="true"
                          className={cn(
                            "flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center",
                            "rounded-full bg-accent text-accent-foreground font-medium text-sm",
                          )}
                        >
                          {initialsOf(c.participant_name)}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={cn(
                                "truncate text-sm sm:text-base text-foreground",
                                c.unread_count > 0 ? "font-semibold" : "font-medium",
                              )}
                            >
                              {c.participant_name}
                            </p>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              {formatRelative(c.last_message_at)}
                            </span>
                          </div>

                          <p
                            className={cn(
                              "mt-0.5 line-clamp-1 text-sm",
                              c.unread_count > 0
                                ? "text-foreground"
                                : "text-muted-foreground",
                            )}
                          >
                            {c.last_message_preview}
                          </p>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            {c.listing_title ? (
                              <span className="truncate inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] text-muted-foreground">
                                <ChatCircle size={12} aria-hidden="true" />
                                <span className="truncate max-w-[200px] sm:max-w-[280px]">
                                  {c.listing_title}
                                </span>
                              </span>
                            ) : (
                              <span />
                            )}

                            {c.unread_count > 0 ? (
                              <Badge
                                variant="default"
                                className="shrink-0 min-w-[24px] justify-center"
                              >
                                {c.unread_count}
                              </Badge>
                            ) : c.archived ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                                <Archive size={12} aria-hidden="true" />
                                Arşivde
                              </span>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Desktop: sağ "seç" kartı */}
          <aside className="hidden lg:block">
            <div className="sticky top-20 rounded-2xl border border-border bg-card p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                <PaperPlaneTilt
                  size={24}
                  weight="duotone"
                  aria-hidden="true"
                  className="text-foreground"
                />
              </div>
              <h2 className="mt-4 font-serif text-xl font-light text-foreground">
                Bir sohbet seç
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Sohbetlerinden birini seç; mesajlar burada açılsın.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}

function EmptyState({ filter }: { filter: FilterKey }) {
  const icon =
    filter === "archived" ? (
      <Archive size={24} weight="duotone" aria-hidden="true" />
    ) : (
      <Envelope size={24} weight="duotone" aria-hidden="true" />
    );
  const title =
    filter === "unread"
      ? "Okunmamış mesajın yok"
      : filter === "archived"
        ? "Arşivde sohbet yok"
        : "Henüz mesaj yok";
  const desc =
    filter === "unread"
      ? "Tüm mesajların okundu. Yeni mesaj geldiğinde burada görünecek."
      : filter === "archived"
        ? "Arşive taşıdığın sohbetler burada listelenir."
        : "Bir ilana mesaj attığında ya da sana bir mesaj geldiğinde burada görüneceksin.";

  return (
    <div className="rounded-2xl border border-border bg-card p-10 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted text-foreground">
        {icon}
      </div>
      <h2 className="mt-4 font-serif text-xl font-light text-foreground">
        {title}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
