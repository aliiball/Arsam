/**
 * /uye/odemeler — Üyenin ödeme geçmişi (M07).
 *
 * - Üst: özet kart (toplam ödenen, fatura sayısı, son ödeme).
 * - Filtre: durum + yıl select (in-memory).
 * - Desktop: tablo. Mobile (`< sm`): kart liste.
 * - Empty state ayrı.
 */
import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import {
  Receipt,
  Download,
  ArrowClockwise,
  Funnel,
  CalendarBlank,
  CreditCard,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  getCurrentUserPayments,
  paymentStatusVariant,
} from "~/modules/billing/lib/mock";
import type { Payment, PaymentStatus } from "~/modules/billing/lib/types";

export const meta: MetaFunction = () => [
  { title: "Ödemelerim — Arsam" },
];

const TRY_FORMATTER = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

const TRY_FORMATTER_2 = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 2,
});

const DATE_FORMATTER = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const STATUS_OPTIONS: { value: PaymentStatus | "all"; label: string }[] = [
  { value: "all", label: "Tüm durumlar" },
  { value: "Tamamlandı", label: "Tamamlandı" },
  { value: "Beklemede", label: "Beklemede" },
  { value: "İade Edildi", label: "İade Edildi" },
  { value: "Başarısız", label: "Başarısız" },
];

export default function UyeOdemelerRoute() {
  const allPayments = useMemo(() => getCurrentUserPayments(), []);
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "all">(
    "all",
  );
  const [yearFilter, setYearFilter] = useState<string>("all");

  const years = useMemo(() => {
    const set = new Set(
      allPayments.map((p) => new Date(p.created_at).getFullYear().toString()),
    );
    return Array.from(set).sort((a, b) => Number(b) - Number(a));
  }, [allPayments]);

  const filtered = useMemo(() => {
    return allPayments.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (yearFilter !== "all") {
        const y = new Date(p.created_at).getFullYear().toString();
        if (y !== yearFilter) return false;
      }
      return true;
    });
  }, [allPayments, statusFilter, yearFilter]);

  // Özet metrikleri
  const totalPaid = useMemo(
    () =>
      allPayments
        .filter((p) => p.status === "Tamamlandı")
        .reduce((sum, p) => sum + p.amount, 0),
    [allPayments],
  );

  const invoiceCount = useMemo(
    () => allPayments.filter((p) => p.invoice_id).length,
    [allPayments],
  );

  const lastPayment = allPayments[0];

  return (
    <>
      <Header />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        {/* Başlık */}
        <header>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Hesabım · Ödemeler
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Ödemelerim
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tüm ödeme geçmişin, faturaların ve iade durumların.
          </p>
        </header>

        {/* Özet kartları */}
        <section
          aria-label="Ödeme özeti"
          className="mt-6 grid gap-3 sm:grid-cols-3"
        >
          <SummaryCard
            label="Toplam ödenen"
            value={TRY_FORMATTER.format(totalPaid)}
            icon={<CreditCard size={20} aria-hidden="true" />}
          />
          <SummaryCard
            label="Kesilen fatura"
            value={`${invoiceCount} adet`}
            icon={<Receipt size={20} aria-hidden="true" />}
          />
          <SummaryCard
            label="Son ödeme"
            value={
              lastPayment
                ? DATE_FORMATTER.format(new Date(lastPayment.created_at))
                : "—"
            }
            icon={<CalendarBlank size={20} aria-hidden="true" />}
          />
        </section>

        {/* Filtreler */}
        <section
          aria-label="Filtreler"
          className="mt-6 rounded-2xl border border-border bg-card p-4 sm:p-5 flex flex-wrap items-center gap-3"
        >
          <Funnel
            size={18}
            aria-hidden="true"
            className="text-muted-foreground"
          />
          <div className="flex items-center gap-2">
            <label htmlFor="status-filter" className="sr-only">
              Durum
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as PaymentStatus | "all")
              }
              className={selectClass}
            >
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="year-filter" className="sr-only">
              Yıl
            </label>
            <select
              id="year-filter"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className={selectClass}
            >
              <option value="all">Tüm yıllar</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <span className="ml-auto text-xs text-muted-foreground">
            {filtered.length} kayıt
          </span>
        </section>

        {/* Liste */}
        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* Mobile: kart liste */}
            <ul className="mt-6 sm:hidden flex flex-col gap-3">
              {filtered.map((p) => (
                <li key={p.payment_id}>
                  <PaymentCard payment={p} />
                </li>
              ))}
            </ul>

            {/* Desktop: tablo */}
            <div className="mt-6 hidden sm:block rounded-2xl border border-border bg-card overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="text-left p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Tarih
                    </th>
                    <th className="text-left p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Hizmet
                    </th>
                    <th className="text-left p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Kart
                    </th>
                    <th className="text-right p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Tutar
                    </th>
                    <th className="text-left p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Durum
                    </th>
                    <th className="text-right p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Aksiyon
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((p) => (
                    <tr key={p.payment_id} className="hover:bg-muted/30">
                      <td className="p-4 text-foreground tabular-nums whitespace-nowrap">
                        {DATE_FORMATTER.format(new Date(p.created_at))}
                      </td>
                      <td className="p-4 text-foreground">{p.plan_name}</td>
                      <td className="p-4 text-muted-foreground font-mono text-xs">
                        •••• {p.card_last4}
                      </td>
                      <td className="p-4 text-foreground font-medium tabular-nums text-right">
                        {TRY_FORMATTER_2.format(p.amount)}
                      </td>
                      <td className="p-4">
                        <Badge variant={paymentStatusVariant(p.status)}>
                          {p.status}
                        </Badge>
                      </td>
                      <td className="p-4 text-right">
                        <PaymentActions payment={p} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

// ---------------------------------------------------------------------------
// Summary card
// ---------------------------------------------------------------------------

function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
          {label}
        </p>
      </div>
      <p className="mt-2 font-serif text-2xl font-light tracking-tight text-foreground">
        {value}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Mobile payment card
// ---------------------------------------------------------------------------

function PaymentCard({ payment }: { payment: Payment }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">
            {payment.plan_name}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {DATE_FORMATTER.format(new Date(payment.created_at))} · ••••{" "}
            {payment.card_last4}
          </p>
        </div>
        <Badge variant={paymentStatusVariant(payment.status)}>
          {payment.status}
        </Badge>
      </div>
      <div className="mt-3 flex items-baseline justify-between">
        <p className="font-serif text-xl font-light text-foreground tabular-nums">
          {TRY_FORMATTER_2.format(payment.amount)}
        </p>
        <PaymentActions payment={payment} />
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Aksiyon butonları
// ---------------------------------------------------------------------------

function PaymentActions({ payment }: { payment: Payment }) {
  const canDownload =
    payment.status === "Tamamlandı" || payment.status === "İade Edildi";
  const canRefund = payment.status === "Tamamlandı";

  return (
    <div className="inline-flex items-center gap-1.5">
      {canDownload && payment.invoice_id && (
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="min-h-[44px] min-w-[44px] px-2.5"
        >
          <Link
            to={`/uye/odemeler/${payment.payment_id}/fatura`}
            aria-label="Faturayı görüntüle"
          >
            <Receipt size={16} aria-hidden="true" />
            <span className="hidden md:inline ml-1.5">Fatura</span>
          </Link>
        </Button>
      )}
      {canDownload && payment.invoice_id && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() =>
            alert(`${payment.payment_id} faturası indirilecek (mock).`)
          }
          aria-label="Faturayı PDF olarak indir"
          className="min-h-[44px] min-w-[44px] px-2.5"
        >
          <Download size={16} aria-hidden="true" />
        </Button>
      )}
      {canRefund && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() =>
            alert(`${payment.payment_id} için iade talebi oluşturulacak (mock).`)
          }
          aria-label="İade talep et"
          className="min-h-[44px] min-w-[44px] px-2.5"
        >
          <ArrowClockwise size={16} aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Empty state
// ---------------------------------------------------------------------------

function EmptyState() {
  return (
    <div className="mt-8 rounded-2xl border border-border bg-card p-8 sm:p-12 text-center">
      <CreditCard
        size={36}
        weight="duotone"
        className="mx-auto text-muted-foreground"
        aria-hidden="true"
      />
      <h3 className="mt-3 font-serif text-xl sm:text-2xl font-light tracking-tight text-foreground">
        Henüz ödeme yok
      </h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
        Premium plana geçtiğinde tüm ödemeleri burada toplu olarak görebilirsin.
      </p>
      <Button asChild className="mt-6 min-h-[44px]">
        <Link to="/premium">Planları incele</Link>
      </Button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stil
// ---------------------------------------------------------------------------

const selectClass = cn(
  "min-h-[44px] px-3 py-2 rounded-xl text-sm",
  "bg-background border border-border text-foreground",
  "focus:outline-none focus:border-foreground/40",
  "appearance-none pr-8 bg-no-repeat bg-[length:16px_16px] bg-[right_0.5rem_center]",
);
