/**
 * /odeme/basarili — Ödeme başarı ekranı (M07).
 *
 * - Tam ortalı, `max-w-md` kart.
 * - `bg-card border` (yeşil değil); icon dairesi `bg-accent text-accent-foreground`.
 * - Mock sipariş bilgileri statik; dinamik veri sonra eklenir.
 * - "Faturayı indir" outline buton (mock — alert).
 * - Hesabıma dön CTA → `/uye/odemeler`.
 */
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import {
  Check,
  Download,
  ArrowRight,
  Receipt,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";

export const meta: MetaFunction = () => [
  { title: "Ödemen tamamlandı — Arsam" },
];

const TRY_FORMATTER = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

const DATE_FORMATTER = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default function OdemeBasariliRoute() {
  // Mock sipariş — gerçek implementasyonda search params veya state'ten gelir.
  const order = {
    payment_id: "pay_01HVAA001PREMIUMAY",
    amount: 249,
    plan_name: "Premium Üyelik",
    period: "ay" as const,
    created_at: new Date().toISOString(),
    invoice_number: "ARS-2026-000142",
  };

  function handleDownload(e: React.MouseEvent) {
    e.preventDefault();
    alert(`${order.invoice_number} numaralı fatura PDF olarak indirilecek (mock).`);
  }

  return (
    <>
      <Header />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12 sm:py-20 flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 sm:p-10 text-center">
          {/* Check icon */}
          <div
            className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground"
            aria-hidden="true"
          >
            <Check size={32} weight="bold" />
          </div>

          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Sipariş onaylandı
          </p>
          <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
            Ödemen tamamlandı
          </h1>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Teşekkürler! {order.plan_name} planı hesabına tanımlandı. Fatura
            kayıtlı e-postana gönderildi.
          </p>

          {/* Sipariş özeti */}
          <dl className="mt-6 rounded-xl border border-border bg-background/40 p-4 text-sm flex flex-col gap-2.5 text-left">
            <div className="flex items-baseline justify-between">
              <dt className="text-muted-foreground">Plan</dt>
              <dd className="text-foreground font-medium">
                {order.plan_name}
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-muted-foreground">Tutar</dt>
              <dd className="text-foreground font-medium tabular-nums">
                {TRY_FORMATTER.format(order.amount)} / {order.period}
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-muted-foreground">Sipariş No</dt>
              <dd className="font-mono text-xs text-foreground">
                {order.payment_id.toUpperCase()}
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-muted-foreground">Tarih</dt>
              <dd className="text-foreground tabular-nums text-xs">
                {DATE_FORMATTER.format(new Date(order.created_at))}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-border pt-2.5 mt-1">
              <dt className="text-muted-foreground">Fatura No</dt>
              <dd className="font-mono text-xs text-foreground">
                {order.invoice_number}
              </dd>
            </div>
          </dl>

          {/* CTA'lar */}
          <div className="mt-6 flex flex-col gap-2.5">
            <Button asChild className="w-full min-h-[48px]">
              <Link to="/uye/odemeler">
                Hesabıma dön <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleDownload}
              className="w-full min-h-[44px]"
            >
              <Download size={16} aria-hidden="true" />
              Faturayı indir (PDF)
            </Button>
            <Button asChild variant="ghost" className="w-full min-h-[44px]">
              <Link to={`/uye/odemeler/${order.payment_id}/fatura`}>
                <Receipt size={16} aria-hidden="true" />
                Faturayı görüntüle
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
