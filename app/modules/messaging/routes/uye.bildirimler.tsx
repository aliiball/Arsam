/**
 * /uye/bildirimler — Bildirim Merkezi (M19).
 *
 * - "Tümünü okundu işaretle" CTA
 * - Filter chip'ler: Tümü / Mesaj / İlan / Ödeme / Sistem
 * - Liste: icon + başlık + açıklama + tarih + okunmamış nokta
 * - Tıklanınca link_to'ya navigate (eğer varsa)
 * - 15 mock bildirim
 */
import { useMemo, useState } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  Bell,
  ChatCircle,
  Check,
  CurrencyCircleDollar,
  House,
  Lightning,
  Question,
  TrendDown,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  MOCK_NOTIFICATIONS,
  NOTIFICATION_FILTERS,
} from "~/modules/messaging/lib/mock";
import type {
  Notification,
  NotificationType,
} from "~/modules/messaging/lib/types";

export const meta: MetaFunction = () => [
  { title: "Bildirimler — Arsam" },
  {
    name: "description",
    content:
      "Arsam bildirim merkezi: mesaj, ilan, ödeme, fiyat değişimi ve sistem bildirimleri.",
  },
];

type FilterKey = "all" | "message" | "listing" | "payment" | "system";

function iconFor(type: NotificationType) {
  switch (type) {
    case "message":
      return <ChatCircle size={18} weight="duotone" aria-hidden="true" />;
    case "listing":
      return <House size={18} weight="duotone" aria-hidden="true" />;
    case "payment":
      return (
        <CurrencyCircleDollar size={18} weight="duotone" aria-hidden="true" />
      );
    case "price":
      return <TrendDown size={18} weight="duotone" aria-hidden="true" />;
    case "doping":
      return <Lightning size={18} weight="duotone" aria-hidden="true" />;
    case "system":
      return <Question size={18} weight="duotone" aria-hidden="true" />;
  }
}

function formatRelative(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Şimdi";
  if (diffMin < 60) return `${diffMin} dk önce`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `${diffH} sa önce`;
  const diffD = Math.floor(diffH / 24);
  if (diffD === 1) return "Dün";
  if (diffD < 7) return `${diffD} gün önce`;
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

export default function BildirimlerRoute() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [items, setItems] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const filtered = useMemo(() => {
    return items
      .filter((n) => {
        if (filter === "all") return true;
        if (filter === "system")
          return n.type === "system" || n.type === "doping";
        if (filter === "payment")
          return n.type === "payment" || n.type === "price";
        return n.type === filter;
      })
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
  }, [filter, items]);

  const unreadCount = items.filter((n) => !n.read).length;

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function markRead(id: string) {
    setItems((prev) =>
      prev.map((n) =>
        n.notification_id === id ? { ...n, read: true } : n,
      ),
    );
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Messaging · M19
            </p>
            <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
              Bildirimler
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              {unreadCount > 0
                ? `${unreadCount} okunmamış bildirimin var.`
                : "Tüm bildirimlerin okundu."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/uye/bildirim-tercihleri"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground hover:bg-muted/60 transition min-h-[44px]"
            >
              <Bell size={16} weight="duotone" aria-hidden="true" />
              Tercihler
            </Link>
            <Button
              type="button"
              variant="outline"
              onClick={markAllRead}
              disabled={unreadCount === 0}
              className="gap-2 min-h-[44px]"
            >
              <Check size={16} weight="bold" />
              Tümünü okundu işaretle
            </Button>
          </div>
        </header>

        {/* Filter chips */}
        <div className="mb-5 -mx-1 flex gap-2 overflow-x-auto pb-1 px-1">
          {NOTIFICATION_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as FilterKey)}
              className={cn(
                "shrink-0 min-h-[40px] rounded-full px-4 text-sm transition border",
                filter === f.key
                  ? "bg-accent text-accent-foreground border-transparent font-medium"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-muted/60",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Bildirim listesi */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          {filtered.length === 0 ? (
            <EmptyState />
          ) : (
            <ul className="divide-y divide-border">
              {filtered.map((n) => {
                const inner = (
                  <div className="flex items-start gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 sm:py-4">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-foreground",
                        n.read
                          ? "bg-muted"
                          : "bg-accent text-accent-foreground",
                      )}
                    >
                      {iconFor(n.type)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p
                          className={cn(
                            "text-sm sm:text-base text-foreground",
                            n.read ? "font-medium" : "font-semibold",
                          )}
                        >
                          {n.title}
                        </p>
                        {!n.read ? (
                          <span
                            aria-label="Okunmamış"
                            className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
                          />
                        ) : null}
                      </div>
                      <p
                        className={cn(
                          "mt-0.5 text-sm",
                          n.read ? "text-muted-foreground" : "text-foreground",
                        )}
                      >
                        {n.description}
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {formatRelative(n.created_at)}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <li key={n.notification_id}>
                    {n.link_to ? (
                      <Link
                        to={n.link_to}
                        onClick={() => markRead(n.notification_id)}
                        className="block hover:bg-muted/40 transition"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markRead(n.notification_id)}
                        className="block w-full text-left hover:bg-muted/40 transition"
                      >
                        {inner}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function EmptyState() {
  return (
    <div className="p-10 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted text-foreground">
        <Bell size={24} weight="duotone" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-serif text-xl font-light text-foreground">
        Bildirim yok
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Bu filtreye uygun bildirimin bulunmuyor.
      </p>
    </div>
  );
}
