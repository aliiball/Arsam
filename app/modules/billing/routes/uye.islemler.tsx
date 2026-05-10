/**
 * /uye/islemler — Üyenin escrow işlemleri (M08).
 *
 * - Tab'lar: Aktif / Tamamlanan / Uyuşmazlıklı.
 * - Kart liste: karşı taraf, mülk adresi, tutar, durum, adım göstergesi, detay.
 * - Mobile-first; sm+ ekranda 2 kolon grid.
 * - Empty state ayrı.
 */
import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  Handshake,
  CaretRight,
  MapPin,
  ShieldCheck,
  Warning,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  TRANSACTION_STEPS,
  getCurrentUserTransactions,
  getStepIndex,
  transactionStatusVariant,
} from "~/modules/billing/lib/mock";
import type { Transaction } from "~/modules/billing/lib/types";

export const meta: MetaFunction = () => [
  { title: "Escrow İşlemlerim — Arsam" },
];

const TRY_FORMATTER = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

const DATE_FORMATTER = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

type Tab = "aktif" | "tamamlanan" | "uyusmazlik";

const TAB_LABELS: { value: Tab; label: string }[] = [
  { value: "aktif", label: "Aktif" },
  { value: "tamamlanan", label: "Tamamlanan" },
  { value: "uyusmazlik", label: "Uyuşmazlıklı" },
];

function isActive(t: Transaction): boolean {
  return (
    t.status !== "Tamamlandı" && t.status !== "Uyuşmazlıkta"
  );
}

export default function UyeIslemlerRoute() {
  const all = useMemo(() => getCurrentUserTransactions(), []);
  const [tab, setTab] = useState<Tab>("aktif");

  const filtered = useMemo(() => {
    switch (tab) {
      case "aktif":
        return all.filter(isActive);
      case "tamamlanan":
        return all.filter((t) => t.status === "Tamamlandı");
      case "uyusmazlik":
        return all.filter((t) => t.status === "Uyuşmazlıkta");
    }
  }, [all, tab]);

  const counts = useMemo(
    () => ({
      aktif: all.filter(isActive).length,
      tamamlanan: all.filter((t) => t.status === "Tamamlandı").length,
      uyusmazlik: all.filter((t) => t.status === "Uyuşmazlıkta").length,
    }),
    [all],
  );

  return (
    <>
      <Header />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        {/* Başlık */}
        <header>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Hesabım · Escrow
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Escrow İşlemlerim
          </h1>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
            Satış ve kiralama görüşmelerin, kaparo akışları ve sözleşme
            durumların. Tüm tutarlar Arsam güvenli hesabında saklanır.
          </p>
        </header>

        {/* Tab'lar */}
        <div
          role="tablist"
          aria-label="İşlem durumu"
          className="mt-6 inline-flex p-1 rounded-2xl border border-border bg-card overflow-x-auto"
        >
          {TAB_LABELS.map((t) => (
            <button
              key={t.value}
              type="button"
              role="tab"
              aria-selected={tab === t.value}
              onClick={() => setTab(t.value)}
              className={cn(
                "min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition whitespace-nowrap",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                tab === t.value
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted/60",
              )}
            >
              {t.label}
              <span
                className={cn(
                  "ml-2 inline-flex min-w-[20px] h-5 items-center justify-center rounded-full text-[10px] font-semibold px-1.5",
                  tab === t.value
                    ? "bg-accent-foreground/15 text-accent-foreground"
                    : "bg-foreground/5 text-foreground",
                )}
              >
                {counts[t.value]}
              </span>
            </button>
          ))}
        </div>

        {/* Liste */}
        {filtered.length === 0 ? (
          <EmptyState tab={tab} />
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {filtered.map((t) => (
              <li key={t.transaction_id}>
                <TransactionCard transaction={t} />
              </li>
            ))}
          </ul>
        )}
      </main>

      <Footer />
    </>
  );
}

// ---------------------------------------------------------------------------
// Transaction kartı
// ---------------------------------------------------------------------------

function TransactionCard({ transaction }: { transaction: Transaction }) {
  const stepIdx = getStepIndex(transaction.status);
  const counterpartyName =
    transaction.current_user_role === "Alıcı"
      ? transaction.seller_name
      : transaction.buyer_name;
  const counterpartyRole =
    transaction.current_user_role === "Alıcı" ? "Satıcı" : "Alıcı";

  return (
    <article className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-4 h-full">
      {/* Üst satır: tip + durum */}
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2">
            <Handshake
              size={16}
              aria-hidden="true"
              className="text-muted-foreground"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {transaction.type === "Satış" ? "Satış işlemi" : "Kira işlemi"} ·{" "}
              {transaction.current_user_role}
            </span>
          </div>
          <h2 className="mt-2 font-serif text-lg sm:text-xl font-light tracking-tight text-foreground line-clamp-2">
            {transaction.listing_title}
          </h2>
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin size={12} aria-hidden="true" />
            {transaction.listing_address}
          </p>
        </div>
        <Badge variant={transactionStatusVariant(transaction.status)}>
          {transaction.status}
        </Badge>
      </header>

      {/* Karşı taraf + tutar */}
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {counterpartyRole}
          </dt>
          <dd className="mt-1 text-foreground font-medium truncate">
            {counterpartyName}
          </dd>
        </div>
        <div className="text-right">
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {transaction.type === "Kira" ? "Aylık" : "Toplam"}
          </dt>
          <dd className="mt-1 text-foreground font-medium tabular-nums">
            {TRY_FORMATTER.format(transaction.amount)}
          </dd>
        </div>
      </dl>

      {/* Adım göstergesi */}
      <StepIndicator currentStepIdx={stepIdx} disputed={transaction.status === "Uyuşmazlıkta"} />

      {/* Footer */}
      <footer className="mt-auto flex items-center justify-between gap-3 pt-2 border-t border-border">
        <span className="text-xs text-muted-foreground tabular-nums">
          Son güncelleme:{" "}
          {DATE_FORMATTER.format(new Date(transaction.updated_at))}
        </span>
        <Button asChild variant="outline" size="sm" className="min-h-[44px]">
          <Link to={`/uye/islemler/${transaction.transaction_id}`}>
            Detay
            <CaretRight size={14} aria-hidden="true" />
          </Link>
        </Button>
      </footer>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Adım göstergesi
// ---------------------------------------------------------------------------

function StepIndicator({
  currentStepIdx,
  disputed,
}: {
  currentStepIdx: number;
  disputed: boolean;
}) {
  if (disputed) {
    return (
      <div className="rounded-xl bg-foreground/5 px-3 py-2.5 text-xs flex items-center gap-2 text-foreground">
        <Warning size={14} aria-hidden="true" />
        <span>Uyuşmazlık çözüm sürecinde</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-1.5">
        {TRANSACTION_STEPS.map((step, idx) => {
          const completed = idx < currentStepIdx || currentStepIdx === TRANSACTION_STEPS.length;
          const current = idx === currentStepIdx && currentStepIdx !== TRANSACTION_STEPS.length;
          return (
            <div
              key={step}
              className={cn(
                "h-1.5 flex-1 rounded-full transition",
                completed
                  ? "bg-accent"
                  : current
                    ? "bg-accent/60"
                    : "bg-muted",
              )}
              aria-label={`${step} ${completed ? "tamamlandı" : current ? "aktif" : "bekliyor"}`}
            />
          );
        })}
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground font-mono uppercase tracking-[0.12em]">
        <span>{TRANSACTION_STEPS[0]}</span>
        <span>{TRANSACTION_STEPS[TRANSACTION_STEPS.length - 1]}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Empty state
// ---------------------------------------------------------------------------

function EmptyState({ tab }: { tab: Tab }) {
  const config: Record<
    Tab,
    { icon: PhosphorIcon; title: string; desc: string }
  > = {
    aktif: {
      icon: ShieldCheck,
      title: "Aktif işlem yok",
      desc: "Bir ilanla görüşme başlattığında burada listelenir.",
    },
    tamamlanan: {
      icon: CheckCircle,
      title: "Henüz tamamlanan işlem yok",
      desc: "Tapu veya sözleşme imzası tamamlanan işlemler burada arşivlenir.",
    },
    uyusmazlik: {
      icon: Warning,
      title: "Uyuşmazlıklı işlem yok",
      desc: "İşlem sırasında bir sorun yaşarsan Çözüm Merkezi devreye girer.",
    },
  };

  const { icon: Icon, title, desc } = config[tab];

  return (
    <div className="mt-8 rounded-2xl border border-border bg-card p-8 sm:p-12 text-center">
      <div className="mx-auto inline-flex text-muted-foreground" aria-hidden="true">
        <Icon size={36} weight="duotone" />
      </div>
      <h3 className="mt-3 font-serif text-xl sm:text-2xl font-light tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
        {desc}
      </p>
      <Button asChild className="mt-6 min-h-[44px]">
        <Link to="/ilan">İlanları gez</Link>
      </Button>
    </div>
  );
}
