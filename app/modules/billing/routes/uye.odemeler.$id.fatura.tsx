/**
 * /uye/odemeler/:id/fatura — Fatura görüntüsü (M07).
 *
 * - Print-friendly e-arşiv format.
 * - Üst sağ: "Yazdır" + "PDF olarak indir" (mock).
 * - 404 fallback: id geçersiz veya fatura yoksa.
 */
import type { MetaFunction } from "react-router";
import { Link, useParams } from "react-router";
import {
  Download,
  Printer,
  ArrowLeft,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";

import {
  getInvoiceByPaymentId,
  getPaymentById,
} from "~/modules/billing/lib/mock";

export const meta: MetaFunction = () => [
  { title: "Fatura — Arsam" },
];

const TRY_FORMATTER = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 2,
});

const DATE_FORMATTER = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

export default function UyeOdemeFaturaRoute() {
  const { id } = useParams();

  if (!id) return <FaturaNotFound />;

  const payment = getPaymentById(id);
  const invoice = getInvoiceByPaymentId(id);

  if (!payment || !invoice) return <FaturaNotFound />;

  function handlePrint() {
    if (typeof window !== "undefined") window.print();
  }

  function handleDownload() {
    alert(`${invoice?.invoice_number} faturası PDF olarak indirilecek (mock).`);
  }

  return (
    <>
      <Header />

      <main className="max-w-screen-md mx-auto px-4 sm:px-6 py-6 sm:py-12">
        {/* Geri + aksiyonlar */}
        <div className="mb-6 flex items-center justify-between gap-3 print:hidden">
          <Button asChild variant="ghost" size="sm" className="min-h-[44px]">
            <Link to="/uye/odemeler">
              <ArrowLeft size={16} aria-hidden="true" />
              Ödemelerim
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handlePrint}
              className="min-h-[44px]"
            >
              <Printer size={16} aria-hidden="true" />
              <span className="hidden sm:inline ml-1.5">Yazdır</span>
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleDownload}
              className="min-h-[44px]"
            >
              <Download size={16} aria-hidden="true" />
              <span className="hidden sm:inline ml-1.5">PDF indir</span>
            </Button>
          </div>
        </div>

        {/* Fatura kartı */}
        <article className="rounded-2xl border border-border bg-card p-6 sm:p-10 print:border-0 print:shadow-none">
          {/* Başlık satırı */}
          <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 pb-6 border-b border-border">
            <div>
              <p className="font-serif text-3xl font-light tracking-tight text-foreground">
                Arsam
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Sahibinden tarzı emlak platformu
              </p>
              <address className="not-italic mt-3 text-xs text-muted-foreground leading-relaxed">
                Arsam Teknoloji A.Ş.
                <br />
                Esentepe Mah. Büyükdere Cad. No:201 Şişli / İstanbul
                <br />
                Vergi Dairesi: Şişli — VKN: 0000000001
                <br />
                MERSIS: 0000000000000001
              </address>
            </div>
            <div className="sm:text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                e-Arşiv Fatura
              </p>
              <p className="mt-1 font-mono text-base text-foreground">
                {invoice.invoice_number}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Düzenleme tarihi
              </p>
              <p className="text-sm text-foreground tabular-nums">
                {DATE_FORMATTER.format(new Date(invoice.issue_date))}
              </p>
              <Badge variant="default" className="mt-3">
                {payment.status}
              </Badge>
            </div>
          </header>

          {/* Müşteri / Tedarikçi */}
          <section className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Sayın
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {invoice.customer_name}
              </p>
              <address className="not-italic mt-1 text-xs text-muted-foreground leading-relaxed">
                {invoice.customer_address}
              </address>
              {invoice.customer_tax_no && (
                <p className="mt-1.5 text-xs text-muted-foreground">
                  VKN: {invoice.customer_tax_no}
                </p>
              )}
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Ödeme
              </p>
              <p className="mt-1.5 text-sm text-foreground">
                Kredi Kartı (•••• {payment.card_last4})
              </p>
              <p className="mt-1 text-xs text-muted-foreground font-mono">
                Sipariş No: {payment.payment_id.toUpperCase()}
              </p>
            </div>
          </section>

          {/* Kalemler tablosu */}
          <section className="mt-8">
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="text-left p-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Açıklama
                    </th>
                    <th className="text-center p-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Miktar
                    </th>
                    <th className="text-right p-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Birim Fiyat
                    </th>
                    <th className="text-right p-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Tutar
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {invoice.items.map((item) => (
                    <tr key={item.description}>
                      <td className="p-3 text-foreground">
                        {item.description}
                      </td>
                      <td className="p-3 text-center text-foreground tabular-nums">
                        {item.quantity}
                      </td>
                      <td className="p-3 text-right text-foreground tabular-nums">
                        {TRY_FORMATTER.format(item.unit_price)}
                      </td>
                      <td className="p-3 text-right text-foreground font-medium tabular-nums">
                        {TRY_FORMATTER.format(item.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Toplam */}
            <dl className="mt-4 ml-auto max-w-xs flex flex-col gap-2 text-sm">
              <div className="flex items-baseline justify-between">
                <dt className="text-muted-foreground">Mal/Hizmet Tutarı</dt>
                <dd className="text-foreground tabular-nums">
                  {TRY_FORMATTER.format(invoice.subtotal)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="text-muted-foreground">KDV %18</dt>
                <dd className="text-foreground tabular-nums">
                  {TRY_FORMATTER.format(invoice.vat)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-border pt-2.5 mt-1">
                <dt className="font-medium text-foreground">Genel Toplam</dt>
                <dd className="font-serif text-2xl font-light text-foreground tabular-nums">
                  {TRY_FORMATTER.format(invoice.total)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Yasal not */}
          <footer className="mt-8 pt-6 border-t border-border text-xs text-muted-foreground leading-relaxed">
            <p>
              Bu fatura 5018 sayılı Kanun ve VUK 397 sıra no.lu Tebliği
              kapsamında elektronik ortamda düzenlenmiştir. İade işlemleri için
              fatura tarihinden itibaren 14 gün içinde başvurabilirsiniz.
            </p>
            <p className="mt-2">
              Sorularınız için: destek@arsam.example · 0850 000 00 00
            </p>
          </footer>
        </article>
      </main>

      <Footer />
    </>
  );
}

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------

function FaturaNotFound() {
  return (
    <>
      <Header />
      <main className="max-w-screen-md mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="rounded-2xl border border-border bg-card p-8 sm:p-12 text-center">
          <WarningCircle
            size={36}
            weight="duotone"
            className="mx-auto text-muted-foreground"
            aria-hidden="true"
          />
          <h1 className="mt-3 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
            Fatura bulunamadı
          </h1>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
            Aradığın fatura kaydı sistemimizde yok ya da erişim hakkın
            bulunmuyor olabilir.
          </p>
          <Button asChild className="mt-6 min-h-[44px]">
            <Link to="/uye/odemeler">Ödemelerime dön</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
