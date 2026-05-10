/**
 * /uye/dogrula/durum — KYC durumu (M04).
 *
 * Mock current user'ın `kyc_durumu` ve `kyc_tarihi`'ni gösterir.
 * Durum kartı + zaman çizelgesi + duruma özel CTA.
 * Reddedildi → "Yeniden başvur" butonu /dogrula'ya yönlendirir.
 */
import type { MetaFunction } from "react-router";
import { Link, useNavigate } from "react-router";
import {
  ArrowClockwise,
  CheckCircle,
  Clock,
  IdentificationCard,
  ShieldCheck,
  WarningCircle,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  getCurrentUser,
  kycStatusMeta,
} from "~/modules/identity/lib/mock";
import type { KYCStatus } from "~/modules/identity/lib/types";

export const meta: MetaFunction = () => [
  { title: "Doğrulama durumu — Arsam" },
  {
    name: "description",
    content: "Kimlik doğrulama başvurunun mevcut durumunu ve sonraki adımları gör.",
  },
];

function formatDateTimeTR(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function statusIcon(status: KYCStatus) {
  switch (status) {
    case "Onaylandı":
      return <CheckCircle size={28} weight="duotone" />;
    case "İnceleme":
      return <Clock size={28} weight="duotone" />;
    case "Bekleniyor":
      return <IdentificationCard size={28} weight="duotone" />;
    case "Reddedildi":
      return <XCircle size={28} weight="duotone" />;
  }
}

export default function DogrulaDurumRoute() {
  const navigate = useNavigate();
  const me = getCurrentUser();
  const meta = kycStatusMeta(me.kyc_durumu);

  // Zaman çizelgesi adımları (durum bazlı tamamlanma)
  const timeline: { label: string; tamamlandi: boolean; aktif: boolean }[] = [
    {
      label: "Başvuru gönderildi",
      tamamlandi: me.kyc_durumu !== "Bekleniyor",
      aktif: me.kyc_durumu === "Bekleniyor",
    },
    {
      label: "Belgeler inceleniyor",
      tamamlandi:
        me.kyc_durumu === "Onaylandı" || me.kyc_durumu === "Reddedildi",
      aktif: me.kyc_durumu === "İnceleme",
    },
    {
      label: "Sonuç bildirildi",
      tamamlandi:
        me.kyc_durumu === "Onaylandı" || me.kyc_durumu === "Reddedildi",
      aktif: false,
    },
  ];

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Identity-Trust · KYC Durumu
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Doğrulama durumu
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {me.ad} {me.soyad} · {me.email}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* Durum kartı */}
          <section className="rounded-2xl border border-border bg-card shadow-sm p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div
                className={cn(
                  "h-14 w-14 rounded-2xl inline-flex items-center justify-center flex-shrink-0",
                  me.kyc_durumu === "Onaylandı" &&
                    "bg-accent text-accent-foreground",
                  me.kyc_durumu === "İnceleme" &&
                    "bg-muted text-foreground",
                  me.kyc_durumu === "Bekleniyor" &&
                    "bg-muted text-muted-foreground",
                  me.kyc_durumu === "Reddedildi" &&
                    "bg-foreground text-background",
                )}
                aria-hidden="true"
              >
                {statusIcon(me.kyc_durumu)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
                    {me.kyc_durumu}
                  </h2>
                  <Badge variant={meta.variant}>
                    {me.kyc_durumu === "Onaylandı"
                      ? "Onaylı kullanıcı"
                      : me.kyc_durumu === "İnceleme"
                        ? "Beklemede"
                        : me.kyc_durumu === "Reddedildi"
                          ? "Reddedildi"
                          : "Başvuru bekliyor"}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-foreground leading-relaxed">
                  {meta.aciklama}
                </p>
                {me.kyc_tarihi && (
                  <p className="mt-2 text-xs text-muted-foreground inline-flex items-center gap-1.5">
                    <Clock size={12} weight="duotone" aria-hidden="true" />
                    Son güncelleme: {formatDateTimeTR(me.kyc_tarihi)}
                  </p>
                )}
              </div>
            </div>

            {/* Zaman çizelgesi */}
            <ol className="mt-6 border-t border-border pt-5 flex flex-col gap-3">
              {timeline.map((step, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3"
                >
                  <span
                    className={cn(
                      "h-6 w-6 rounded-full inline-flex items-center justify-center text-xs flex-shrink-0",
                      step.tamamlandi
                        ? "bg-accent text-accent-foreground"
                        : step.aktif
                          ? "bg-foreground text-background"
                          : "bg-muted text-muted-foreground",
                    )}
                    aria-hidden="true"
                  >
                    {step.tamamlandi ? (
                      <CheckCircle size={14} weight="bold" />
                    ) : (
                      i + 1
                    )}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      step.tamamlandi || step.aktif
                        ? "text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {step.label}
                  </span>
                </li>
              ))}
            </ol>

            {/* Duruma özel CTA */}
            <div className="mt-6 flex flex-col sm:flex-row gap-2">
              {me.kyc_durumu === "Bekleniyor" && (
                <Button
                  className="min-h-[44px] gap-2"
                  onClick={() => navigate("/dogrula")}
                >
                  <IdentificationCard size={16} weight="bold" />
                  Doğrulamayı başlat
                </Button>
              )}
              {me.kyc_durumu === "İnceleme" && (
                <Button
                  asChild
                  variant="outline"
                  className="min-h-[44px] gap-2"
                >
                  <Link to="/uye/hesabim">Hesabıma dön</Link>
                </Button>
              )}
              {me.kyc_durumu === "Onaylandı" && (
                <>
                  <Button asChild className="min-h-[44px] gap-2">
                    <Link to="/ilan">
                      <ShieldCheck size={16} weight="bold" />
                      İlan vermeye başla
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="min-h-[44px]"
                  >
                    <Link to="/uye/hesabim">Hesabıma dön</Link>
                  </Button>
                </>
              )}
              {me.kyc_durumu === "Reddedildi" && (
                <>
                  <Button
                    className="min-h-[44px] gap-2"
                    onClick={() => navigate("/dogrula")}
                  >
                    <ArrowClockwise size={16} weight="bold" />
                    Yeniden başvur
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="min-h-[44px]"
                  >
                    <Link to="/uye/hesabim">Hesabıma dön</Link>
                  </Button>
                </>
              )}
            </div>
          </section>

          {/* Yan panel */}
          <aside className="flex flex-col gap-3 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className={cn(
                "font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
              )}>
                Hesap özeti
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                <dt className="text-muted-foreground">Hesap tipi</dt>
                <dd className="text-foreground text-right">{me.hesap_tipi}</dd>
                <dt className="text-muted-foreground">E-posta</dt>
                <dd className="text-foreground text-right truncate">
                  {me.email}
                </dd>
                <dt className="text-muted-foreground">Telefon</dt>
                <dd className="text-foreground text-right">{me.telefon}</dd>
                <dt className="text-muted-foreground">Üyelik</dt>
                <dd className="text-foreground text-right">
                  {new Intl.DateTimeFormat("tr-TR", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  }).format(new Date(me.uyelik_tarihi))}
                </dd>
              </dl>
            </div>

            {me.kyc_durumu !== "Onaylandı" && (
              <div className="rounded-2xl border border-border bg-muted/40 p-4 flex gap-3">
                <WarningCircle
                  size={20}
                  weight="duotone"
                  aria-hidden="true"
                  className="flex-shrink-0 text-foreground/70 mt-0.5"
                />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Doğrulanmamış hesaplar ilan veremez ve bazı özellikleri (iletişim
                  paylaşımı, vitrin paketi, vs.) kullanamaz.
                </p>
              </div>
            )}
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
