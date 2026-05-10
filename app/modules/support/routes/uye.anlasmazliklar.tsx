/**
 * /uye/anlasmazliklar — Üyenin uyuşmazlık dosyaları (M11).
 *
 * - Tab: Aktif | Sonuçlanmış
 * - Kart liste: no + ilan + karşı taraf + durum + açıklama snippet + tarih
 * - "Detay görüntüle" mock alert
 * - Empty state
 */
import { useMemo, useState } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  ArrowRight,
  CheckCircle,
  Hash,
  House,
  Scales,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  MOCK_DISPUTES,
  disputeStatusVariant,
} from "~/modules/support/lib/mock";
import type { Dispute } from "~/modules/support/lib/types";

export const meta: MetaFunction = () => [
  { title: "Anlaşmazlıklarım — Arsam" },
  {
    name: "description",
    content:
      "Aktif ve sonuçlanmış uyuşmazlık dosyalarını takip et; arabuluculuk durumunu gör.",
  },
];

type TabKey = "aktif" | "sonuc";

const ACTIVE_STATUSES = new Set<Dispute["status"]>([
  "Açık",
  "Arabuluculuk",
  "Karar Bekleniyor",
]);

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export default function AnlasmazliklarRoute() {
  const [tab, setTab] = useState<TabKey>("aktif");

  const filtered: Dispute[] = useMemo(() => {
    return MOCK_DISPUTES.filter((d) =>
      tab === "aktif" ? ACTIVE_STATUSES.has(d.status) : d.status === "Kapandı",
    ).sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  }, [tab]);

  const aktifCount = MOCK_DISPUTES.filter((d) =>
    ACTIVE_STATUSES.has(d.status),
  ).length;
  const sonucCount = MOCK_DISPUTES.filter((d) => d.status === "Kapandı").length;

  function handleDetay(d: Dispute) {
    console.log("dispute detay (mock)", d.dispute_id);
    alert(
      `Anlaşmazlık ${d.dispute_number} detay sayfası henüz hazır değil (mock).`,
    );
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Support · M11
            </p>
            <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
              Anlaşmazlıklarım
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Açtığın veya tarafı olduğun tüm uyuşmazlık dosyalarını burada
              takip et.
            </p>
          </div>
          <Link
            to="/itiraz"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
          >
            <Scales size={16} weight="duotone" />
            Yeni itiraz
          </Link>
        </header>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Anlaşmazlık durumu"
          className="mb-5 flex items-center gap-1 rounded-2xl border border-border bg-card p-1 w-full sm:w-fit"
        >
          {(
            [
              { key: "aktif", label: "Aktif", count: aktifCount },
              { key: "sonuc", label: "Sonuçlanmış", count: sonucCount },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "flex-1 sm:flex-none min-h-[40px] px-3 sm:px-5 rounded-xl text-sm transition flex items-center justify-center gap-2",
                tab === t.key
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
              )}
            >
              <span>{t.label}</span>
              <span
                className={cn(
                  "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-mono",
                  tab === t.key
                    ? "bg-accent-foreground/15"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* Liste */}
        {filtered.length === 0 ? (
          <EmptyState tab={tab} />
        ) : (
          <ul className="grid gap-3 lg:grid-cols-2">
            {filtered.map((d) => (
              <li key={d.dispute_id}>
                <article className="rounded-2xl border border-border bg-card px-4 py-4 sm:px-6 sm:py-5 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          <Hash size={10} aria-hidden="true" />
                          {d.dispute_number}
                        </span>
                        <Badge variant={disputeStatusVariant(d.status)}>
                          {d.status}
                        </Badge>
                      </div>
                      <h3 className="mt-2 flex items-start gap-2 text-base font-medium text-foreground">
                        <House
                          size={16}
                          weight="duotone"
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-muted-foreground"
                        />
                        <span className="line-clamp-2">{d.listing_title}</span>
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <UserCircle size={12} aria-hidden="true" />
                        Karşı taraf: {d.counterparty_name}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-foreground line-clamp-3">
                    {d.description}
                  </p>

                  {d.outcome ? (
                    <div className="mt-3 rounded-xl border border-border bg-muted/40 px-3 py-2.5 flex items-start gap-2">
                      <CheckCircle
                        size={14}
                        weight="duotone"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-foreground"
                      />
                      <p className="text-xs text-muted-foreground">
                        {d.outcome}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">
                      Açılış: {formatDate(d.created_at)}
                      {d.resolved_at
                        ? ` · Sonuç: ${formatDate(d.resolved_at)}`
                        : ""}
                    </span>
                    <Button
                      variant="outline"
                      onClick={() => handleDetay(d)}
                      className="gap-1.5 min-h-[40px]"
                      size="sm"
                    >
                      Detay
                      <ArrowRight size={14} weight="bold" />
                    </Button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}

function EmptyState({ tab }: { tab: TabKey }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-10 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted text-foreground">
        <Scales size={24} weight="duotone" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-serif text-xl font-light text-foreground">
        {tab === "aktif"
          ? "Aktif anlaşmazlığın yok"
          : "Sonuçlanmış anlaşmazlık yok"}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {tab === "aktif"
          ? "İhtiyaç olursa bir itiraz açabilirsin; ekibimiz arabuluculuk yapar."
          : "Sonuçlanan anlaşmazlıkların burada arşivlenir."}
      </p>
      {tab === "aktif" ? (
        <Link
          to="/itiraz"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
        >
          <Scales size={16} weight="duotone" />
          Yeni itiraz aç
        </Link>
      ) : null}
    </div>
  );
}
