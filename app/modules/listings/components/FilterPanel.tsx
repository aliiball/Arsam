/**
 * FilterPanel — ilan listesini filtrelemek için kullanılan controlled
 * bileşen. Mobil 'drawer' (bottom sheet) ve masaüstü 'inline' (yan panel)
 * varyantlarını destekler. State dış kontrolde; tüm değişiklikler
 * onChange'e immutable bir ListingFilter objesi olarak iletilir.
 */
import { useEffect } from "react";
import { CaretRight, Funnel, X } from "@phosphor-icons/react/dist/ssr";

import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";
import type {
  AmenityKey,
  ListingFilter,
  ListingKategori,
  OdaSayisi,
  TransactionType,
} from "~/modules/listings/lib/types";

export interface FilterPanelProps {
  filter: ListingFilter;
  onChange: (filter: ListingFilter) => void;
  /** Mevcut filtre sonucunda kaç ilan eşleşti (footer butonu için) */
  totalCount: number;
  /** Drawer kapatma — sadece mobil drawer varyantında çağrılır */
  onClose?: () => void;
  /** 'drawer' = mobil bottom sheet, 'inline' = masaüstü yan panel */
  variant?: "drawer" | "inline";
}

// --- Sabit seçenek listeleri --------------------------------------------------

const TRANSACTION_TYPES: TransactionType[] = [
  "Satılık",
  "Kiralık",
  "Devren Satılık",
  "Devren Kiralık",
];

const KATEGORILER: ListingKategori[] = [
  "Konut",
  "İşyeri",
  "Arsa",
  "Devre Mülk",
  "Bina",
  "Turistik Tesis",
];

const ILLER: string[] = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"];

const ODA_SAYILARI: OdaSayisi[] = [
  "1+0",
  "1+1",
  "2+1",
  "3+1",
  "4+1",
  "5+1",
  "6+",
];

const AMENITIES: { key: AmenityKey; label: string }[] = [
  { key: "balkon", label: "Balkon" },
  { key: "asansor", label: "Asansör" },
  { key: "otopark", label: "Otopark" },
  { key: "bahce", label: "Bahçe" },
  { key: "havuz", label: "Havuz" },
  { key: "guvenlik", label: "Güvenlik" },
  { key: "esyali", label: "Eşyalı" },
];

// --- Yardımcı sınıf yapıcıları -----------------------------------------------

const sectionTitle =
  "font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground";

const inputBase =
  "w-full min-h-[44px] px-3 py-2 rounded-xl bg-card border border-border text-foreground text-sm " +
  "focus:outline-none focus:border-foreground/40 placeholder:text-muted-foreground/60";

function chipClass(active: boolean): string {
  return cn(
    "min-h-[44px] inline-flex items-center justify-center rounded-full px-3.5 py-2 text-sm transition",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    active
      ? "bg-accent text-accent-foreground border border-transparent"
      : "bg-muted text-muted-foreground border border-border hover:bg-muted/70",
  );
}

// --- Bileşen -----------------------------------------------------------------

export function FilterPanel({
  filter,
  onChange,
  totalCount,
  onClose,
  variant = "inline",
}: FilterPanelProps) {
  const isDrawer = variant === "drawer";

  // Drawer açıkken body scroll lock
  useEffect(() => {
    if (!isDrawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isDrawer]);

  // ESC ile drawer kapanır
  useEffect(() => {
    if (!isDrawer || !onClose) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isDrawer, onClose]);

  // --- Filter mutasyon helper'ları ------------------------------------------

  const update = <K extends keyof ListingFilter>(
    key: K,
    value: ListingFilter[K] | undefined,
  ) => {
    const next: ListingFilter = { ...filter };
    if (value === undefined || value === "" || value === null) {
      delete next[key];
    } else {
      next[key] = value;
    }
    onChange(next);
  };

  const toggleOda = (oda: OdaSayisi) => {
    const current = filter.oda_sayisi ?? [];
    const next = current.includes(oda)
      ? current.filter((o) => o !== oda)
      : [...current, oda];
    update("oda_sayisi", next.length === 0 ? undefined : next);
  };

  const toggleAmenity = (key: AmenityKey) => {
    const current = filter.amenities ?? [];
    const next = current.includes(key)
      ? current.filter((a) => a !== key)
      : [...current, key];
    update("amenities", next.length === 0 ? undefined : next);
  };

  const toggleKategori = (kat: ListingKategori) => {
    update("kategori", filter.kategori === kat ? undefined : kat);
  };

  const toggleTransaction = (t: TransactionType) => {
    update("transaction_type", filter.transaction_type === t ? undefined : t);
  };

  const handleClear = () => onChange({});

  const handleNumberChange = (
    key: "fiyat_min" | "fiyat_max" | "m2_min" | "m2_max" | "bina_yasi_max",
    raw: string,
  ) => {
    if (raw.trim() === "") {
      update(key, undefined);
      return;
    }
    const n = Number(raw);
    if (Number.isFinite(n) && n >= 0) update(key, n);
  };

  // --- İçerik (tüm bölümler) -------------------------------------------------

  const content = (
    <div className="space-y-6">
      {/* Arama */}
      <div className="space-y-2">
        <label htmlFor="filter-search" className={sectionTitle}>
          Arama
        </label>
        <input
          id="filter-search"
          type="search"
          value={filter.search ?? ""}
          onChange={(e) => update("search", e.target.value || undefined)}
          placeholder="Başlık veya açıklama..."
          className={inputBase}
        />
      </div>

      {/* İşlem tipi */}
      <div className="space-y-2">
        <h3 className={sectionTitle}>İşlem tipi</h3>
        <div className="flex flex-wrap gap-2">
          {TRANSACTION_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => toggleTransaction(t)}
              aria-pressed={filter.transaction_type === t}
              className={chipClass(filter.transaction_type === t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Kategori */}
      <div className="space-y-2">
        <h3 className={sectionTitle}>Kategori</h3>
        <div className="flex flex-wrap gap-2">
          {KATEGORILER.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => toggleKategori(k)}
              aria-pressed={filter.kategori === k}
              className={chipClass(filter.kategori === k)}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Lokasyon */}
      <div className="space-y-2">
        <h3 className={sectionTitle}>Lokasyon</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <select
            aria-label="İl"
            value={filter.il ?? ""}
            onChange={(e) => update("il", e.target.value || undefined)}
            className={cn(inputBase, "appearance-none pr-8")}
          >
            <option value="">İl (tümü)</option>
            {ILLER.map((il) => (
              <option key={il} value={il}>
                {il}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={filter.ilce ?? ""}
            onChange={(e) => update("ilce", e.target.value || undefined)}
            placeholder="İlçe"
            aria-label="İlçe"
            className={inputBase}
          />
        </div>
      </div>

      {/* Fiyat aralığı */}
      <div className="space-y-2">
        <h3 className={sectionTitle}>Fiyat aralığı (₺)</h3>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={filter.fiyat_min ?? ""}
            onChange={(e) => handleNumberChange("fiyat_min", e.target.value)}
            placeholder="Min"
            aria-label="Minimum fiyat"
            className={inputBase}
          />
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={filter.fiyat_max ?? ""}
            onChange={(e) => handleNumberChange("fiyat_max", e.target.value)}
            placeholder="Max"
            aria-label="Maksimum fiyat"
            className={inputBase}
          />
        </div>
      </div>

      {/* Oda sayısı */}
      <div className="space-y-2">
        <h3 className={sectionTitle}>Oda sayısı</h3>
        <div className="flex flex-wrap gap-2">
          {ODA_SAYILARI.map((oda) => {
            const active = (filter.oda_sayisi ?? []).includes(oda);
            return (
              <button
                key={oda}
                type="button"
                onClick={() => toggleOda(oda)}
                aria-pressed={active}
                className={chipClass(active)}
              >
                {oda}
              </button>
            );
          })}
        </div>
      </div>

      {/* M² aralığı */}
      <div className="space-y-2">
        <h3 className={sectionTitle}>Net m²</h3>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={filter.m2_min ?? ""}
            onChange={(e) => handleNumberChange("m2_min", e.target.value)}
            placeholder="Min"
            aria-label="Minimum metrekare"
            className={inputBase}
          />
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={filter.m2_max ?? ""}
            onChange={(e) => handleNumberChange("m2_max", e.target.value)}
            placeholder="Max"
            aria-label="Maksimum metrekare"
            className={inputBase}
          />
        </div>
      </div>

      {/* Bina yaşı (maks) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className={sectionTitle}>Bina yaşı (max)</h3>
          <span className="text-xs text-muted-foreground">
            {filter.bina_yasi_max !== undefined
              ? `${filter.bina_yasi_max} yıl`
              : "—"}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={50}
          step={1}
          value={filter.bina_yasi_max ?? 50}
          onChange={(e) =>
            handleNumberChange("bina_yasi_max", e.target.value)
          }
          aria-label="Maksimum bina yaşı"
          className="w-full accent-accent"
        />
      </div>

      {/* Özellikler */}
      <div className="space-y-2">
        <h3 className={sectionTitle}>Özellikler</h3>
        <div className="flex flex-wrap gap-2">
          {AMENITIES.map(({ key, label }) => {
            const active = (filter.amenities ?? []).includes(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleAmenity(key)}
                aria-pressed={active}
                className={chipClass(active)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const footer = (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        onClick={handleClear}
        className="flex-1 sm:flex-none"
      >
        Temizle
      </Button>
      <Button
        type="button"
        onClick={onClose}
        className="flex-1 inline-flex items-center justify-center gap-2"
      >
        <span>{totalCount} ilan göster</span>
        <CaretRight size={16} weight="bold" aria-hidden="true" />
      </Button>
    </div>
  );

  // --- Inline (masaüstü yan panel) ------------------------------------------

  if (!isDrawer) {
    return (
      <aside
        aria-label="Filtreler"
        className="bg-card border border-border rounded-2xl p-5 space-y-6"
      >
        <header className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-light tracking-tight text-foreground inline-flex items-center gap-2">
            <Funnel size={18} aria-hidden="true" />
            Filtreler
          </h2>
          <button
            type="button"
            onClick={handleClear}
            className="text-xs text-muted-foreground hover:text-foreground transition min-h-[44px] px-2"
          >
            Temizle
          </button>
        </header>

        {content}

        <div className="pt-2 border-t border-border">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{totalCount}</span>{" "}
            ilan eşleşti
          </p>
        </div>
      </aside>
    );
  }

  // --- Drawer (mobil bottom sheet) ------------------------------------------

  return (
    <div
      className="fixed inset-0 z-[60] sm:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Filtre paneli"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Kapat"
        onClick={onClose}
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
      />

      {/* Sheet */}
      <div className="absolute inset-x-0 bottom-0 max-h-[85vh] bg-card border-t border-border rounded-t-2xl shadow-xl flex flex-col">
        {/* Drag handle (görsel ipucu) */}
        <div className="flex justify-center pt-2.5 pb-1">
          <div className="h-1 w-10 rounded-full bg-muted-foreground/30" />
        </div>

        {/* Header */}
        <header className="flex items-center justify-between px-5 pb-3 border-b border-border">
          <h2 className="font-serif text-lg font-light tracking-tight text-foreground inline-flex items-center gap-2">
            <Funnel size={18} aria-hidden="true" />
            Filtreler
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Filtre panelini kapat"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-foreground hover:bg-muted/60 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable içerik */}
        <div className="flex-1 overflow-y-auto px-5 py-5">{content}</div>

        {/* Sticky footer */}
        <div className="px-5 py-4 border-t border-border bg-card">{footer}</div>
      </div>
    </div>
  );
}

export default FilterPanel;
