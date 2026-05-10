/**
 * ListingCard — tek bir Listing kaydını grid veya list varyantında
 * gösteren mobile-first kart bileşeni. Tüm kart `<Link>` ile sarmalanır;
 * favori butonu propagation'ı durdurarak bağımsız çalışır.
 */
import { Link } from "react-router";
import {
  Bathtub,
  Bed,
  Heart,
  MapPin,
  Square,
} from "@phosphor-icons/react/dist/ssr";

import { cn } from "~/shared/lib/utils";
import { listingToSlug } from "~/modules/listings/lib/mock";
import type { Listing, ParaBirimi } from "~/modules/listings/lib/types";

export interface ListingCardProps {
  listing: Listing;
  /** 'grid' (varsayılan) → dikey kart; 'list' → yatay kart */
  variant?: "grid" | "list";
  /** Verilirse sağ üstte favori butonu render edilir */
  onFavoriteToggle?: (ilan_id: string) => void;
  isFavorite?: boolean;
  className?: string;
}

/** Para birimine göre TR formatında fiyat string'i üretir. */
function formatPrice(fiyat: number, paraBirimi: ParaBirimi): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: paraBirimi,
    maximumFractionDigits: 0,
  }).format(fiyat);
}

/** ISO tarihten "12 saat önce" gibi göreceli string üretir. */
function formatRelativeTime(iso: string): string {
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diffSec = Math.max(1, Math.floor((now - then) / 1000));

  const rtf = new Intl.RelativeTimeFormat("tr-TR", { numeric: "auto" });

  if (diffSec < 60) return rtf.format(-diffSec, "second");
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return rtf.format(-diffMin, "minute");
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return rtf.format(-diffHour, "hour");
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return rtf.format(-diffDay, "day");
  const diffMonth = Math.floor(diffDay / 30);
  if (diffMonth < 12) return rtf.format(-diffMonth, "month");
  const diffYear = Math.floor(diffDay / 365);
  return rtf.format(-diffYear, "year");
}

export function ListingCard({
  listing,
  variant = "grid",
  onFavoriteToggle,
  isFavorite = false,
  className,
}: ListingCardProps) {
  const slug = listingToSlug(listing);
  const isRental =
    listing.transaction_type === "Kiralık" ||
    listing.transaction_type === "Devren Kiralık";
  const priceText = formatPrice(listing.fiyat, listing.para_birimi);
  const relativeTime = formatRelativeTime(listing.yayin_tarihi);
  const cover = listing.fotograflar[0];

  const handleFavoriteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onFavoriteToggle?.(listing.ilan_id);
  };

  // Görsel bloğu (her iki variant için ortak)
  const imageBlock = (
    <div
      className={cn(
        "relative bg-muted overflow-hidden",
        variant === "grid"
          ? "aspect-[4/3] w-full"
          : "aspect-[4/3] w-1/3 sm:w-2/5 flex-shrink-0",
      )}
    >
      {cover ? (
        <img
          src={cover}
          alt={listing.baslik}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
          <Square size={36} weight="thin" aria-hidden="true" />
        </div>
      )}

      {/* Vurgu badge'leri — sol üst */}
      <div className="absolute left-3 top-3 flex flex-col gap-1.5">
        {listing.vitrin && (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-accent text-accent-foreground rounded-lg px-2 py-1">
            Vitrin
          </span>
        )}
        {listing.acil && (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-foreground text-background rounded-lg px-2 py-1">
            Acil
          </span>
        )}
      </div>

      {/* Favori butonu — sağ üst, ≥44×44 touch target */}
      {onFavoriteToggle && (
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"}
          aria-pressed={isFavorite}
          className={cn(
            "absolute right-2 top-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full",
            "bg-card/80 backdrop-blur-sm border border-border/60",
            "text-foreground hover:bg-card transition",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          )}
        >
          <Heart
            size={20}
            weight={isFavorite ? "fill" : "regular"}
            className={cn(isFavorite ? "text-accent" : "text-foreground")}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );

  // Bilgi bloğu (her iki variant için ortak)
  const infoBlock = (
    <div
      className={cn(
        "flex flex-col gap-2",
        variant === "grid" ? "p-4 sm:p-5" : "flex-1 p-4 sm:p-5",
      )}
    >
      {/* Fiyat */}
      <div className="flex items-baseline gap-1">
        <span className="font-serif text-xl sm:text-2xl font-light tracking-tight text-foreground">
          {priceText}
        </span>
        {isRental && (
          <span className="text-xs text-muted-foreground">/ay</span>
        )}
      </div>

      {/* Başlık */}
      <h3
        className={cn(
          "text-sm sm:text-base font-medium text-foreground leading-snug",
          variant === "grid" ? "line-clamp-2" : "line-clamp-1",
        )}
      >
        {listing.baslik}
      </h3>

      {/* Lokasyon */}
      <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
        <MapPin size={14} aria-hidden="true" className="flex-shrink-0" />
        <span className="truncate">
          {listing.il} · {listing.ilce}
          {variant === "list" ? ` · ${listing.mahalle}` : ""}
        </span>
      </div>

      {/* Özellikler */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Bed size={14} aria-hidden="true" />
          <span>{listing.oda_sayisi}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Bathtub size={14} aria-hidden="true" />
          <span>{listing.banyo_sayisi}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Square size={14} aria-hidden="true" />
          <span>{listing.m2_net}m²</span>
        </span>
      </div>

      {/* Sahip + zaman */}
      <div className="mt-1 pt-3 border-t border-border flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="truncate">{listing.sahip_ad}</span>
        <span className="flex-shrink-0">{relativeTime}</span>
      </div>
    </div>
  );

  return (
    <Link
      to={`/ilan/${slug}`}
      aria-label={`${listing.baslik} — ${priceText}`}
      className={cn(
        "relative block group rounded-2xl bg-card border border-border overflow-hidden",
        "hover:border-foreground/30 transition",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        variant === "list" && "flex flex-row",
        className,
      )}
    >
      {imageBlock}
      {infoBlock}
    </Link>
  );
}

export default ListingCard;
