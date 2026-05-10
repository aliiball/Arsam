/**
 * /uye/bildirim-tercihleri — Bildirim tercih matrisi (M19).
 *
 * Kanallar: Email / SMS / Push (mobil app) / Tarayıcı bildirimi
 * Türler: Yeni mesaj / İlan görüntülendi / Fiyat değişimi / Ödemeler /
 *         Premium kampanya / Sistem güncellemeleri
 * Kaydet CTA mock — `console.log` + `alert`.
 */
import { useState, type FormEvent } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  Bell,
  BellSlash,
  ChatCircle,
  CheckCircle,
  CurrencyCircleDollar,
  DeviceMobile,
  Envelope,
  Gear,
  House,
  Megaphone,
  TrendDown,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Bildirim Tercihleri — Arsam" },
  {
    name: "description",
    content:
      "Email, SMS, push ve tarayıcı bildirimlerini tür bazında özelleştir.",
  },
];

type ChannelKey = "email" | "sms" | "push" | "browser";

const CHANNELS: { key: ChannelKey; label: string; short: string }[] = [
  { key: "email", label: "E-posta", short: "E" },
  { key: "sms", label: "SMS", short: "S" },
  { key: "push", label: "Mobil push", short: "P" },
  { key: "browser", label: "Tarayıcı", short: "T" },
];

type TopicKey =
  | "new_message"
  | "listing_view"
  | "price_change"
  | "payments"
  | "premium_campaign"
  | "system";

type TopicMeta = {
  key: TopicKey;
  label: string;
  description: string;
  icon: JSX.Element;
};

const TOPICS: TopicMeta[] = [
  {
    key: "new_message",
    label: "Yeni mesaj",
    description: "Birinden mesaj geldiğinde haberdar ol.",
    icon: <ChatCircle size={18} weight="duotone" aria-hidden="true" />,
  },
  {
    key: "listing_view",
    label: "İlan görüntülenmesi",
    description: "İlanın yeni görüntüleme aldığında özet bildirim.",
    icon: <House size={18} weight="duotone" aria-hidden="true" />,
  },
  {
    key: "price_change",
    label: "Fiyat değişimi",
    description: "Kayıtlı arama veya favori ilanlarda fiyat hareketi.",
    icon: <TrendDown size={18} weight="duotone" aria-hidden="true" />,
  },
  {
    key: "payments",
    label: "Ödemeler",
    description: "Ödeme işlendi, fatura hazır, abonelik yenilendi.",
    icon: (
      <CurrencyCircleDollar size={18} weight="duotone" aria-hidden="true" />
    ),
  },
  {
    key: "premium_campaign",
    label: "Premium kampanya",
    description: "Doping ve premium üyelik fırsatları.",
    icon: <Megaphone size={18} weight="duotone" aria-hidden="true" />,
  },
  {
    key: "system",
    label: "Sistem güncellemeleri",
    description: "Politika, güvenlik ve önemli platform değişiklikleri.",
    icon: <Gear size={18} weight="duotone" aria-hidden="true" />,
  },
];

type Matrix = Record<TopicKey, Record<ChannelKey, boolean>>;

const DEFAULT_MATRIX: Matrix = {
  new_message: { email: true, sms: false, push: true, browser: true },
  listing_view: { email: false, sms: false, push: true, browser: false },
  price_change: { email: true, sms: false, push: true, browser: true },
  payments: { email: true, sms: true, push: true, browser: false },
  premium_campaign: { email: true, sms: false, push: false, browser: false },
  system: { email: true, sms: false, push: false, browser: true },
};

export default function BildirimTercihleriRoute() {
  const [matrix, setMatrix] = useState<Matrix>(DEFAULT_MATRIX);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  function toggle(topic: TopicKey, channel: ChannelKey) {
    setSaved(false);
    setMatrix((prev) => ({
      ...prev,
      [topic]: { ...prev[topic], [channel]: !prev[topic][channel] },
    }));
  }

  function disableAll() {
    setSaved(false);
    setMatrix(
      Object.fromEntries(
        TOPICS.map((t) => [
          t.key,
          { email: false, sms: false, push: false, browser: false },
        ]),
      ) as Matrix,
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    console.log("bildirim tercihleri (mock)", matrix);
    setTimeout(() => {
      setPending(false);
      setSaved(true);
      alert("Tercihlerin kaydedildi (mock).");
    }, 400);
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-lg mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Messaging · M19
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Bildirim Tercihleri
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Hangi bildirimi nereden almak istediğini belirle. Tercihleri istediğin
            zaman güncelleyebilirsin.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Matris */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            {/* Mobil: tür kartları + kanal toggle'ları stacked */}
            <ul className="md:hidden divide-y divide-border">
              {TOPICS.map((t) => (
                <li key={t.key} className="px-4 py-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                      {t.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground">{t.label}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {t.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {CHANNELS.map((c) => {
                      const on = matrix[t.key][c.key];
                      return (
                        <button
                          key={c.key}
                          type="button"
                          onClick={() => toggle(t.key, c.key)}
                          aria-pressed={on}
                          className={cn(
                            "min-h-[44px] rounded-xl border px-3 py-2 text-sm text-left transition flex items-center justify-between",
                            on
                              ? "bg-accent text-accent-foreground border-transparent"
                              : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-muted/60",
                          )}
                        >
                          <span className="flex items-center gap-2">
                            {channelIcon(c.key)}
                            {c.label}
                          </span>
                          <span
                            className={cn(
                              "inline-flex h-5 w-5 items-center justify-center rounded-full border",
                              on
                                ? "bg-accent-foreground/20 border-transparent"
                                : "border-border",
                            )}
                          >
                            {on ? (
                              <CheckCircle
                                size={14}
                                weight="fill"
                                aria-hidden="true"
                              />
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ul>

            {/* Desktop: tablo */}
            <div className="hidden md:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="px-5 py-3 text-left">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        Bildirim türü
                      </span>
                    </th>
                    {CHANNELS.map((c) => (
                      <th
                        key={c.key}
                        className="px-3 py-3 text-center"
                        scope="col"
                      >
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                          {channelIcon(c.key)}
                          {c.label}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {TOPICS.map((t) => (
                    <tr key={t.key} className="hover:bg-muted/30 transition">
                      <td className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                            {t.icon}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {t.label}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {t.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      {CHANNELS.map((c) => {
                        const on = matrix[t.key][c.key];
                        return (
                          <td
                            key={c.key}
                            className="px-3 py-4 text-center align-middle"
                          >
                            <ToggleSwitch
                              on={on}
                              onChange={() => toggle(t.key, c.key)}
                              ariaLabel={`${t.label} - ${c.label}`}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick actions */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <button
              type="button"
              onClick={disableAll}
              className="inline-flex items-center gap-2 self-start text-sm text-muted-foreground hover:text-foreground transition min-h-[44px] px-1"
            >
              <BellSlash size={16} weight="duotone" />
              Tüm bildirimleri kapat
            </button>

            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:items-center">
              {saved ? (
                <span className="inline-flex items-center gap-1.5 text-sm text-foreground">
                  <CheckCircle size={16} weight="fill" />
                  Kaydedildi
                </span>
              ) : null}
              <Link
                to="/uye/bildirimler"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm text-foreground hover:bg-muted/60 transition min-h-[44px]"
              >
                <Bell size={16} weight="duotone" />
                Bildirim merkezine git
              </Link>
              <Button
                type="submit"
                disabled={pending}
                className="min-h-[44px] gap-2"
              >
                {pending ? "Kaydediliyor..." : "Kaydet"}
              </Button>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}

function channelIcon(c: ChannelKey) {
  switch (c) {
    case "email":
      return <Envelope size={14} weight="duotone" aria-hidden="true" />;
    case "sms":
      return <DeviceMobile size={14} weight="duotone" aria-hidden="true" />;
    case "push":
      return <Bell size={14} weight="duotone" aria-hidden="true" />;
    case "browser":
      return <Bell size={14} weight="duotone" aria-hidden="true" />;
  }
}

function ToggleSwitch({
  on,
  onChange,
  ariaLabel,
}: {
  on: boolean;
  onChange: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={ariaLabel}
      onClick={onChange}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        on ? "bg-accent" : "bg-muted",
      )}
    >
      <span
        className={cn(
          "inline-block h-5 w-5 rounded-full bg-card shadow transition",
          on ? "translate-x-5" : "translate-x-0.5",
        )}
      />
    </button>
  );
}
