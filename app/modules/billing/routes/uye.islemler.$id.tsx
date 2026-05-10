/**
 * /uye/islemler/:id — Tek escrow işlem detayı (M08 + M09).
 *
 * - Üst banner: durum + adım göstergesi (5 adım) + uyuşmazlık vurgusu.
 * - 3 kart (mobil dikey, lg+ 3 kolon):
 *   1) İşlem detayı: mülk, tutarlar, taraflar
 *   2) Escrow bakiye: kaparo, kalan, ödeme planı
 *   3) Sözleşme: e-imza durumu, doküman linkleri
 * - Eylemler: Sözleşmeyi imzala / Mesaj at / Uyuşmazlık aç (mock).
 * - Zaman çizgisi: timeline event'leri sıralı.
 * - 404 fallback.
 */
import type { MetaFunction } from "react-router";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  WarningCircle,
  Buildings,
  Wallet,
  FileText,
  ChatCircleText,
  PenNib,
  Warning,
  Check,
  MapPin,
  Receipt,
  CalendarBlank,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  TRANSACTION_STEPS,
  getStepIndex,
  getTransactionById,
  transactionStatusVariant,
} from "~/modules/billing/lib/mock";

export const meta: MetaFunction = () => [
  { title: "Escrow işlemi — Arsam" },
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
  month: "long",
  year: "numeric",
});

const DATETIME_FORMATTER = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default function UyeIslemDetayRoute() {
  const { id } = useParams();

  if (!id) return <NotFound />;

  const t = getTransactionById(id);
  if (!t) return <NotFound />;

  const stepIdx = getStepIndex(t.status);
  const disputed = t.status === "Uyuşmazlıkta";
  const completed = t.status === "Tamamlandı";

  const counterpartyName =
    t.current_user_role === "Alıcı" ? t.seller_name : t.buyer_name;
  const counterpartyRole =
    t.current_user_role === "Alıcı" ? "Satıcı" : "Alıcı";

  const remaining = Math.max(0, t.amount - (t.deposit_paid ? t.deposit_amount : 0));
  const commissionAmount = (t.amount * t.commission_rate) / 100;

  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        {/* Geri */}
        <div className="mb-6">
          <Button asChild variant="ghost" size="sm" className="min-h-[44px]">
            <Link to="/uye/islemler">
              <ArrowLeft size={16} aria-hidden="true" />
              İşlemlerim
            </Link>
          </Button>
        </div>

        {/* Üst banner */}
        <header
          className={cn(
            "rounded-2xl border p-5 sm:p-7",
            disputed
              ? "border-foreground/20 bg-foreground/5"
              : "border-border bg-card",
          )}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t.type === "Satış" ? "Satış işlemi" : "Kira işlemi"} ·{" "}
                  {t.current_user_role}
                </span>
              </div>
              <h1 className="mt-2 font-serif text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-foreground">
                {t.listing_title}
              </h1>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin size={14} aria-hidden="true" />
                {t.listing_address}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={transactionStatusVariant(t.status)}>
                {t.status}
              </Badge>
              <Link
                to={`/ilan/${t.listing_id}`}
                className="text-xs text-muted-foreground hover:text-foreground underline-offset-2 hover:underline"
              >
                İlanı gör
              </Link>
            </div>
          </div>

          {/* Adım göstergesi */}
          <div className="mt-6">
            {disputed ? (
              <div className="rounded-xl bg-foreground/10 px-4 py-3 flex items-start gap-3">
                <Warning
                  size={18}
                  aria-hidden="true"
                  className="text-foreground shrink-0 mt-0.5"
                />
                <div className="text-sm">
                  <p className="font-medium text-foreground">
                    Uyuşmazlık çözüm sürecinde
                  </p>
                  <p className="text-muted-foreground mt-0.5">
                    Talep Çözüm Merkezi'ne iletildi. Karşı tarafın 7 iş günü
                    içinde yanıt vermesi bekleniyor.
                  </p>
                </div>
              </div>
            ) : (
              <ol className="grid grid-cols-5 gap-2">
                {TRANSACTION_STEPS.map((step, idx) => {
                  const done = idx < stepIdx || completed;
                  const current = idx === stepIdx && !completed;
                  return (
                    <li
                      key={step}
                      className="flex flex-col items-center text-center"
                    >
                      <div
                        className={cn(
                          "h-8 w-8 rounded-full inline-flex items-center justify-center text-xs font-medium transition",
                          done
                            ? "bg-accent text-accent-foreground"
                            : current
                              ? "bg-accent/30 text-foreground border-2 border-accent"
                              : "bg-muted text-muted-foreground",
                        )}
                      >
                        {done ? (
                          <Check size={14} weight="bold" aria-hidden="true" />
                        ) : (
                          idx + 1
                        )}
                      </div>
                      <span
                        className={cn(
                          "mt-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-[0.08em] leading-tight",
                          done || current
                            ? "text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        {step}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </header>

        {/* 3 kart */}
        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          {/* 1) İşlem detayı */}
          <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Buildings size={18} aria-hidden="true" />
              <h2 className="font-serif text-lg font-light tracking-tight text-foreground">
                İşlem detayı
              </h2>
            </div>
            <dl className="mt-4 flex flex-col gap-3 text-sm">
              <DRow
                term={t.type === "Kira" ? "Aylık kira" : "Satış bedeli"}
                desc={TRY_FORMATTER.format(t.amount)}
              />
              <DRow term={counterpartyRole} desc={counterpartyName} />
              <DRow term="Senin rolün" desc={t.current_user_role} />
              <DRow
                term="İşlem başlangıcı"
                desc={DATE_FORMATTER.format(new Date(t.created_at))}
              />
              {t.signed_at && (
                <DRow
                  term="İmza tarihi"
                  desc={DATE_FORMATTER.format(new Date(t.signed_at))}
                />
              )}
              <DRow
                term={`Komisyon (%${t.commission_rate})`}
                desc={TRY_FORMATTER.format(commissionAmount)}
              />
            </dl>
          </article>

          {/* 2) Escrow bakiye */}
          <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Wallet size={18} aria-hidden="true" />
              <h2 className="font-serif text-lg font-light tracking-tight text-foreground">
                Escrow bakiye
              </h2>
            </div>
            <div className="mt-4 rounded-xl bg-muted/40 px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Güvenli hesapta
              </p>
              <p className="mt-1 font-serif text-2xl font-light tracking-tight text-foreground tabular-nums">
                {TRY_FORMATTER_2.format(
                  t.deposit_paid ? t.deposit_amount : 0,
                )}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                <ShieldCheck size={12} aria-hidden="true" />
                Arsam Trust hesabında saklanıyor
              </p>
            </div>
            <dl className="mt-4 flex flex-col gap-3 text-sm">
              <DRow
                term="Kaparo / depozit"
                desc={TRY_FORMATTER.format(t.deposit_amount)}
                badge={
                  t.deposit_paid ? (
                    <Badge variant="default">Yatırıldı</Badge>
                  ) : (
                    <Badge variant="outline">Beklemede</Badge>
                  )
                }
              />
              <DRow
                term="Kalan bakiye"
                desc={TRY_FORMATTER.format(remaining)}
              />
              <DRow
                term="Para birimi"
                desc={t.currency}
              />
            </dl>
          </article>

          {/* 3) Sözleşme */}
          <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <FileText size={18} aria-hidden="true" />
              <h2 className="font-serif text-lg font-light tracking-tight text-foreground">
                Sözleşme
              </h2>
            </div>
            <div className="mt-4 rounded-xl border border-border p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-foreground">
                  {t.type === "Kira" ? "Kira sözleşmesi" : "Satış vaadi"}
                </p>
                {t.contract_signed ? (
                  <Badge variant="default">İmzalandı</Badge>
                ) : (
                  <Badge variant="outline">Beklemede</Badge>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {t.contract_signed
                  ? `${t.signed_at ? DATE_FORMATTER.format(new Date(t.signed_at)) : "—"} tarihinde her iki tarafça e-imza ile imzalandı.`
                  : "Sözleşme taslağı hazırlandı. Tarafların e-imza onayı bekleniyor."}
              </p>
            </div>

            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => alert("Sözleşme PDF'i mock indirildi.")}
                  className="w-full inline-flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-border bg-background hover:bg-muted/40 min-h-[44px] transition text-left"
                >
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <FileText size={14} aria-hidden="true" />
                    Sözleşme metni
                  </span>
                  <span className="text-xs text-muted-foreground">PDF</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => alert("Tapu ekleri mock indirildi.")}
                  className="w-full inline-flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-border bg-background hover:bg-muted/40 min-h-[44px] transition text-left"
                >
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <Receipt size={14} aria-hidden="true" />
                    Ekler ve makbuzlar
                  </span>
                  <span className="text-xs text-muted-foreground">3 dosya</span>
                </button>
              </li>
            </ul>
          </article>
        </section>

        {/* Eylemler */}
        <section
          aria-label="Eylemler"
          className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <h2 className="font-serif text-lg font-light tracking-tight text-foreground">
            Eylemler
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            {!t.contract_signed && !disputed && !completed && (
              <Button
                type="button"
                onClick={() => alert("E-imza akışı başlatıldı (mock).")}
                className="min-h-[48px] w-full"
              >
                <PenNib size={16} aria-hidden="true" />
                Sözleşmeyi imzala
              </Button>
            )}
            <Button
              asChild
              variant="outline"
              className="min-h-[48px] w-full"
            >
              <Link to={`/mesajlar?with=${counterpartyName}`}>
                <ChatCircleText size={16} aria-hidden="true" />
                {counterpartyRole}'a mesaj at
              </Link>
            </Button>
            {!disputed && !completed && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  if (
                    window.confirm(
                      "Bu işlemde uyuşmazlık açmak istediğine emin misin? Çözüm Merkezi süreci başlatılır.",
                    )
                  ) {
                    alert("Uyuşmazlık talebi oluşturuldu (mock).");
                  }
                }}
                className="min-h-[48px] w-full"
              >
                <Warning size={16} aria-hidden="true" />
                Uyuşmazlık aç
              </Button>
            )}
          </div>
        </section>

        {/* Zaman çizgisi */}
        <section
          aria-label="Zaman çizgisi"
          className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-7"
        >
          <div className="flex items-center gap-2">
            <CalendarBlank size={18} aria-hidden="true" />
            <h2 className="font-serif text-lg font-light tracking-tight text-foreground">
              Zaman çizgisi
            </h2>
          </div>

          <ol className="mt-5 relative border-l border-border pl-6 ml-2 flex flex-col gap-5">
            {[...t.timeline].reverse().map((event, idx) => (
              <li key={`${event.date}-${idx}`} className="relative">
                <span
                  className={cn(
                    "absolute -left-[31px] h-3 w-3 rounded-full border-2",
                    idx === 0
                      ? "bg-accent border-accent"
                      : "bg-card border-border",
                  )}
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-foreground">
                  {event.event}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                  {DATETIME_FORMATTER.format(new Date(event.date))} ·{" "}
                  {event.actor}
                </p>
                {event.note && (
                  <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                    {event.note}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </section>
      </main>

      <Footer />
    </>
  );
}

// ---------------------------------------------------------------------------
// Detail row helper
// ---------------------------------------------------------------------------

function DRow({
  term,
  desc,
  badge,
}: {
  term: string;
  desc: string;
  badge?: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-muted-foreground">{term}</dt>
      <dd className="text-right text-foreground font-medium tabular-nums inline-flex items-center gap-2">
        {desc}
        {badge}
      </dd>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------

function NotFound() {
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
            İşlem bulunamadı
          </h1>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
            Aradığın işlem kaydı sistemimizde yok ya da erişim hakkın
            bulunmuyor olabilir.
          </p>
          <Button asChild className="mt-6 min-h-[44px]">
            <Link to="/uye/islemler">İşlemlerime dön</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}

