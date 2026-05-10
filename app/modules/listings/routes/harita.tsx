/**
 * /harita — Harita üzerinde ilan arama (M14).
 *
 * - Mobile-first: filtre bar üstte (kompakt), harita altta tek kolon. Yan
 *   liste sadece `lg+` ekranlarda; mobilde seçili ilan kartı `ListingMap`
 *   içinde alt sticky panel olarak gösterilir.
 * - Filtre bar: il select + Satılık/Kiralık chip toggle + "Tüm filtreler"
 *   butonu. Detaylı filtreler bottom sheet drawer (mobil) olarak açılır.
 * - selectedId tek state — hem haritadan pin tıklamasıyla hem de yan liste
 *   butonu tıklamasıyla senkron biçimde güncellenir.
 * - filtered useMemo ile yeniden hesaplanır; activeFilterCount badge için.
 */
import type { MetaFunction } from "react-router";
import { useMemo, useState } from "react";
import { Funnel } from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import FilterPanel from "~/modules/listings/components/FilterPanel";
import ListingMap from "~/modules/listings/components/ListingMap";
import { filterListings } from "~/modules/listings/lib/mock";
import type {
  Listing,
  ListingFilter,
  TransactionType,
} from "~/modules/listings/lib/types";

export const meta: MetaFunction = () => [
  { title: "Harita Araması — Arsam" },
  { name: "description", content: "İlanları harita üzerinde keşfedin." },
];

const ILLER = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"] as const;
const TRANSACTION_CHIPS: TransactionType[] = ["Satılık", "Kiralık"];

function formatPrice(amount: number, currency: Listing["para_birimi"]): string {
  try {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount.toLocaleString("tr-TR")} ${currency}`;
  }
}

export default function HaritaRoute() {
  const [filter, setFilter] = useState<ListingFilter>({});
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => filterListings(filter), [filter]);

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

  // ListingMap "Önizlemeyi kapat" butonu boş string yollar — undefined yap.
  const handleSelect = (ilan_id: string) => {
    setSelectedId(ilan_id || undefined);
  };

  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Sayfa başlığı */}
        <header className="mb-4 sm:mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Harita · M14
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Harita Araması
          </h1>
          <p className="mt-2 text-muted-foreground">
            {filtered.length} ilan haritada gösteriliyor
          </p>
        </header>

        {/* Kompakt filtre bar */}
        <div className="mb-4 sm:mb-6 rounded-2xl bg-card border border-border p-3 sm:p-4 flex flex-wrap items-center gap-2">
          {/* İl select */}
          <select
            aria-label="İl"
            value={filter.il ?? ""}
            onChange={(e) =>
              setFilter({ ...filter, il: e.target.value || undefined })
            }
            className="rounded-xl bg-card border border-border px-3 py-2 text-sm text-foreground min-h-[44px] focus:outline-none focus:border-foreground/40"
          >
            <option value="">Tüm iller</option>
            {ILLER.map((il) => (
              <option key={il} value={il}>
                {il}
              </option>
            ))}
          </select>

          {/* İşlem tipi chip'leri */}
          <div className="flex gap-1">
            {TRANSACTION_CHIPS.map((type) => {
              const active = filter.transaction_type === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setFilter({
                      ...filter,
                      transaction_type: active ? undefined : type,
                    })
                  }
                  aria-pressed={active}
                  className={cn(
                    "px-3 py-2 rounded-xl text-sm font-medium transition min-h-[44px]",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80",
                  )}
                >
                  {type}
                </button>
              );
            })}
          </div>

          {/* Detaylı filtre butonu — sağa hizalı */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFilterOpen(true)}
            className="ml-auto inline-flex items-center gap-2 min-h-[44px]"
          >
            <Funnel size={16} weight="duotone" aria-hidden="true" />
            <span>Tüm filtreler</span>
            {activeFilterCount > 0 ? (
              <Badge variant="secondary" className="ml-1">
                {activeFilterCount}
              </Badge>
            ) : null}
          </Button>
        </div>

        {/* Layout — mobil tek kolon, lg+ harita + yan liste */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-4 sm:gap-6">
          {/* Harita */}
          <div className="rounded-2xl overflow-hidden">
            <ListingMap
              listings={filtered}
              selectedId={selectedId}
              onSelect={handleSelect}
            />
          </div>

          {/* Yan liste — sadece desktop */}
          <aside
            aria-label="İlan listesi"
            className="hidden lg:block self-start sticky top-20 max-h-[calc(100vh-100px)] overflow-y-auto rounded-2xl bg-card border border-border"
          >
            <div className="px-4 py-3 border-b border-border sticky top-0 bg-card z-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Liste
              </p>
              <p className="mt-1 text-sm text-foreground">
                {filtered.length} ilan
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="px-4 py-8 text-sm text-muted-foreground text-center">
                Filtrelere uyan ilan bulunamadı.
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filtered.slice(0, 20).map((listing) => {
                  const isSelected = selectedId === listing.ilan_id;
                  return (
                    <button
                      key={listing.ilan_id}
                      type="button"
                      onClick={() => setSelectedId(listing.ilan_id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "w-full text-left px-4 py-3 transition",
                        "hover:bg-muted/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                        isSelected && "bg-accent/10",
                      )}
                    >
                      <p className="font-medium text-foreground line-clamp-1">
                        {listing.baslik}
                      </p>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {listing.ilce}, {listing.il}
                      </p>
                      <p className="mt-1 font-medium text-foreground">
                        {formatPrice(listing.fiyat, listing.para_birimi)}
                      </p>
                    </button>
                  );
                })}
                {filtered.length > 20 ? (
                  <p className="px-4 py-3 text-xs text-muted-foreground text-center">
                    İlk 20 ilan gösteriliyor — tümü harita üzerinde.
                  </p>
                ) : null}
              </div>
            )}
          </aside>
        </div>

        {/* Mobil filtre drawer */}
        {filterOpen ? (
          <FilterPanel
            filter={filter}
            onChange={setFilter}
            totalCount={filtered.length}
            variant="drawer"
            onClose={() => setFilterOpen(false)}
          />
        ) : null}
      </main>

      <Footer />
    </>
  );
}
