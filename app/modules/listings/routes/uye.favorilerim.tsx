/**
 * /uye/favorilerim — Favori ilanlar (M01).
 *
 * - Mock: MOCK_LISTINGS.slice(10, 20) → kullanıcının favorileri.
 * - ListingCard `onFavoriteToggle` prop ile kalp toggle (mock — sadece state'ten çıkarır).
 * - Grid: 1 / sm:2 / lg:3 / xl:4 kolon.
 */
import { useState } from "react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { Heart } from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";

import ListingCard from "~/modules/listings/components/ListingCard";
import { MOCK_LISTINGS } from "~/modules/listings/lib/mock";
import type { Listing } from "~/modules/listings/lib/types";

export const meta: MetaFunction = () => [
  { title: "Favorilerim — Arsam" },
  {
    name: "description",
    content: "Üye paneli: kayıtlı favori ilanlarınız.",
  },
];

const INITIAL_FAVORITES: Listing[] = MOCK_LISTINGS.slice(10, 20);

export default function UyeFavorilerimRoute() {
  const [favorites, setFavorites] = useState<Listing[]>(INITIAL_FAVORITES);

  const handleToggle = (ilan_id: string) => {
    setFavorites((prev) => prev.filter((l) => l.ilan_id !== ilan_id));
  };

  const handleClearAll = () => {
    if (favorites.length === 0) return;
    if (
      window.confirm(
        "Tüm favorileri kaldırmak istediğinizden emin misiniz?",
      )
    ) {
      setFavorites([]);
    }
  };

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Üye paneli
          </p>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
                Favorilerim
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {favorites.length} kayıtlı ilan
              </p>
            </div>
            {favorites.length > 0 && (
              <Button
                variant="outline"
                size="lg"
                className="min-h-[44px] sm:w-auto w-full"
                onClick={handleClearAll}
              >
                Tümünü temizle
              </Button>
            )}
          </div>
        </header>

        {favorites.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {favorites.map((listing) => (
              <li key={listing.ilan_id}>
                <ListingCard
                  listing={listing}
                  onFavoriteToggle={handleToggle}
                  isFavorite
                />
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card/50 p-10 sm:p-16 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-muted text-foreground">
        <Heart size={28} aria-hidden="true" />
      </span>
      <p className="mt-5 font-serif text-xl text-foreground">
        Henüz favori yok
      </p>
      <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
        İlan listesinde kalp ikonuna basarak ilanları buraya ekleyebilirsiniz.
      </p>
      <Button asChild className="mt-6">
        <Link to="/ilan">İlan listesine git</Link>
      </Button>
    </div>
  );
}
