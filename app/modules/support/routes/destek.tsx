/**
 * /destek — Destek Merkezi (M10), public.
 *
 * - Hero: arama bar (mock)
 * - 6 kategori kartı (2x3 mobil → 3x2 sm → 6x1 lg)
 * - Popüler sorular (4-5 link)
 * - "Hâlâ yardıma mı ihtiyacın var?" CTA → /uye/destek/biletler
 * - Telefon/email iletişim
 */
import { useState, type FormEvent } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  ArrowRight,
  ChatCircle,
  CurrencyCircleDollar,
  Envelope,
  Headset,
  House,
  IdentificationCard,
  Lifebuoy,
  MagnifyingGlass,
  Phone,
  Question,
  ShieldCheck,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Destek Merkezi — Arsam" },
  {
    name: "description",
    content:
      "Arsam destek merkezi: ilan vermek, ödeme, KYC, hesap güvenliği ve daha fazlası için yardım al.",
  },
];

const KATEGORILER: {
  slug: string;
  baslik: string;
  aciklama: string;
  icon: JSX.Element;
}[] = [
  {
    slug: "ilan-vermek",
    baslik: "İlan vermek",
    aciklama: "Yeni ilan açma, görsel yükleme ve onay süreçleri.",
    icon: <House size={20} weight="duotone" aria-hidden="true" />,
  },
  {
    slug: "hesap-guvenlik",
    baslik: "Hesap & Güvenlik",
    aciklama: "Şifre sıfırlama, oturum, iki adımlı doğrulama.",
    icon: <ShieldCheck size={20} weight="duotone" aria-hidden="true" />,
  },
  {
    slug: "odeme-faturalama",
    baslik: "Ödeme & Faturalama",
    aciklama: "Premium üyelik, doping, fatura ve iadeler.",
    icon: (
      <CurrencyCircleDollar size={20} weight="duotone" aria-hidden="true" />
    ),
  },
  {
    slug: "kyc",
    baslik: "KYC Doğrulama",
    aciklama: "Kimlik doğrulama, kurumsal belge, danışman lisans.",
    icon: <IdentificationCard size={20} weight="duotone" aria-hidden="true" />,
  },
  {
    slug: "mesajlasma",
    baslik: "Mesaj & İletişim",
    aciklama: "Mesajlaşma, bildirim ayarları, engelleme.",
    icon: <ChatCircle size={20} weight="duotone" aria-hidden="true" />,
  },
  {
    slug: "genel",
    baslik: "Genel Sorular",
    aciklama: "Üyelik, profil, sıkça sorulanlar.",
    icon: <Question size={20} weight="duotone" aria-hidden="true" />,
  },
];

const POPULER: { soru: string; href: string }[] = [
  { soru: "Şifremi nasıl sıfırlarım?", href: "/sss?soru=sifre-sifirla" },
  {
    soru: "İlanım neden yayına alınmadı?",
    href: "/sss?soru=ilan-yayinlanma",
  },
  { soru: "Premium üyelik nasıl iptal edilir?", href: "/sss?soru=premium-iptal" },
  { soru: "KYC belgelerim ne zaman onaylanır?", href: "/sss?soru=kyc-sure" },
  {
    soru: "Doping satın aldım, ne kadar görünür kalır?",
    href: "/sss?soru=doping-sure",
  },
];

export default function DestekRoute() {
  const [query, setQuery] = useState("");

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!query.trim()) return;
    console.log("destek arama (mock)", query);
    alert(`"${query}" için yardım sonuçları (mock).`);
  }

  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Hero */}
        <section className="rounded-2xl border border-border bg-card px-5 py-10 sm:px-10 sm:py-16 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Support · M10
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-light tracking-tight text-foreground">
            Sana nasıl yardımcı olabiliriz?
          </h1>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Sıkça sorulanlardan ödeme yardımına, hesap güvenliğinden ilan
            sürecine kadar her konuda yanındayız.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-6 sm:mt-8 mx-auto max-w-xl"
            role="search"
            aria-label="Destek araması"
          >
            <div className="relative">
              <MagnifyingGlass
                size={18}
                weight="duotone"
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Aramak istediğin konu..."
                className={cn(
                  "w-full min-h-[48px] rounded-xl border border-border bg-background",
                  "pl-10 pr-28 sm:pr-32 py-2.5 text-sm sm:text-base text-foreground placeholder:text-muted-foreground",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                )}
              />
              <Button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[40px] gap-1.5"
              >
                Ara
                <ArrowRight size={14} weight="bold" />
              </Button>
            </div>
          </form>
        </section>

        {/* Kategori kartları */}
        <section className="mt-10 sm:mt-14">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-foreground">
              Konu seç
            </h2>
            <Link
              to="/sss"
              className="text-sm text-foreground underline-offset-4 hover:underline"
            >
              Tüm konular
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {KATEGORILER.map((k) => (
              <Link
                key={k.slug}
                to={`/sss?kategori=${k.slug}`}
                className={cn(
                  "group rounded-2xl border border-border bg-card p-4 sm:p-5",
                  "hover:bg-muted/40 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  "min-h-[140px] flex flex-col",
                )}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted text-foreground group-hover:bg-accent group-hover:text-accent-foreground transition">
                  {k.icon}
                </span>
                <h3 className="mt-3 font-medium text-foreground text-sm sm:text-base">
                  {k.baslik}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground line-clamp-2">
                  {k.aciklama}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Popüler sorular */}
        <section className="mt-10 sm:mt-14">
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-foreground">
            Popüler sorular
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {POPULER.map((p) => (
              <li key={p.href}>
                <Link
                  to={p.href}
                  className="group flex items-start gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 hover:bg-muted/40 transition min-h-[60px]"
                >
                  <Question
                    size={18}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-muted-foreground"
                  />
                  <span className="flex-1 text-sm text-foreground">
                    {p.soru}
                  </span>
                  <ArrowRight
                    size={14}
                    weight="bold"
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-muted-foreground group-hover:text-foreground transition"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA + iletişim */}
        <section className="mt-10 sm:mt-14 grid gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Lifebuoy size={22} weight="duotone" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h2 className="font-serif text-2xl font-light text-foreground">
                  Hâlâ yardıma mı ihtiyacın var?
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Konunla ilgili çözüm bulamadıysan ekibimize ticket aç; 24
                  saat içinde dönüş yapalım.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  to="/uye/destek/biletler"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
                >
                  Ticket aç
                  <ArrowRight size={14} weight="bold" />
                </Link>
                <Link
                  to="/itiraz"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground hover:bg-muted/60 transition min-h-[44px]"
                >
                  İtiraz / şikayet
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              İletişim
            </p>
            <h2 className="mt-2 font-serif text-xl font-light text-foreground">
              Bize ulaş
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground">
                  <Phone size={16} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-foreground font-medium">
                    +90 (212) 555 00 24
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Hafta içi 09:00–18:00
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground">
                  <Envelope size={16} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-foreground font-medium">
                    destek@arsam.com
                  </p>
                  <p className="text-xs text-muted-foreground">
                    24 saat içinde yanıt
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground">
                  <Headset size={16} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-foreground font-medium">
                    Canlı destek
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Yakında — şimdilik ticket ile
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground">
                  <UserCircle size={16} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-foreground font-medium">
                    Kurumsal hesap
                  </p>
                  <p className="text-xs text-muted-foreground">
                    kurumsal@arsam.com
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
