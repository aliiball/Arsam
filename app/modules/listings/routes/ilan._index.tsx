/**
 * /ilan — İlan listesi sayfası (M01 + M13).
 *
 * - Mobile-first: küçük ekranlarda mobil filtre butonu + bottom sheet drawer,
 *   `lg+` ekranlarda sol sticky inline filtre paneli.
 * - Toolbar `top-14` sticky (Header altı): mobil filtre butonu, sıralama
 *   dropdown'u, sm+ ekranda grid/list view toggle.
 * - State in-memory (filter, sortBy, view, filterOpen). URL sync yok —
 *   pragmatik, tek client-side render.
 * - filterListings + sortListings `~/modules/listings/lib/mock`'tan; useMemo
 *   ile yeniden hesaplanır.
 */
import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import {
  Funnel,
  GridFour,
  List as ListIcon,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import FilterPanel from "~/modules/listings/components/FilterPanel";
import ListingCard from "~/modules/listings/components/ListingCard";
import {
  filterListings,
  sortListings,
} from "~/modules/listings/lib/mock";
import type {
  ListingFilter,
  ListingSortBy,
} from "~/modules/listings/lib/types";

export const meta: MetaFunction = () => [
  { title: "İlanlar — Arsam" },
  {
    name: "description",
    content:
      "Sahibinden tarzı emlak ilanları, harita, filtre, satılık ve kiralık.",
  },
];

const SORT_OPTIONS: { value: ListingSortBy; label: string }[] = [
  { value: "tarih_yeni", label: "En yeni" },
  { value: "tarih_eski", label: "En eski" },
  { value: "fiyat_artan", label: "Fiyat: Düşükten yükseğe" },
  { value: "fiyat_azalan", label: "Fiyat: Yüksekten düşüğe" },
  { value: "m2_artan", label: "m²: Az → çok" },
  { value: "m2_azalan", label: "m²: Çok → az" },
];

export default function IlanIndexRoute() {
  const [filter, setFilter] = useState<ListingFilter>({});
  const [sortBy, setSortBy] = useState<ListingSortBy>("tarih_yeni");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => filterListings(filter), [filter]);
  const sorted = useMemo(() => sortListings(filtered, sortBy), [filtered, sortBy]);

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (filter.transaction_type) n++;
    if (filter.kategori) n++;
    if (filter.alt_kategori) n++;
    if (filter.il) n++;
    if (filter.ilce) n++;
    if (filter.fiyat_min !== undefined || filter.fiyat_max !== undefined) n++;
    if (filter.m2_min !== undefined || filter.m2_max !== undefined) n++;
    if (filter.bina_yasi_max !== undefined) n++;
    if (filter.oda_sayisi && filter.oda_sayisi.length > 0) n++;
    if (filter.amenities && filter.amenities.length > 0) n++;
    if (filter.isitma_tipi && filter.isitma_tipi.length > 0) n++;
    if (filter.para_birimi) n++;
    if (filter.search) n++;
    return n;
  }, [filter]);

  const filteredCount = filtered.length;

  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        {/* Sayfa başlığı */}
        <header>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Listings · M01 + M13
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            İlanlar
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{filteredCount}</span>{" "}
            ilan bulundu
          </p>
        </header>

        {/* Toolbar — sticky Header altı */}
        <div
          className={cn(
            "sticky top-14 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 my-6",
            "bg-background/80 backdrop-blur-sm border-b border-border",
            "flex items-center gap-2",
          )}
        >
          {/* Mobil filtre butonu — lg+ gizli (inline panel var) */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 min-h-[44px]"
            aria-label="Filtre panelini aç"
          >
            <Funnel size={16} aria-hidden="true" />
            <span>Filtre</span>
            {activeFilterCount > 0 && (
              <span className="ml-1 inline-flex min-w-[20px] h-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-[10px] font-semibold px-1.5">
                {activeFilterCount}
              </span>
            )}
          </Button>

          {/* Sıralama */}
          <label htmlFor="sort-by" className="sr-only">
            Sıralama
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as ListingSortBy)}
            className={cn(
              "min-h-[44px] px-3 py-2 rounded-xl text-sm",
              "bg-card border border-border text-foreground",
              "focus:outline-none focus:border-foreground/40",
              "appearance-none pr-8 bg-no-repeat bg-[length:16px_16px] bg-[right_0.5rem_center]",
            )}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
            }}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Görünüm toggle — sm+ */}
          <div
            className="ml-auto hidden sm:inline-flex rounded-xl border border-border bg-card overflow-hidden"
            role="group"
            aria-label="Görünüm seçimi"
          >
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              aria-label="Izgara görünümü"
              className={cn(
                "inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 transition",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                view === "grid"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted/60",
              )}
            >
              <GridFour size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              aria-label="Liste görünümü"
              className={cn(
                "inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 transition border-l border-border",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                view === "list"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted/60",
              )}
            >
              <ListIcon size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Layout */}
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Inline filtre paneli — lg+ */}
          <aside className="hidden lg:block sticky top-32 self-start max-h-[calc(100vh-9rem)] overflow-y-auto">
            <FilterPanel
              filter={filter}
              onChange={setFilter}
              totalCount={filteredCount}
              variant="inline"
            />
          </aside>

          {/* Listeleme alanı */}
          <section aria-label="İlan listesi">
            {filteredCount === 0 ? (
              <div className="rounded-2xl bg-card border border-border p-8 sm:p-12 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Sonuç yok
                </p>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-light tracking-tight text-foreground">
                  Aradığınız kriterlerde ilan bulunamadı
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                  Filtreleri gevşeterek tekrar deneyin veya tümünü temizleyin.
                </p>
                <Button
                  type="button"
                  onClick={() => setFilter({})}
                  className="mt-6"
                >
                  Filtreleri temizle
                </Button>
              </div>
            ) : (
              <div
                className={cn(
                  view === "grid"
                    ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col gap-3",
                )}
              >
                {sorted.map((listing) => (
                  <ListingCard
                    key={listing.ilan_id}
                    listing={listing}
                    variant={view}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Mobil filtre drawer */}
      {filterOpen && (
        <FilterPanel
          filter={filter}
          onChange={setFilter}
          totalCount={filteredCount}
          variant="drawer"
          onClose={() => setFilterOpen(false)}
        />
      )}

      <Footer />
    </>
  );
}
