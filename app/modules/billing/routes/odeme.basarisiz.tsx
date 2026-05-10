/**
 * /odeme/basarisiz — Ödeme başarısız ekranı (M07).
 *
 * - Aynı kart yapısı (`bg-card border`, `max-w-md`).
 * - Icon dairesi ghost varyantında — `bg-foreground/5 text-foreground`.
 * - Hata kodu placeholder + açıklama.
 * - "Tekrar dene" CTA → `/odeme`; "Destek al" outline → `/destek`.
 */
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import {
  X,
  ArrowClockwise,
  ChatCircleDots,
  Warning,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";

export const meta: MetaFunction = () => [
  { title: "Ödeme tamamlanamadı — Arsam" },
];

const ERROR_DETAILS = {
  code: "ERR_3DS_TIMEOUT",
  description:
    "Bankan tarafından tek kullanımlık şifre süresi içinde doğrulanmadı. Kart limitin yeterliyse tekrar deneyebilirsin.",
  hints: [
    "Kart numarası, son kullanma tarihi ve CVV bilgilerini kontrol et.",
    "Bankan ile online işlem limitini doğrula.",
    "Farklı bir kart kullanmayı dene.",
  ],
};

export default function OdemeBasarisizRoute() {
  return (
    <>
      <Header />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12 sm:py-20 flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 sm:p-10 text-center">
          {/* X icon */}
          <div
            className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-foreground/5 text-foreground"
            aria-hidden="true"
          >
            <X size={32} weight="bold" />
          </div>

          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            İşlem reddedildi
          </p>
          <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
            Ödeme tamamlanamadı
          </h1>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Hesabından herhangi bir tutar düşmedi. Aşağıdaki bilgileri kontrol
            edip tekrar denemeyi deneyebilirsin.
          </p>

          {/* Hata detayı */}
          <div className="mt-6 rounded-xl border border-border bg-background/40 p-4 text-left">
            <div className="flex items-center gap-2">
              <Warning size={16} aria-hidden="true" className="text-foreground" />
              <p className="font-mono text-xs text-foreground">
                {ERROR_DETAILS.code}
              </p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {ERROR_DETAILS.description}
            </p>
            <ul className="mt-3 flex flex-col gap-1.5 text-xs text-muted-foreground list-disc list-inside">
              {ERROR_DETAILS.hints.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          {/* CTA'lar */}
          <div className="mt-6 flex flex-col gap-2.5">
            <Button asChild className="w-full min-h-[48px]">
              <Link to="/odeme">
                <ArrowClockwise size={16} aria-hidden="true" />
                Tekrar dene
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full min-h-[44px]">
              <Link to="/destek">
                <ChatCircleDots size={16} aria-hidden="true" />
                Destek al
              </Link>
            </Button>
            <Button asChild variant="ghost" className="w-full min-h-[44px]">
              <Link to="/premium">Planlara geri dön</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
