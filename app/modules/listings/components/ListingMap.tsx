/**
 * ListingMap — sahibinden tarzı mock harita görünümü.
 *
 * Tasarım kararı: Workshop'ta Leaflet bağımlılığı yok. Bu sebeple stilize
 * edilmiş, SVG-tabanlı bir "topografik harita" hissi üretiyoruz. İlanlar
 * lat/lng değerlerine göre Türkiye sınırları içinde konumlandırılır:
 *   left = ((lng - 26) / 19) * 100%
 *   top  = ((42 - lat) / 6)  * 100%
 *
 * Pin tıklanınca onSelect çağrılır; selectedId varsa pin highlight olur ve
 * alt panelde küçük preview kartı gösterilir. Zoom/lokasyon butonları
 * sadece görseldir — production'da Leaflet ile değiştirilecek.
 */

import { useMemo } from "react";
import { Link } from "react-router";
import {
  Crosshair,
  MapPin,
  Minus,
  Plus,
  Star,
  X,
} from "@phosphor-icons/react/dist/ssr";

import type { Listing } from "~/modules/listings/lib/types";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export interface ListingMapProps {
  /** Haritada gösterilecek ilanlar */
  listings: Listing[];
  /** Seçili ilan id'si — varsa pin highlight + alt panel açılır */
  selectedId?: string;
  /** Pin tıklama callback'i */
  onSelect?: (ilan_id: string) => void;
  /** Mobilde tam ekran haritadan çıkış (sağ üst X butonu) */
  onClose?: () => void;
  className?: string;
}

/** Türkiye yaklaşık sınırları — pin koordinat dönüşümü için. */
const TR_BOUNDS = {
  minLat: 36,
  maxLat: 42,
  minLng: 26,
  maxLng: 45,
} as const;

/** lat/lng → konteyner içi yüzdelik {left, top}. */
function projectCoord(lat: number, lng: number): { left: number; top: number } {
  const lngSpan = TR_BOUNDS.maxLng - TR_BOUNDS.minLng; // 19
  const latSpan = TR_BOUNDS.maxLat - TR_BOUNDS.minLat; // 6
  const left = ((lng - TR_BOUNDS.minLng) / lngSpan) * 100;
  const top = ((TR_BOUNDS.maxLat - lat) / latSpan) * 100;
  // Konteyner kenarına taşmasın diye %2-98 aralığında kelepçele.
  return {
    left: Math.max(2, Math.min(98, left)),
    top: Math.max(4, Math.min(96, top)),
  };
}

/** Slug üretici — ilan_id'den /ilan/:slug linki için. */
function toSlug(listing: Listing): string {
  return listing.ilan_id;
}

/** Para formatı — TR locale + para birimi. */
function formatFiyat(fiyat: number, paraBirimi: Listing["para_birimi"]): string {
  try {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: paraBirimi,
      maximumFractionDigits: 0,
    }).format(fiyat);
  } catch {
    return `${fiyat.toLocaleString("tr-TR")} ${paraBirimi}`;
  }
}

export function ListingMap({
  listings,
  selectedId,
  onSelect,
  onClose,
  className,
}: ListingMapProps) {
  const selected = useMemo(
    () => listings.find((l) => l.ilan_id === selectedId),
    [listings, selectedId],
  );

  return (
    <div
      role="application"
      aria-label="İlan haritası"
      className={cn(
        "relative w-full h-full min-h-[500px] sm:min-h-[600px]",
        "rounded-2xl overflow-hidden bg-card border border-border",
        className,
      )}
    >
      {/* Arka plan: warm radial gradient + ızgara çizgiler */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-muted"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 30% 20%, hsl(var(--accent) / 0.08), transparent 60%), radial-gradient(ellipse at 70% 80%, hsl(var(--accent) / 0.06), transparent 55%)",
        }}
      />

      {/* Izgara çizgileri — SVG, koordinat hissi verir */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-40"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <pattern
            id="map-grid"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="0.2"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#map-grid)" />
      </svg>

      {/* Türkiye-benzeri kara parçası — stilize SVG path */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[60%]"
        preserveAspectRatio="none"
        viewBox="0 0 100 30"
      >
        <path
          d="M 0 8 L 4 5 L 10 4 L 18 3 L 28 4 L 38 3 L 50 4 L 62 3 L 74 4 L 84 5 L 92 6 L 100 8 L 100 22 L 94 25 L 86 26 L 76 27 L 64 26 L 52 27 L 40 27 L 28 26 L 18 27 L 10 25 L 4 24 L 0 22 Z"
          fill="hsl(var(--card))"
          stroke="hsl(var(--border))"
          strokeWidth="0.4"
        />
        {/* Sahte yol şeritleri */}
        <path
          d="M 8 14 Q 30 10 55 13 T 95 12"
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="0.25"
          strokeDasharray="1 1.5"
        />
        <path
          d="M 12 19 Q 35 22 60 19 T 92 20"
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="0.25"
          strokeDasharray="1 1.5"
        />
      </svg>

      {/* Üst-sol etiket: harita başlığı */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
        <Badge variant="outline" className="bg-card/90 backdrop-blur-sm">
          <MapPin className="h-3.5 w-3.5 mr-1" weight="fill" />
          {listings.length} ilan
        </Badge>
      </div>

      {/* Sağ üst kapatma butonu (mobilde tam ekran harita için) */}
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Haritayı kapat"
          className={cn(
            "absolute top-3 right-3 sm:top-4 sm:right-4 z-10",
            "flex items-center justify-center h-11 w-11 rounded-full",
            "bg-card/90 backdrop-blur-sm border border-border",
            "text-foreground hover:bg-muted transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          <X className="h-5 w-5" weight="bold" />
        </button>
      ) : null}

      {/* Pin'ler — lat/lng → yüzdelik konum */}
      {listings.map((listing) => {
        const { left, top } = projectCoord(listing.latitude, listing.longitude);
        const isSelected = listing.ilan_id === selectedId;
        const isVitrin = listing.vitrin;

        return (
          <button
            key={listing.ilan_id}
            type="button"
            onClick={() => onSelect?.(listing.ilan_id)}
            aria-label={`${listing.baslik} - ${formatFiyat(listing.fiyat, listing.para_birimi)} - haritada görüntüle`}
            className={cn(
              // Touch target ≥ 44×44 (button kutusu görünmez, içindeki ikon küçük)
              "absolute flex items-center justify-center h-11 w-11",
              "-translate-x-1/2 -translate-y-1/2",
              "rounded-full transition-all duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
              isSelected ? "z-20" : "z-10 hover:z-20",
            )}
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            {/* Görsel pin — kutudan küçük, ortalı */}
            <span
              className={cn(
                "relative flex items-center justify-center rounded-full shadow-md transition-all duration-150",
                isSelected
                  ? "h-8 w-8 bg-accent text-accent-foreground scale-125 ring-2 ring-accent ring-offset-2 ring-offset-card"
                  : isVitrin
                    ? "h-7 w-7 bg-foreground text-background scale-110 hover:scale-125"
                    : "h-6 w-6 bg-foreground text-background hover:scale-125",
              )}
            >
              {isVitrin ? (
                <Star className="h-4 w-4" weight="fill" />
              ) : (
                <MapPin
                  className={cn(isSelected ? "h-5 w-5" : "h-4 w-4")}
                  weight="fill"
                />
              )}
            </span>
          </button>
        );
      })}

      {/* Sol-alt: Zoom butonları (görsel-only) */}
      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 flex flex-col gap-1.5">
        <button
          type="button"
          aria-label="Yakınlaştır"
          className={cn(
            "flex items-center justify-center h-11 w-11 rounded-xl",
            "bg-card/90 backdrop-blur-sm border border-border",
            "text-foreground hover:bg-muted transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          <Plus className="h-5 w-5" weight="bold" />
        </button>
        <button
          type="button"
          aria-label="Uzaklaştır"
          className={cn(
            "flex items-center justify-center h-11 w-11 rounded-xl",
            "bg-card/90 backdrop-blur-sm border border-border",
            "text-foreground hover:bg-muted transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          <Minus className="h-5 w-5" weight="bold" />
        </button>
      </div>

      {/* Sağ-alt: Konum butonu (görsel-only) */}
      <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10">
        <button
          type="button"
          aria-label="Bana yakın olanları göster"
          className={cn(
            "flex items-center justify-center h-11 w-11 rounded-xl",
            "bg-card/90 backdrop-blur-sm border border-border",
            "text-foreground hover:bg-muted transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          <Crosshair className="h-5 w-5" weight="bold" />
        </button>
      </div>

      {/* Seçili ilan kartı — alt sticky panel */}
      {selected ? (
        <div
          className={cn(
            "absolute inset-x-2 bottom-2 sm:inset-x-4 sm:bottom-4 z-30",
            "sm:left-auto sm:right-20 sm:max-w-md",
            "bg-card border border-border rounded-2xl shadow-xl p-3",
            "flex gap-3",
          )}
        >
          {/* Görsel — ilk fotoğraf veya placeholder */}
          <div className="flex-shrink-0 h-20 w-20 sm:h-24 sm:w-24 rounded-xl overflow-hidden bg-muted">
            {selected.fotograflar[0] ? (
              <img
                src={selected.fotograflar[0]}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                <MapPin className="h-6 w-6" />
              </div>
            )}
          </div>

          {/* Metin alanı */}
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div className="min-w-0">
              <div className="flex items-start gap-1.5 mb-1">
                <Badge
                  variant="secondary"
                  className="font-mono text-[10px] uppercase tracking-wider"
                >
                  {selected.transaction_type}
                </Badge>
                {selected.vitrin ? (
                  <Badge
                    variant="default"
                    className="font-mono text-[10px] uppercase tracking-wider bg-accent text-accent-foreground"
                  >
                    Vitrin
                  </Badge>
                ) : null}
              </div>
              <h3 className="text-sm font-medium text-foreground line-clamp-1">
                {selected.baslik}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                {selected.mahalle}, {selected.ilce} / {selected.il}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 mt-2">
              <span className="text-base font-semibold text-foreground">
                {formatFiyat(selected.fiyat, selected.para_birimi)}
              </span>
              <Button asChild variant="outline" size="sm">
                <Link to={`/ilan/${toSlug(selected)}`}>Detayı Gör</Link>
              </Button>
            </div>
          </div>

          {/* Kapat — pin seçimini temizle */}
          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect("")}
              aria-label="Önizlemeyi kapat"
              className={cn(
                "absolute top-1.5 right-1.5 flex items-center justify-center",
                "h-7 w-7 rounded-full text-muted-foreground hover:bg-muted",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
            >
              <X className="h-3.5 w-3.5" weight="bold" />
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Dipnot: mock harita uyarısı */}
      <p
        className={cn(
          "absolute bottom-1 left-1/2 -translate-x-1/2 z-0",
          "font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/70",
          "pointer-events-none select-none whitespace-nowrap",
          // Seçili kart varken dipnot mobilde gizlenir (üst üste binmesin)
          selected ? "hidden sm:block" : "block",
        )}
      >
        Mock harita — production'da Leaflet
      </p>
    </div>
  );
}

export default ListingMap;
