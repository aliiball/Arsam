/**
 * /premium — Premium tarife seçim sayfası (M06).
 *
 * - Public sayfa; auth gerekmez.
 * - 3 plan kartı (Vitrin, Doping, Premium Üyelik) + 1 yıllık ek kart.
 * - "Highlighted" plan `lg:scale-105` ve `bg-accent text-accent-foreground`.
 * - Karşılaştırma tablosu — desktop'ta görünür, mobilde `<details>` collapsible.
 * - 5 SSS (`<details>`).
 * - Alt CTA banner: "Hâlâ kararsız mısın?" → `/destek`.
 */
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  Storefront,
  Lightning,
  Crown,
  Check,
  X,
  CaretRight,
  ChatCircleDots,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import { MOCK_PLANS } from "~/modules/billing/lib/mock";
import type { Plan } from "~/modules/billing/lib/types";

export const meta: MetaFunction = () => [
  { title: "Premium Tarifeler — Arsam" },
  {
    name: "description",
    content:
      "Vitrin, Doping ve Premium Üyelik paketleriyle ilanlarını öne çıkar, daha hızlı sat veya kirala.",
  },
];

const TRY_FORMATTER = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

const PLAN_ICONS: Record<string, PhosphorIcon> = {
  vitrin: Storefront,
  doping: Lightning,
  "premium-uyelik": Crown,
  "premium-yillik": Crown,
};

const COMPARISON_ROWS: {
  label: string;
  values: Record<string, string | boolean>;
}[] = [
  {
    label: "İlan başına etki süresi",
    values: {
      vitrin: "7 gün",
      doping: "1 gün",
      "premium-uyelik": "Aylık paket",
      "premium-yillik": "Yıllık paket",
    },
  },
  {
    label: "Ana sayfada öne çıkma",
    values: {
      vitrin: true,
      doping: false,
      "premium-uyelik": true,
      "premium-yillik": true,
    },
  },
  {
    label: "Sıralamada üstte",
    values: {
      vitrin: false,
      doping: true,
      "premium-uyelik": false,
      "premium-yillik": false,
    },
  },
  {
    label: "Sınırsız ilan",
    values: {
      vitrin: false,
      doping: false,
      "premium-uyelik": true,
      "premium-yillik": true,
    },
  },
  {
    label: "Detaylı analitik panel",
    values: {
      vitrin: false,
      doping: false,
      "premium-uyelik": true,
      "premium-yillik": true,
    },
  },
  {
    label: "Öncelikli destek",
    values: {
      vitrin: false,
      doping: false,
      "premium-uyelik": true,
      "premium-yillik": true,
    },
  },
  {
    label: "Aylık ücretsiz Doping hakkı",
    values: {
      vitrin: "—",
      doping: "—",
      "premium-uyelik": "4 hak",
      "premium-yillik": "8 hak",
    },
  },
];

const FAQ: { soru: string; cevap: string }[] = [
  {
    soru: "Premium ücretini istediğim zaman iptal edebilir miyim?",
    cevap:
      "Evet. Aylık üyelik bir sonraki dönem başlamadan iptal edilebilir; yıllık üyelikte 14 gün cayma hakkı tanınır. Kalan dönem ücreti iade edilir.",
  },
  {
    soru: "Vitrin ile Doping arasındaki fark nedir?",
    cevap:
      "Vitrin ilanını ana sayfanın 'Öne Çıkanlar' bölümünde sergiler ve haftalık çalışır. Doping ise arama sonuçlarında ilanını 24 saat boyunca üst sıraya taşır. İkisini birlikte kullanmak mümkündür.",
  },
  {
    soru: "Premium üye olunca ilan hakkı sınırı tamamen kalkıyor mu?",
    cevap:
      "Evet. Premium Üyelik (aylık veya yıllık) ile aynı anda yayında tutabileceğin ilan sayısı sınırı kaldırılır. Standart üyelikte aktif ilan sınırı 3'tür.",
  },
  {
    soru: "Ödeme bilgilerim güvende mi?",
    cevap:
      "Tüm ödemeler PCI-DSS uyumlu sertifikalı ödeme altyapısı üzerinden 3D Secure ile alınır. Arsam kart bilgilerini saklamaz.",
  },
  {
    soru: "Faturamı nasıl alırım?",
    cevap:
      "Ödeme tamamlandıktan sonra e-arşiv faturan Hesabım > Ödemelerim sayfasından PDF olarak indirilebilir. Aynı zamanda kayıtlı e-postana otomatik gönderilir.",
  },
];

function formatPrice(plan: Plan): string {
  return `${TRY_FORMATTER.format(plan.price)}/${plan.period}`;
}

export default function PremiumRoute() {
  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
        {/* Hero */}
        <header className="text-center max-w-3xl mx-auto">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Billing · M06 — Premium
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl md:text-[52px] font-light tracking-tight text-foreground">
            Mülkünü öne çıkar — daha hızlı sat veya kirala
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Doğru insanlara ulaşmak için ilanını vitrine taşı, sıralamada üstte
            tut. Şeffaf fiyat, esnek paket, anında etki.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>3D Secure ile güvenli ödeme · KDV dahil</span>
          </div>
        </header>

        {/* Plan kartları */}
        <section
          aria-label="Premium tarifeler"
          className="mt-10 sm:mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {MOCK_PLANS.slice(0, 3).map((plan) => {
            const Icon = PLAN_ICONS[plan.id] ?? Crown;
            const isHighlighted = plan.highlighted === true;
            return (
              <article
                key={plan.id}
                className={cn(
                  "rounded-2xl border p-6 sm:p-7 flex flex-col transition",
                  isHighlighted
                    ? "bg-accent text-accent-foreground border-transparent shadow-lg lg:scale-105 lg:my-0 my-2"
                    : "bg-card text-card-foreground border-border",
                )}
              >
                {plan.badge && (
                  <span
                    className={cn(
                      "self-start font-mono text-[10px] uppercase tracking-[0.16em] rounded-full px-2.5 py-1",
                      isHighlighted
                        ? "bg-accent-foreground/10 text-accent-foreground"
                        : "bg-foreground/5 text-foreground",
                    )}
                  >
                    {plan.badge}
                  </span>
                )}

                <div
                  className={cn(
                    "mt-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl",
                    isHighlighted
                      ? "bg-accent-foreground/10"
                      : "bg-muted",
                  )}
                  aria-hidden="true"
                >
                  <Icon size={24} weight="duotone" />
                </div>

                <h2
                  className={cn(
                    "mt-4 font-serif text-2xl sm:text-3xl font-light tracking-tight",
                  )}
                >
                  {plan.name}
                </h2>
                <p
                  className={cn(
                    "mt-1.5 text-sm leading-relaxed",
                    isHighlighted
                      ? "text-accent-foreground/80"
                      : "text-muted-foreground",
                  )}
                >
                  {plan.description}
                </p>

                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-serif text-3xl sm:text-4xl font-light tracking-tight">
                    {TRY_FORMATTER.format(plan.price)}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      isHighlighted
                        ? "text-accent-foreground/70"
                        : "text-muted-foreground",
                    )}
                  >
                    /{plan.period}
                  </span>
                </p>

                <ul
                  className={cn(
                    "mt-6 flex flex-col gap-2.5 text-sm flex-1",
                    isHighlighted ? "" : "text-foreground",
                  )}
                >
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        size={18}
                        weight="bold"
                        className={cn(
                          "mt-0.5 shrink-0",
                          isHighlighted
                            ? "text-accent-foreground"
                            : "text-foreground",
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "leading-relaxed",
                          isHighlighted ? "" : "text-foreground",
                        )}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant={isHighlighted ? "outline" : "default"}
                  className={cn(
                    "mt-7 w-full min-h-[44px]",
                    isHighlighted
                      ? "bg-accent-foreground text-accent border-transparent hover:opacity-90"
                      : "",
                  )}
                >
                  <Link to={`/odeme?plan=${plan.id}`}>
                    {plan.name} planını seç
                  </Link>
                </Button>
              </article>
            );
          })}
        </section>

        {/* Yıllık paket — alt vurgu kart */}
        <section
          aria-label="Premium Yıllık"
          className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between"
        >
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline">{MOCK_PLANS[3].badge}</Badge>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Yıllık
              </span>
            </div>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
              {MOCK_PLANS[3].name} — 2 ay hediye
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed max-w-2xl">
              {MOCK_PLANS[3].description}
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <p className="flex items-baseline gap-1.5">
              <span className="font-serif text-3xl font-light tracking-tight text-foreground">
                {formatPrice(MOCK_PLANS[3])}
              </span>
            </p>
            <Button asChild className="min-h-[44px] w-full sm:w-auto">
              <Link to={`/odeme?plan=${MOCK_PLANS[3].id}`}>
                Yıllık paketi seç <CaretRight size={16} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Karşılaştırma — desktop tablo + mobile collapsible */}
        <section aria-label="Plan karşılaştırma" className="mt-14">
          <header>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Karşılaştırma
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
              Hangi plan sana uygun?
            </h2>
          </header>

          {/* Mobile: collapsible */}
          <details className="mt-5 lg:hidden rounded-2xl border border-border bg-card overflow-hidden group">
            <summary className="cursor-pointer list-none p-4 sm:p-5 flex items-center justify-between min-h-[44px] text-sm font-medium text-foreground">
              <span>Tüm özellikleri karşılaştır</span>
              <CaretRight
                size={18}
                aria-hidden="true"
                className="transition group-open:rotate-90"
              />
            </summary>
            <div className="border-t border-border divide-y divide-border">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.label} className="p-4 text-sm">
                  <p className="font-medium text-foreground mb-2">
                    {row.label}
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {MOCK_PLANS.map((p) => {
                      const v = row.values[p.id];
                      return (
                        <div
                          key={p.id}
                          className="flex items-center justify-between rounded-xl bg-muted/40 px-3 py-2"
                        >
                          <span className="text-muted-foreground">
                            {p.name}
                          </span>
                          <span className="text-foreground font-medium">
                            {typeof v === "boolean" ? (
                              v ? (
                                <Check size={16} aria-hidden="true" />
                              ) : (
                                <X
                                  size={16}
                                  aria-hidden="true"
                                  className="text-muted-foreground"
                                />
                              )
                            ) : (
                              v
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </details>

          {/* Desktop: tablo */}
          <div className="mt-5 hidden lg:block rounded-2xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40">
                <tr>
                  <th className="text-left font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground p-4">
                    Özellik
                  </th>
                  {MOCK_PLANS.map((p) => (
                    <th
                      key={p.id}
                      className="text-center text-foreground font-medium p-4"
                    >
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <td className="p-4 text-foreground">{row.label}</td>
                    {MOCK_PLANS.map((p) => {
                      const v = row.values[p.id];
                      return (
                        <td
                          key={p.id}
                          className="p-4 text-center text-foreground"
                        >
                          {typeof v === "boolean" ? (
                            v ? (
                              <Check
                                size={18}
                                weight="bold"
                                className="inline"
                                aria-hidden="true"
                              />
                            ) : (
                              <X
                                size={18}
                                className="inline text-muted-foreground"
                                aria-hidden="true"
                              />
                            )
                          ) : (
                            v
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SSS */}
        <section aria-label="Sıkça sorulan sorular" className="mt-14 max-w-3xl">
          <header>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              SSS
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
              Sıkça sorulan sorular
            </h2>
          </header>
          <div className="mt-5 flex flex-col gap-3">
            {FAQ.map((qa) => (
              <details
                key={qa.soru}
                className="rounded-2xl border border-border bg-card overflow-hidden group"
              >
                <summary className="cursor-pointer list-none p-4 sm:p-5 flex items-center justify-between gap-4 min-h-[44px]">
                  <span className="text-sm sm:text-base font-medium text-foreground">
                    {qa.soru}
                  </span>
                  <CaretRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-muted-foreground transition group-open:rotate-90"
                  />
                </summary>
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                  {qa.cevap}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* CTA banner */}
        <section
          aria-label="Destek CTA"
          className="mt-14 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8 text-center"
        >
          <ChatCircleDots
            size={32}
            weight="duotone"
            className="mx-auto text-foreground"
            aria-hidden="true"
          />
          <h3 className="mt-3 font-serif text-2xl font-light tracking-tight text-foreground">
            Hâlâ kararsız mısın?
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Destek ekibimiz hangi planın senin için en uygun olduğunu birlikte
            değerlendirebilir.
          </p>
          <Button asChild variant="outline" className="mt-5 min-h-[44px]">
            <Link to="/destek">Destek ekibiyle konuş</Link>
          </Button>
        </section>
      </main>

      <Footer />
    </>
  );
}
