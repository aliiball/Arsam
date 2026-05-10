/**
 * /uye/analitik — Üye analitik dashboard (M15).
 *
 * Page header → 4 KPI kartı (mobil 2×2 → sm:4) → MiniChart trendler →
 * Top ilanlar liste → Görüntülenme kaynağı dağılımı → Cohort → Detaylı rapor CTA.
 */
import { useMemo } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  ArrowDown,
  ArrowUp,
  ChartLine,
  ChatCircleDots,
  Crown,
  DownloadSimple,
  Eye,
  Heart,
  Repeat,
  Sparkle,
  Users,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { MiniChart } from "~/shared/components/ui/mini-chart";
import { cn } from "~/shared/lib/utils";

import {
  getCurrentUserAnalytics,
} from "~/modules/analytics/lib/mock";

import { listingToSlug, MOCK_LISTINGS } from "~/modules/listings/lib/mock";

export const meta: MetaFunction = () => [
  { title: "Analitik Panel — Arsam" },
  {
    name: "description",
    content: "İlanlarınızın görüntülenme, favori, mesaj ve doping performansı.",
  },
];

function formatNumber(n: number): string {
  return new Intl.NumberFormat("tr-TR").format(n);
}

interface KpiCardProps {
  label: string;
  value: string;
  delta: number;
  icon: React.ReactNode;
  unit?: string;
}

function KpiCard({ label, value, delta, icon, unit }: KpiCardProps) {
  const isPositive = delta >= 0;
  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground/5 text-foreground">
          {icon}
        </span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground tabular-nums">
          {value}
        </span>
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
      <div
        className={cn(
          "inline-flex items-center gap-1 text-xs font-medium",
          isPositive ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {isPositive ? (
          <ArrowUp size={12} aria-hidden="true" />
        ) : (
          <ArrowDown size={12} aria-hidden="true" />
        )}
        <span>
          {isPositive ? "+" : ""}
          {delta}% bu hafta
        </span>
      </div>
    </div>
  );
}

interface SourceBarProps {
  source: string;
  pct: number;
  total: number;
}

function SourceBar({ source, pct, total }: SourceBarProps) {
  const widthPct = (pct / total) * 100;
  const approxCount = Math.round((pct / 100) * 12450);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-foreground">{source}</span>
        <span className="text-xs text-muted-foreground tabular-nums">
          %{pct} · {formatNumber(approxCount)}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-muted/60 overflow-hidden">
        <div
          className="h-full rounded-full bg-foreground/70 transition-all"
          style={{ width: `${widthPct}%` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function UyeAnalitikRoute() {
  const data = getCurrentUserAnalytics();

  const totalSourcesPct = useMemo(
    () => data.view_sources.reduce((sum, s) => sum + s.pct, 0),
    [data.view_sources],
  );

  const topListingsWithMeta = useMemo(() => {
    return data.top_listings.map((t) => {
      const full = MOCK_LISTINGS.find((l) => l.ilan_id === t.listing_id);
      return {
        ...t,
        slug: full ? listingToSlug(full) : "",
        cover: full?.fotograflar[0],
        il: full?.il ?? "",
        ilce: full?.ilce ?? "",
      };
    });
  }, [data.top_listings]);

  function handleDownloadReport() {
    console.log("mock rapor indir", data);
    alert("Detaylı rapor PDF'i mock olarak hazırlandı (henüz indirme yok).");
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <header className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Analytics · M15
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-foreground">
              Analitik Panel
            </h1>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-xl">
              İlanlarınızın performansı — görüntülenme, favori, mesaj ve doping
              etkinliği.
            </p>
          </div>
          <Button
            onClick={handleDownloadReport}
            className="min-h-[44px] inline-flex items-center gap-2"
          >
            <DownloadSimple size={16} aria-hidden="true" />
            Detaylı rapor indir
          </Button>
        </header>

        {/* KPI grid */}
        <section
          aria-labelledby="kpi-heading"
          className="mb-10 sm:mb-14"
        >
          <h2 id="kpi-heading" className="sr-only">
            Ana metrikler
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <KpiCard
              label="Toplam Görüntülenme"
              value={formatNumber(data.total_views)}
              delta={data.total_views_delta_pct}
              icon={<Eye size={16} weight="duotone" aria-hidden="true" />}
            />
            <KpiCard
              label="Toplam Favori"
              value={formatNumber(data.total_favorites)}
              delta={data.total_favorites_delta_pct}
              icon={<Heart size={16} weight="duotone" aria-hidden="true" />}
            />
            <KpiCard
              label="Mesaj Sayısı"
              value={formatNumber(data.total_messages)}
              delta={data.total_messages_delta_pct}
              icon={
                <ChatCircleDots size={16} weight="duotone" aria-hidden="true" />
              }
            />
            <KpiCard
              label="Doping Etkinliği"
              value={`%${data.doping_effectiveness_pct}`}
              delta={data.doping_effectiveness_delta_pct}
              icon={<Crown size={16} weight="duotone" aria-hidden="true" />}
            />
          </div>
        </section>

        {/* Trend MiniChart'lar */}
        <section
          aria-labelledby="trends-heading"
          className="mb-10 sm:mb-14"
        >
          <div className="mb-5 flex items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Trendler
              </p>
              <h2
                id="trends-heading"
                className="mt-1 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
              >
                Son 7 gün
              </h2>
            </div>
            <ChartLine
              size={28}
              weight="duotone"
              className="text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            <MiniChart
              caption="Görüntülenme"
              unit=""
              data={data.daily_views.map((d) => ({
                label: d.day,
                value: d.count,
              }))}
              className="max-w-none"
            />
            <MiniChart
              caption="Mesaj"
              unit=""
              data={data.daily_messages.map((d) => ({
                label: d.day,
                value: d.count,
              }))}
              className="max-w-none"
            />
          </div>
        </section>

        {/* İki kolon: Top ilanlar + Kaynak dağılımı */}
        <section
          aria-labelledby="performance-heading"
          className="mb-10 sm:mb-14 grid gap-6 lg:grid-cols-2"
        >
          <h2 id="performance-heading" className="sr-only">
            Performans detayları
          </h2>

          {/* Top ilanlar */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-end justify-between gap-3 mb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Performans
                </p>
                <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium tracking-tight text-foreground">
                  En çok görüntülenen ilanlar
                </h3>
              </div>
              <Sparkle
                size={20}
                weight="duotone"
                className="text-muted-foreground"
                aria-hidden="true"
              />
            </div>
            <ul className="divide-y divide-border">
              {topListingsWithMeta.map((t, idx) => (
                <li
                  key={t.listing_id}
                  className="flex items-center gap-3 sm:gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground tabular-nums w-6 flex-shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div
                    aria-hidden="true"
                    className="h-12 w-12 rounded-xl bg-gradient-to-br from-accent/40 to-muted/60 flex-shrink-0 overflow-hidden"
                  >
                    {t.cover ? (
                      <img
                        src={t.cover}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={t.slug ? `/ilan/${t.slug}` : "#"}
                      className="font-medium text-sm text-foreground line-clamp-1 hover:underline"
                    >
                      {t.title}
                    </Link>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {t.il} · {t.ilce}
                    </p>
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-0.5 flex-shrink-0">
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground tabular-nums">
                      <Eye size={12} aria-hidden="true" />
                      {formatNumber(t.views)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
                      <Heart size={10} aria-hidden="true" />
                      {formatNumber(t.favorites)}
                    </span>
                  </div>
                  <div className="sm:hidden flex flex-col items-end gap-0.5 flex-shrink-0">
                    <span className="text-sm font-medium text-foreground tabular-nums">
                      {formatNumber(t.views)}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      görüntülenme
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-border">
              <Link
                to="/uye/ilanlarim"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
              >
                Tüm ilanlarımı gör →
              </Link>
            </div>
          </div>

          {/* Görüntülenme kaynağı */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-end justify-between gap-3 mb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Görüntülenme kaynağı
                </p>
                <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium tracking-tight text-foreground">
                  Trafiğin geldiği yer
                </h3>
              </div>
              <ChartLine
                size={20}
                weight="duotone"
                className="text-muted-foreground"
                aria-hidden="true"
              />
            </div>
            <div className="space-y-4">
              {data.view_sources.map((s) => (
                <SourceBar
                  key={s.source}
                  source={s.source}
                  pct={s.pct}
                  total={totalSourcesPct}
                />
              ))}
            </div>
            <p className="mt-5 pt-4 border-t border-border text-xs text-muted-foreground">
              Son 7 gün verisi. Tüm kaynaklar toplam {formatNumber(data.total_views)}{" "}
              görüntülenmeyi oluşturur.
            </p>
          </div>
        </section>

        {/* Cohort */}
        <section
          aria-labelledby="cohort-heading"
          className="mb-10 sm:mb-14"
        >
          <div className="mb-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Ziyaretçi Kohortu
            </p>
            <h2
              id="cohort-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
            >
              Yeni vs tekrar gelen
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-foreground flex-shrink-0">
                <Users size={20} weight="duotone" aria-hidden="true" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Yeni ziyaretçi
                </p>
                <p className="mt-1 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground tabular-nums">
                  %{data.cohort.yeni_pct}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  İlk kez ilanlarınızı görüntüleyenler
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-foreground/10 text-foreground flex-shrink-0">
                <Repeat size={20} weight="duotone" aria-hidden="true" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Tekrar gelen
                </p>
                <p className="mt-1 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground tabular-nums">
                  %{data.cohort.tekrar_pct}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Daha önce ilanlarınızı görüntüleyenler
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Yardımcı kart */}
        <section
          aria-labelledby="help-heading"
          className="rounded-2xl border border-dashed border-border bg-muted/20 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
        >
          <div className="flex-1">
            <h2
              id="help-heading"
              className="font-serif text-lg sm:text-xl font-medium text-foreground"
            >
              Performansını yükseltmek ister misin?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Doping ve vitrin paketleriyle ilanlarını öne çıkar; günlük
              görüntülenme ortalaman %3-5 artabilir.
            </p>
          </div>
          <Link
            to="/premium"
            className="inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 min-h-[44px]"
          >
            <Crown size={16} aria-hidden="true" />
            Premium paketleri incele
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
