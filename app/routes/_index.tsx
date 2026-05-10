/**
 * _index — Arsam ana sayfası.
 * Sahibinden tarzı emlak portalı için ilk-ekran. Hero + arama kutusu,
 * popüler şehirler, vitrin ilanları, kategoriler, son eklenenler ve
 * üyelik CTA bandı. Mobile-first; sadece token-uyumlu renkler kullanır.
 */
import { useMemo, useState } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  ArrowRight,
  Building,
  Buildings,
  CalendarBlank,
  House,
  Island,
  Lightning,
  MagnifyingGlass,
  MapPin,
  TreeStructure,
} from "@phosphor-icons/react/dist/ssr";

import Header from "~/shared/components/Header";
import Footer from "~/shared/components/Footer";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import ListingCard from "~/modules/listings/components/ListingCard";
import { MOCK_LISTINGS, sortListings } from "~/modules/listings/lib/mock";
import type { ListingKategori } from "~/modules/listings/lib/types";

export const meta: MetaFunction = () => [
  { title: "Arsam — Türkiye'nin Emlak Rehberi" },
  {
    name: "description",
    content:
      "Sahibinden tarzı emlak ilanları, harita araması, premium filtreler. Mobile-first, hızlı, tasarım odaklı.",
  },
];

// ---------------------------------------------------------------------------
// Statik veri
// ---------------------------------------------------------------------------

type SearchTab = "Satılık" | "Kiralık" | "Proje";

const TABS: SearchTab[] = ["Satılık", "Kiralık", "Proje"];

const CITIES: Array<{
  name: string;
  count: number;
  /** Token-uyumlu yumuşak gradient — soğuk renk yok */
  gradient: string;
}> = [
  { name: "İstanbul", count: 10, gradient: "from-foreground/55 to-foreground/25" },
  { name: "Ankara", count: 6, gradient: "from-foreground/45 to-foreground/20" },
  { name: "İzmir", count: 6, gradient: "from-foreground/50 to-foreground/20" },
  { name: "Bursa", count: 7, gradient: "from-foreground/40 to-foreground/15" },
  { name: "Antalya", count: 7, gradient: "from-foreground/55 to-foreground/20" },
];

const ROOMS = ["1+0", "1+1", "2+1", "3+1", "4+1", "5+1"] as const;

const CATEGORIES: Array<{
  value: ListingKategori;
  label: string;
  Icon: typeof House;
}> = [
  { value: "Konut", label: "Konut", Icon: House },
  { value: "İşyeri", label: "İşyeri", Icon: Buildings },
  { value: "Arsa", label: "Arsa", Icon: TreeStructure },
  { value: "Devre Mülk", label: "Devre Mülk", Icon: CalendarBlank },
  { value: "Bina", label: "Bina", Icon: Building },
  { value: "Turistik Tesis", label: "Turistik", Icon: Island },
];

// ---------------------------------------------------------------------------
// Sayfa
// ---------------------------------------------------------------------------

export default function IndexRoute() {
  const [tab, setTab] = useState<SearchTab>("Satılık");

  // Vitrin ilanları — yayında olanlar arasından öne çıkanlar
  const featured = useMemo(
    () =>
      MOCK_LISTINGS.filter((l) => l.vitrin && l.durum === "Yayında").slice(0, 8),
    [],
  );

  // Son eklenenler — yayında olanlar, tarihe göre yeniden eskiye
  const recent = useMemo(
    () =>
      sortListings(
        MOCK_LISTINGS.filter((l) => l.durum === "Yayında"),
        "tarih_yeni",
      ).slice(0, 4),
    [],
  );

  return (
    <>
      <Header />

      <main>
        {/* ------------------------------------------------------------------ */}
        {/* HERO */}
        {/* ------------------------------------------------------------------ */}
        <section className="relative overflow-hidden py-12 sm:py-20 lg:py-28">
          {/* Soft warm gradient + radial accent — token-uyumlu */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-muted/40 via-background to-background"
          />
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 -translate-x-1/2 h-[480px] w-[680px] rounded-full bg-accent/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-foreground/5 blur-3xl"
          />

          <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Türkiye'nin emlak rehberi
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-foreground">
              Hayal ettiğin{" "}
              <span className="font-medium text-accent-foreground bg-accent px-2 -mx-1 rounded-lg">
                ev
              </span>{" "}
              seni bekliyor.
            </h1>
            <p className="mt-4 sm:mt-6 max-w-2xl mx-auto text-muted-foreground text-sm sm:text-base">
              Türkiye genelinde 36+ ilan, harita araması, premium filtreler.
              Mobile-first, hızlı, tasarım odaklı.
            </p>

            {/* SEARCH BOX */}
            <form
              action="/ilan"
              method="get"
              className="mt-8 sm:mt-12 max-w-3xl mx-auto rounded-2xl bg-card border border-border shadow-xl p-3 sm:p-4 text-left"
            >
              {/* Transaction type tabs */}
              <div
                role="tablist"
                aria-label="İşlem tipi"
                className="flex flex-wrap gap-1 mb-2 sm:mb-3"
              >
                {TABS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium transition min-h-[44px]",
                      tab === t
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted/40 text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    )}
                  >
                    {t === "Proje" ? "Yeni Proje" : t}
                  </button>
                ))}
              </div>

              {/* Form alanları */}
              <div className="grid gap-2 sm:grid-cols-[1.4fr_1fr_auto]">
                {/* Hidden — transaction_type sadece Satılık/Kiralık'ta gönderilir */}
                <input
                  type="hidden"
                  name="transaction_type"
                  value={tab === "Proje" ? "" : tab}
                />

                {/* Lokasyon (il) */}
                <label className="relative">
                  <span className="sr-only">Şehir</span>
                  <MapPin
                    size={16}
                    aria-hidden="true"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                  />
                  <select
                    name="il"
                    defaultValue=""
                    className="w-full appearance-none rounded-xl bg-card border border-border pl-9 pr-3 py-2 text-sm text-foreground min-h-[44px] focus:outline-none focus:border-foreground/40 transition"
                  >
                    <option value="">Tüm Türkiye</option>
                    <option>İstanbul</option>
                    <option>Ankara</option>
                    <option>İzmir</option>
                    <option>Bursa</option>
                    <option>Antalya</option>
                  </select>
                </label>

                {/* Oda sayısı */}
                <label className="relative">
                  <span className="sr-only">Oda sayısı</span>
                  <House
                    size={16}
                    aria-hidden="true"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                  />
                  <select
                    name="oda"
                    defaultValue=""
                    className="w-full appearance-none rounded-xl bg-card border border-border pl-9 pr-3 py-2 text-sm text-foreground min-h-[44px] focus:outline-none focus:border-foreground/40 transition"
                  >
                    <option value="">Oda sayısı</option>
                    {ROOMS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Search */}
                <Button
                  type="submit"
                  size="lg"
                  className="min-h-[44px] gap-2 w-full sm:w-auto"
                >
                  <MagnifyingGlass size={18} weight="bold" aria-hidden="true" />
                  İlanları Gör
                </Button>
              </div>
            </form>

            {/* Quick stats / trust */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" />
                36+ ilan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Buildings size={14} aria-hidden="true" />5 şehir
              </span>
              <span className="inline-flex items-center gap-1.5">
                <House size={14} aria-hidden="true" />6 kategori
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lightning size={14} aria-hidden="true" />
                Anlık güncel
              </span>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* POPÜLER ŞEHİRLER */}
        {/* ------------------------------------------------------------------ */}
        <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <header className="mb-6 sm:mb-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Popüler şehirler
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
              Şehre göre keşfet
            </h2>
          </header>

          <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {CITIES.map((city) => (
              <Link
                key={city.name}
                to={`/ilan?il=${encodeURIComponent(city.name)}`}
                aria-label={`${city.name} ilanlarını gör`}
                className="group relative aspect-[4/3] rounded-2xl bg-card border border-border overflow-hidden hover:border-foreground/30 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {/* Token-uyumlu yumuşak gradient backdrop */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br transition-transform duration-300 group-hover:scale-105",
                    city.gradient,
                  )}
                />
                {/* Okunabilirlik için alttan koyu overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-foreground/10 to-transparent"
                />
                {/* Şehir ikonu — dekoratif */}
                <Buildings
                  size={48}
                  weight="duotone"
                  aria-hidden="true"
                  className="absolute right-3 top-3 text-background/40"
                />
                {/* İçerik */}
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-serif text-lg font-medium text-background">
                    {city.name}
                  </p>
                  <p className="text-xs text-background/80">
                    {city.count} ilan
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* ÖNE ÇIKAN İLANLAR (Vitrin) */}
        {/* ------------------------------------------------------------------ */}
        <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <header className="mb-6 sm:mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Vitrin
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
                Öne çıkan ilanlar
              </h2>
            </div>
            <Link
              to="/ilan"
              className="inline-flex items-center gap-1 text-sm text-foreground hover:text-accent-foreground transition flex-shrink-0"
            >
              Tümü
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </header>

          {featured.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {featured.map((listing) => (
                <ListingCard key={listing.ilan_id} listing={listing} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Şu anda öne çıkan ilan bulunmuyor.
            </p>
          )}
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* KATEGORİLER */}
        {/* ------------------------------------------------------------------ */}
        <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <header className="mb-6 sm:mb-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Kategori
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
              Mülk türüne göre
            </h2>
          </header>

          <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.value}
                to={`/ilan?kategori=${encodeURIComponent(cat.value)}`}
                aria-label={`${cat.label} ilanlarını gör`}
                className="group rounded-2xl bg-card border border-border p-5 hover:border-foreground/30 hover:bg-muted/30 transition flex flex-col items-center text-center min-h-[120px] justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <cat.Icon
                  size={28}
                  weight="duotone"
                  aria-hidden="true"
                  className="text-muted-foreground group-hover:text-foreground transition"
                />
                <p className="mt-2 text-sm font-medium text-foreground">
                  {cat.label}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* SON EKLENEN İLANLAR */}
        {/* ------------------------------------------------------------------ */}
        <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <header className="mb-6 sm:mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Yeni
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
                Son eklenen ilanlar
              </h2>
            </div>
            <Link
              to="/ilan"
              className="inline-flex items-center gap-1 text-sm text-foreground hover:text-accent-foreground transition flex-shrink-0"
            >
              Tümü
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </header>

          {recent.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {recent.map((listing) => (
                <ListingCard key={listing.ilan_id} listing={listing} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Henüz ilan eklenmemiş.
            </p>
          )}
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* CTA BANNER — Üyelik teşviki */}
        {/* ------------------------------------------------------------------ */}
        <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-8 sm:p-12 text-center">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-foreground/5 blur-3xl"
            />
            <div className="relative">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                İlan ver
              </p>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-foreground">
                Mülkünü{" "}
                <span className="font-medium text-accent-foreground bg-accent px-2 rounded-lg">
                  Arsam
                </span>
                'da yayınla.
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-muted-foreground text-sm sm:text-base">
                Ücretsiz hesap aç, ilan ekle, milyonlarca alıcıya ulaş. Premium
                ve doping ile öne çık.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link to="/kaydol">
                  <Button size="lg" className="min-h-[44px]">
                    Hemen kayıt ol
                  </Button>
                </Link>
                <Link to="/premium">
                  <Button
                    variant="outline"
                    size="lg"
                    className="min-h-[44px]"
                  >
                    Premium paketler
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
