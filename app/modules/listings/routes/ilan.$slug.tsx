/**
 * /ilan/:slug — Tek ilan detayı (M01).
 *
 * - Slug üzerinden mock'tan ilan çeker; bulunamazsa 404 görünüm.
 * - Galeri: mobilde tam genişlik snap-scroll carousel; desktop'ta ana foto +
 *   2x2 thumbnail grid. Tıklanan foto lightbox modal'da büyür.
 * - Ana içerik: mobilde tek sütun, lg+ ekranda 2/3 + 1/3 (sağda sticky CTA).
 * - Mobile sticky bottom bar: telefon ve mesaj CTA'ları (lg+ gizli).
 * - Benzer ilanlar getSimilarListings ile alt bölümde 4 kart.
 */
import { useState } from "react";
import type { MetaFunction } from "react-router";
import { Link, useParams } from "react-router";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  ArrowLeft,
  ArrowRight,
  Bathtub,
  Bed,
  Envelope,
  MapPin,
  Phone,
  Square,
  X,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import ListingCard from "~/modules/listings/components/ListingCard";
import {
  getListingBySlug,
  getSimilarListings,
} from "~/modules/listings/lib/mock";
import type { Listing, ParaBirimi } from "~/modules/listings/lib/types";

export const meta: MetaFunction = () => [
  { title: "İlan Detayı — Arsam" },
];

/* -------------------------------------------------------------------------- */
/* Yardımcılar                                                                 */
/* -------------------------------------------------------------------------- */

/** Para birimine göre TR formatında fiyat string'i üretir. */
function formatPrice(amount: number, currency: ParaBirimi): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

interface StatProps {
  icon: PhosphorIcon;
  label: string;
  value: string;
}

function Stat({ icon: Icon, label, value }: StatProps) {
  return (
    <div className="text-center">
      <Icon
        size={20}
        weight="duotone"
        className="mx-auto text-muted-foreground"
        aria-hidden
      />
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-medium text-foreground">{value}</p>
    </div>
  );
}

interface RowProps {
  label: string;
  value: string;
}

function Row({ label, value }: RowProps) {
  return (
    <div className="flex justify-between items-center px-4 py-3 rounded-xl bg-card border border-border">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 404                                                                         */
/* -------------------------------------------------------------------------- */

function NotFoundView() {
  return (
    <>
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-light tracking-tight text-foreground">
          İlan bulunamadı
        </h1>
        <p className="mt-4 text-muted-foreground">
          Bu ilan kaldırılmış veya süresi dolmuş olabilir.
        </p>
        <Link to="/ilan" className="mt-8 inline-block">
          <Button>Tüm ilanlara dön</Button>
        </Link>
      </main>
      <Footer />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Sayfa                                                                       */
/* -------------------------------------------------------------------------- */

export default function IlanDetayRoute() {
  const { slug } = useParams<{ slug: string }>();
  const listing = slug ? getListingBySlug(slug) : undefined;

  // Hooks listing kontrolünden ÖNCE çağrılmalı (Rules of Hooks)
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!listing) {
    return <NotFoundView />;
  }

  const similar = getSimilarListings(listing.ilan_id, 4);
  const isRental =
    listing.transaction_type === "Kiralık" ||
    listing.transaction_type === "Devren Kiralık";

  const photos = listing.fotograflar.length > 0 ? listing.fotograflar : [];
  const heroPhoto = photos[0];
  const thumbs = photos.slice(1, 5);
  const photoCount = photos.length;

  const openLightbox = (idx: number) => {
    setActivePhotoIdx(idx);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const prevPhoto = () =>
    setActivePhotoIdx((idx) => (idx === 0 ? photoCount - 1 : idx - 1));

  const nextPhoto = () =>
    setActivePhotoIdx((idx) => (idx === photoCount - 1 ? 0 : idx + 1));

  return (
    <>
      <Header />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-24 lg:pb-10">
        {/* Breadcrumb */}
        <nav
          className="text-sm text-muted-foreground"
          aria-label="Sayfa konumu"
        >
          <Link to="/ilan" className="hover:text-foreground transition">
            İlanlar
          </Link>
          <span className="mx-1.5">/</span>
          <span>{listing.kategori}</span>
          <span className="mx-1.5">/</span>
          <span>{listing.il}</span>
        </nav>

        {/* Galeri */}
        <section className="relative mt-4 sm:mt-6">
          {/* Vitrin / Acil rozetleri */}
          {(listing.vitrin || listing.acil) && (
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex flex-col gap-1.5">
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
          )}

          {/* Mobile carousel — snap scroll */}
          <div className="sm:hidden -mx-4 overflow-x-auto snap-x snap-mandatory flex">
            {photos.length === 0 ? (
              <div className="w-full aspect-[4/3] flex items-center justify-center bg-muted text-muted-foreground">
                <Square size={36} weight="thin" aria-hidden />
              </div>
            ) : (
              photos.map((url, i) => (
                <button
                  key={`${url}-${i}`}
                  type="button"
                  onClick={() => openLightbox(i)}
                  className="w-full flex-shrink-0 snap-center"
                  aria-label={`Foto ${i + 1} / ${photoCount} — büyüt`}
                >
                  <img
                    src={url}
                    alt={`${listing.baslik} — fotoğraf ${i + 1}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </button>
              ))
            )}
          </div>

          {/* Desktop grid */}
          <div className="hidden sm:grid grid-cols-4 grid-rows-2 gap-2 rounded-2xl overflow-hidden h-[420px] lg:h-[520px]">
            {heroPhoto ? (
              <button
                type="button"
                onClick={() => openLightbox(0)}
                className={cn(
                  "col-span-2 row-span-2 bg-muted overflow-hidden",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                )}
                aria-label="Ana fotoğrafı büyüt"
              >
                <img
                  src={heroPhoto}
                  alt={`${listing.baslik} — ana fotoğraf`}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </button>
            ) : (
              <div className="col-span-2 row-span-2 bg-muted flex items-center justify-center text-muted-foreground">
                <Square size={48} weight="thin" aria-hidden />
              </div>
            )}

            {thumbs.map((url, i) => {
              const realIdx = i + 1;
              const isLast = i === thumbs.length - 1 && photoCount > 5;
              return (
                <button
                  key={`${url}-${realIdx}`}
                  type="button"
                  onClick={() => openLightbox(realIdx)}
                  className={cn(
                    "relative bg-muted overflow-hidden group",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  )}
                  aria-label={`Foto ${realIdx + 1} / ${photoCount} — büyüt`}
                >
                  <img
                    src={url}
                    alt={`${listing.baslik} — fotoğraf ${realIdx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {isLast && (
                    <span
                      className={cn(
                        "absolute inset-0 flex items-center justify-center",
                        "bg-foreground/60 text-background font-medium text-sm",
                      )}
                    >
                      +{photoCount - 5} foto
                    </span>
                  )}
                </button>
              );
            })}

            {/* Eksik thumbnail'ları boş muted ile doldur */}
            {Array.from({ length: Math.max(0, 4 - thumbs.length) }).map(
              (_, i) => (
                <div
                  key={`placeholder-${i}`}
                  className="bg-muted flex items-center justify-center text-muted-foreground"
                >
                  <Square size={32} weight="thin" aria-hidden />
                </div>
              ),
            )}
          </div>
        </section>

        {/* Ana içerik */}
        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          {/* Sol kolon */}
          <div className="lg:col-span-2 space-y-8">
            {/* Başlık + lokasyon */}
            <header>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {listing.kategori} · {listing.alt_kategori} ·{" "}
                {listing.transaction_type}
              </p>
              <h1 className="mt-2 font-serif text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-foreground">
                {listing.baslik}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-muted-foreground">
                <MapPin size={16} weight="duotone" aria-hidden />
                <span>
                  {listing.il} · {listing.ilce} · {listing.mahalle}
                </span>
              </p>
            </header>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 rounded-2xl bg-card border border-border p-5">
              <Stat icon={Bed} label="Oda" value={listing.oda_sayisi} />
              <Stat
                icon={Bathtub}
                label="Banyo"
                value={listing.banyo_sayisi.toString()}
              />
              <Stat
                icon={Square}
                label="m² (net)"
                value={listing.m2_net.toString()}
              />
            </div>

            {/* Açıklama */}
            <section>
              <h2 className="font-serif text-xl font-medium text-foreground">
                Açıklama
              </h2>
              <p className="mt-3 text-foreground/90 leading-relaxed whitespace-pre-line">
                {listing.aciklama}
              </p>
            </section>

            {/* Özellikler tablosu */}
            <section>
              <h2 className="font-serif text-xl font-medium text-foreground">
                Özellikler
              </h2>
              <dl className="mt-4 grid sm:grid-cols-2 gap-3">
                <Row label="Yapı tipi" value={listing.yapi_tipi} />
                <Row
                  label="Bina yaşı"
                  value={
                    listing.bina_yasi === 0
                      ? "Sıfır bina"
                      : `${listing.bina_yasi} yıl`
                  }
                />
                <Row label="Bulunduğu kat" value={listing.bulundugu_kat} />
                <Row
                  label="Toplam kat"
                  value={listing.toplam_kat.toString()}
                />
                <Row label="Isıtma" value={listing.isitma_tipi} />
                <Row label="Tapu durumu" value={listing.tapu_durumu} />
                <Row
                  label="Krediye uygunluk"
                  value={
                    listing.krediye_uygun
                      ? "Krediye uygun"
                      : "Krediye uygun değil"
                  }
                />
                <Row label="Brüt m²" value={`${listing.m2_brut} m²`} />
              </dl>
            </section>

            {/* Amenities */}
            <section>
              <h2 className="font-serif text-xl font-medium text-foreground">
                Yapı özellikleri
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {listing.balkon && (
                  <Badge variant="secondary">Balkon</Badge>
                )}
                {listing.asansor && (
                  <Badge variant="secondary">Asansör</Badge>
                )}
                {listing.otopark && (
                  <Badge variant="secondary">Otopark</Badge>
                )}
                {listing.bahce && <Badge variant="secondary">Bahçe</Badge>}
                {listing.havuz && <Badge variant="secondary">Havuz</Badge>}
                {listing.guvenlik && (
                  <Badge variant="secondary">Güvenlik</Badge>
                )}
                {listing.esyali && (
                  <Badge variant="secondary">Eşyalı</Badge>
                )}
                {!listing.balkon &&
                  !listing.asansor &&
                  !listing.otopark &&
                  !listing.bahce &&
                  !listing.havuz &&
                  !listing.guvenlik &&
                  !listing.esyali && (
                    <p className="text-sm text-muted-foreground">
                      Belirtilmemiş.
                    </p>
                  )}
              </div>
            </section>

            {/* Konum */}
            <section>
              <h2 className="font-serif text-xl font-medium text-foreground">
                Konum
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {listing.konum_gizle
                  ? `${listing.mahalle}, ${listing.ilce}, ${listing.il} (yaklaşık konum)`
                  : `${listing.mahalle}, ${listing.ilce}, ${listing.il}`}
              </p>
              <div
                className={cn(
                  "mt-3 rounded-2xl overflow-hidden bg-muted",
                  "h-64 sm:h-80 flex items-center justify-center text-muted-foreground",
                )}
                role="img"
                aria-label="Harita placeholder"
              >
                <MapPin size={48} weight="duotone" aria-hidden />
                <span className="ml-2 text-sm">Mock harita placeholder</span>
              </div>
            </section>
          </div>

          {/* Sağ kolon — sticky CTA card */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-4 rounded-2xl bg-card border border-border p-5 sm:p-6">
              {/* Fiyat */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Fiyat
                </p>
                <p className="mt-1 font-serif text-3xl sm:text-4xl font-light tracking-tight text-foreground">
                  {formatPrice(listing.fiyat, listing.para_birimi)}
                  {isRental && (
                    <span className="text-base text-muted-foreground">
                      {" "}
                      /ay
                    </span>
                  )}
                </p>
              </div>

              <hr className="border-border" />

              {/* Sahip */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Sahip
                </p>
                <p className="mt-1 text-foreground font-medium">
                  {listing.sahip_ad}
                </p>
                <p className="text-sm text-muted-foreground">
                  {listing.sahip_tipi}
                </p>
              </div>

              <hr className="border-border" />

              {/* CTA buton'ları */}
              <div className="space-y-2">
                <Button className="w-full" size="lg">
                  <Envelope
                    size={18}
                    weight="duotone"
                    aria-hidden
                    className="mr-2"
                  />
                  Mesaj At
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  <Phone
                    size={18}
                    weight="duotone"
                    aria-hidden
                    className="mr-2"
                  />
                  Telefon ile Ara
                </Button>
              </div>

              {/* Stats */}
              <div className="flex justify-around text-xs sm:text-sm text-muted-foreground border-t border-border pt-3">
                <span>{listing.goruntulenme} görüntülenme</span>
                <span>{listing.favori_sayisi} favori</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Benzer ilanlar */}
        {similar.length > 0 && (
          <section className="mt-12 sm:mt-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
              Benzer ilanlar
            </h2>
            <div className="mt-4 sm:mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((l: Listing) => (
                <ListingCard key={l.ilan_id} listing={l} />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Mobile sticky bottom bar */}
      <div
        className={cn(
          "lg:hidden fixed bottom-0 inset-x-0 z-40",
          "bg-card/95 backdrop-blur-md border-t border-border",
          "p-3 flex gap-2 shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.08)]",
        )}
      >
        <Button
          variant="outline"
          size="lg"
          className="flex-1 min-h-[44px]"
          aria-label="Telefon ile ara"
        >
          <Phone size={20} weight="duotone" aria-hidden />
        </Button>
        <Button
          size="lg"
          className="flex-[2] min-h-[44px]"
          aria-label="Mesaj at"
        >
          <Envelope
            size={18}
            weight="duotone"
            aria-hidden
            className="mr-2"
          />
          Mesaj At
        </Button>
      </div>

      {/* Lightbox */}
      {lightboxOpen && photoCount > 0 && (
        <div
          className={cn(
            "fixed inset-0 z-[70] bg-foreground/85 backdrop-blur-sm",
            "flex items-center justify-center p-4",
          )}
          role="dialog"
          aria-modal="true"
          aria-label={`${listing.baslik} fotoğraf görüntüleyici`}
          onClick={closeLightbox}
        >
          {/* Kapat */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Kapat"
            className={cn(
              "absolute top-4 right-4 inline-flex min-h-[44px] min-w-[44px]",
              "items-center justify-center rounded-full",
              "bg-card/20 text-background hover:bg-card/30 transition",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-background/60",
            )}
          >
            <X size={24} aria-hidden />
          </button>

          {/* Önceki */}
          {photoCount > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              aria-label="Önceki fotoğraf"
              className={cn(
                "absolute left-4 inline-flex min-h-[44px] min-w-[44px]",
                "items-center justify-center rounded-full",
                "bg-card/20 text-background hover:bg-card/30 transition",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-background/60",
              )}
            >
              <ArrowLeft size={24} aria-hidden />
            </button>
          )}

          {/* Foto */}
          <img
            src={photos[activePhotoIdx]}
            alt={`${listing.baslik} — fotoğraf ${activePhotoIdx + 1} / ${photoCount}`}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Sonraki */}
          {photoCount > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              aria-label="Sonraki fotoğraf"
              className={cn(
                "absolute right-4 inline-flex min-h-[44px] min-w-[44px]",
                "items-center justify-center rounded-full",
                "bg-card/20 text-background hover:bg-card/30 transition",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-background/60",
              )}
            >
              <ArrowRight size={24} aria-hidden />
            </button>
          )}

          {/* Sayaç */}
          <div
            className={cn(
              "absolute bottom-6 left-1/2 -translate-x-1/2",
              "font-mono text-xs uppercase tracking-[0.16em] text-background",
              "bg-foreground/40 px-3 py-1.5 rounded-full",
            )}
          >
            {activePhotoIdx + 1} / {photoCount}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
