/**
 * /uye/ilanlarim — Üyenin tüm ilanları (M01).
 *
 * - Tab navigation: Aktif | Taslak | Pasif | Süresi Doldu | Tümü
 * - Mobile: kart liste; Desktop (lg+): tablo
 * - Pagination: 10 / sayfa
 * - Filter: durum (zaten tab) + tarih aralığı (mobilde drawer, desktop yan)
 * - Mock: MOCK_LISTINGS.slice(0, 8) → kullanıcının ilanları
 */
import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import {
  Calendar,
  DotsThreeVertical,
  Eye,
  Funnel,
  PencilSimple,
  Plus,
  TrashSimple,
  X,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  listingToSlug,
  MOCK_LISTINGS,
} from "~/modules/listings/lib/mock";
import type {
  Listing,
  ListingDurum,
  ParaBirimi,
} from "~/modules/listings/lib/types";

export const meta: MetaFunction = () => [
  { title: "İlanlarım — Arsam" },
  {
    name: "description",
    content: "Üye paneli: tüm ilanlarınızı yönetin.",
  },
];

type TabKey = "Aktif" | "Taslak" | "Pasif" | "Süresi Doldu" | "Tümü";

const TABS: { key: TabKey; label: string; durum?: ListingDurum }[] = [
  { key: "Aktif", label: "Aktif", durum: "Yayında" },
  { key: "Taslak", label: "Taslak", durum: "Taslak" },
  { key: "Pasif", label: "Pasif", durum: "Pasif" },
  { key: "Süresi Doldu", label: "Süresi Doldu", durum: "Süresi Doldu" },
  { key: "Tümü", label: "Tümü" },
];

const PAGE_SIZE = 10;

function formatPrice(fiyat: number, paraBirimi: ParaBirimi): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: paraBirimi,
    maximumFractionDigits: 0,
  }).format(fiyat);
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

function statusVariant(
  durum: ListingDurum,
): "default" | "secondary" | "outline" | "ghost" {
  switch (durum) {
    case "Yayında":
      return "default";
    case "Taslak":
      return "outline";
    case "Pasif":
      return "secondary";
    case "Süresi Doldu":
      return "ghost";
  }
}

// İlk 8 ilan kullanıcının ilanları sayılır.
const USER_LISTINGS: Listing[] = MOCK_LISTINGS.slice(0, 8).map((l, i) => {
  // İlk 8'in durumlarını çeşitlendir, mock veri zenginleşsin.
  const durumlar: ListingDurum[] = [
    "Yayında",
    "Yayında",
    "Yayında",
    "Taslak",
    "Pasif",
    "Süresi Doldu",
    "Yayında",
    "Taslak",
  ];
  return { ...l, durum: durumlar[i] ?? l.durum };
});

export default function UyeIlanlarimRoute() {
  const [activeTab, setActiveTab] = useState<TabKey>("Aktif");
  const [page, setPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const counts = useMemo(() => {
    const c = { aktif: 0, taslak: 0, pasif: 0, suresi: 0 };
    USER_LISTINGS.forEach((l) => {
      if (l.durum === "Yayında") c.aktif++;
      else if (l.durum === "Taslak") c.taslak++;
      else if (l.durum === "Pasif") c.pasif++;
      else if (l.durum === "Süresi Doldu") c.suresi++;
    });
    return c;
  }, []);

  const filteredByTab = useMemo(() => {
    const tab = TABS.find((t) => t.key === activeTab);
    let list = USER_LISTINGS;
    if (tab?.durum) list = list.filter((l) => l.durum === tab.durum);
    if (dateFrom) {
      const from = new Date(dateFrom).getTime();
      list = list.filter((l) => new Date(l.yayin_tarihi).getTime() >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime();
      list = list.filter((l) => new Date(l.yayin_tarihi).getTime() <= to);
    }
    return list;
  }, [activeTab, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filteredByTab.length / PAGE_SIZE));
  const pageStart = (page - 1) * PAGE_SIZE;
  const pageItems = filteredByTab.slice(pageStart, pageStart + PAGE_SIZE);

  const handleTabChange = (k: TabKey) => {
    setActiveTab(k);
    setPage(1);
    setOpenMenuId(null);
  };

  const clearFilters = () => {
    setDateFrom("");
    setDateTo("");
    setPage(1);
  };

  const handleAction = (action: string, id: string) => {
    setOpenMenuId(null);
    // Mock: backend yok
    alert(`Aksiyon: ${action} → ${id}`);
  };

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Üye paneli
          </p>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
                İlanlarım
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {counts.aktif} aktif · {counts.taslak} taslak · {counts.pasif}{" "}
                pasif · {counts.suresi} süresi doldu
              </p>
            </div>
            <Button asChild size="lg" className="sm:w-auto w-full">
              <Link to="/uye/ilan/yeni">
                <Plus size={18} className="mr-2" aria-hidden="true" />
                Yeni ilan ekle
              </Link>
            </Button>
          </div>
        </header>

        {/* Tab navigation */}
        <div className="mb-6 border-b border-border overflow-x-auto">
          <nav
            className="flex gap-1 min-w-max"
            role="tablist"
            aria-label="İlan durumu"
          >
            {TABS.map((t) => {
              const isActive = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(t.key)}
                  className={cn(
                    "min-h-[44px] px-4 py-2 text-sm font-medium transition-colors",
                    "border-b-2 -mb-px",
                    isActive
                      ? "border-foreground text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Filter — desktop yan panel */}
          <aside className="hidden lg:block lg:w-64 flex-shrink-0">
            <div className="sticky top-20 rounded-2xl border border-border bg-card p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-foreground">
                  Filtreler
                </h2>
                {(dateFrom || dateTo) && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs text-muted-foreground hover:text-foreground underline"
                  >
                    Temizle
                  </button>
                )}
              </div>
              <DateRangeFields
                dateFrom={dateFrom}
                dateTo={dateTo}
                onChangeFrom={setDateFrom}
                onChangeTo={setDateTo}
              />
            </div>
          </aside>

          {/* Mobile filter button */}
          <div className="lg:hidden flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              className="min-h-[44px]"
              onClick={() => setFilterOpen(true)}
            >
              <Funnel size={16} className="mr-2" aria-hidden="true" />
              Filtreler
              {(dateFrom || dateTo) && (
                <Badge variant="default" className="ml-2">
                  Aktif
                </Badge>
              )}
            </Button>
            <span className="text-xs text-muted-foreground">
              {filteredByTab.length} ilan
            </span>
          </div>

          {/* List area */}
          <section className="flex-1 min-w-0">
            {pageItems.length === 0 ? (
              <EmptyState />
            ) : (
              <>
                {/* Mobile: kart liste */}
                <ul className="lg:hidden flex flex-col gap-3">
                  {pageItems.map((l) => (
                    <MobileListingRow
                      key={l.ilan_id}
                      listing={l}
                      menuOpen={openMenuId === l.ilan_id}
                      onToggleMenu={() =>
                        setOpenMenuId((p) =>
                          p === l.ilan_id ? null : l.ilan_id,
                        )
                      }
                      onAction={handleAction}
                    />
                  ))}
                </ul>

                {/* Desktop: tablo */}
                <div className="hidden lg:block rounded-2xl border border-border bg-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/40 text-left">
                      <tr>
                        <th className="px-4 py-3 font-medium text-foreground">
                          İlan
                        </th>
                        <th className="px-4 py-3 font-medium text-foreground">
                          Fiyat
                        </th>
                        <th className="px-4 py-3 font-medium text-foreground">
                          Durum
                        </th>
                        <th className="px-4 py-3 font-medium text-foreground">
                          Görüntülenme
                        </th>
                        <th className="px-4 py-3 font-medium text-foreground">
                          Tarih
                        </th>
                        <th className="px-4 py-3 font-medium text-foreground text-right">
                          Aksiyon
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageItems.map((l) => (
                        <DesktopListingRow
                          key={l.ilan_id}
                          listing={l}
                          onAction={handleAction}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Sayfa {page} / {totalPages}
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={page === 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                      >
                        Önceki
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={page === totalPages}
                        onClick={() =>
                          setPage((p) => Math.min(totalPages, p + 1))
                        }
                      >
                        Sonraki
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        {/* Mobile filter drawer */}
        {filterOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
          >
            <div
              className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
              onClick={() => setFilterOpen(false)}
            />
            <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-2xl bg-card p-5 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-xl text-foreground">
                  Filtreler
                </h2>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-border"
                  aria-label="Kapat"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <DateRangeFields
                dateFrom={dateFrom}
                dateTo={dateTo}
                onChangeFrom={setDateFrom}
                onChangeTo={setDateTo}
              />
              <div className="mt-6 flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 min-h-[44px]"
                  onClick={() => {
                    clearFilters();
                    setFilterOpen(false);
                  }}
                >
                  Temizle
                </Button>
                <Button
                  className="flex-1 min-h-[44px]"
                  onClick={() => setFilterOpen(false)}
                >
                  Uygula
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

interface DateRangeFieldsProps {
  dateFrom: string;
  dateTo: string;
  onChangeFrom: (v: string) => void;
  onChangeTo: (v: string) => void;
}

function DateRangeFields({
  dateFrom,
  dateTo,
  onChangeFrom,
  onChangeTo,
}: DateRangeFieldsProps) {
  return (
    <div className="space-y-3">
      <label className="block text-xs text-muted-foreground">
        Yayın tarihi (başlangıç)
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => onChangeFrom(e.target.value)}
          className="mt-1 w-full min-h-[44px] rounded-xl border border-border bg-background px-3 text-sm text-foreground"
        />
      </label>
      <label className="block text-xs text-muted-foreground">
        Yayın tarihi (bitiş)
        <input
          type="date"
          value={dateTo}
          onChange={(e) => onChangeTo(e.target.value)}
          className="mt-1 w-full min-h-[44px] rounded-xl border border-border bg-background px-3 text-sm text-foreground"
        />
      </label>
    </div>
  );
}

interface RowProps {
  listing: Listing;
  onAction: (action: string, id: string) => void;
}

function DesktopListingRow({ listing, onAction }: RowProps) {
  const slug = listingToSlug(listing);
  const cover = listing.fotograflar[0];
  return (
    <tr className="border-t border-border hover:bg-muted/30 transition-colors">
      <td className="px-4 py-3">
        <Link
          to={`/ilan/${slug}`}
          className="flex items-center gap-3 min-w-0 hover:underline"
        >
          <div className="h-14 w-20 flex-shrink-0 rounded-lg bg-muted overflow-hidden">
            {cover && (
              <img
                src={cover}
                alt={listing.baslik}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground line-clamp-1">
              {listing.baslik}
            </p>
            <p className="text-xs text-muted-foreground">
              {listing.il} · {listing.ilce}
            </p>
          </div>
        </Link>
      </td>
      <td className="px-4 py-3 font-serif text-base text-foreground">
        {formatPrice(listing.fiyat, listing.para_birimi)}
      </td>
      <td className="px-4 py-3">
        <Badge variant={statusVariant(listing.durum)}>{listing.durum}</Badge>
      </td>
      <td className="px-4 py-3 text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Eye size={14} aria-hidden="true" />
          {listing.goruntulenme.toLocaleString("tr-TR")}
        </span>
      </td>
      <td className="px-4 py-3 text-muted-foreground">
        {formatDate(listing.yayin_tarihi)}
      </td>
      <td className="px-4 py-3 text-right">
        <div className="inline-flex gap-1.5">
          <Button asChild variant="outline" size="sm">
            <Link to={`/uye/ilan/${listing.ilan_id}/duzenle`}>
              <PencilSimple size={14} className="mr-1" aria-hidden="true" />
              Düzenle
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAction("Yenile", listing.ilan_id)}
          >
            Yenile
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAction("Pasif et", listing.ilan_id)}
          >
            Pasif
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAction("Sil", listing.ilan_id)}
            aria-label="Sil"
          >
            <TrashSimple size={14} aria-hidden="true" />
          </Button>
        </div>
      </td>
    </tr>
  );
}

interface MobileRowProps extends RowProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
}

function MobileListingRow({
  listing,
  menuOpen,
  onToggleMenu,
  onAction,
}: MobileRowProps) {
  const slug = listingToSlug(listing);
  const cover = listing.fotograflar[0];
  return (
    <li className="relative rounded-2xl border border-border bg-card overflow-hidden">
      <Link to={`/ilan/${slug}`} className="flex gap-3 p-3">
        <div className="h-24 w-28 flex-shrink-0 rounded-xl bg-muted overflow-hidden">
          {cover && (
            <img
              src={cover}
              alt={listing.baslik}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="min-w-0 flex-1 pr-10">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-light text-foreground">
              {formatPrice(listing.fiyat, listing.para_birimi)}
            </span>
          </div>
          <p className="mt-0.5 text-sm font-medium text-foreground line-clamp-2">
            {listing.baslik}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant={statusVariant(listing.durum)}>
              {listing.durum}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Eye size={12} aria-hidden="true" />
              {listing.goruntulenme.toLocaleString("tr-TR")}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar size={12} aria-hidden="true" />
              {formatDate(listing.yayin_tarihi)}
            </span>
          </div>
        </div>
      </Link>

      {/* 3-nokta menü */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          onToggleMenu();
        }}
        aria-label="İlan aksiyonları"
        aria-expanded={menuOpen}
        className="absolute right-2 top-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-card/80 border border-border"
      >
        <DotsThreeVertical size={18} aria-hidden="true" />
      </button>

      {menuOpen && (
        <div className="absolute right-2 top-14 z-10 w-48 rounded-xl border border-border bg-card shadow-lg overflow-hidden">
          <Link
            to={`/uye/ilan/${listing.ilan_id}/duzenle`}
            className="block min-h-[44px] px-4 py-2 text-sm text-foreground hover:bg-muted/60 flex items-center gap-2"
          >
            <PencilSimple size={14} aria-hidden="true" />
            Düzenle
          </Link>
          <button
            type="button"
            className="block w-full min-h-[44px] px-4 py-2 text-left text-sm text-foreground hover:bg-muted/60"
            onClick={() => onAction("Yenile", listing.ilan_id)}
          >
            Yenile
          </button>
          <button
            type="button"
            className="block w-full min-h-[44px] px-4 py-2 text-left text-sm text-foreground hover:bg-muted/60"
            onClick={() => onAction("Pasif et", listing.ilan_id)}
          >
            Pasif et
          </button>
          <button
            type="button"
            className="block w-full min-h-[44px] px-4 py-2 text-left text-sm text-foreground hover:bg-muted/60 border-t border-border"
            onClick={() => onAction("Sil", listing.ilan_id)}
          >
            Sil
          </button>
        </div>
      )}
    </li>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card/50 p-10 text-center">
      <p className="font-serif text-xl text-foreground">Henüz ilan yok</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Hemen yeni ilan ekle.
      </p>
      <Button asChild className="mt-6">
        <Link to="/uye/ilan/yeni">
          <Plus size={16} className="mr-2" aria-hidden="true" />
          Yeni ilan ekle
        </Link>
      </Button>
    </div>
  );
}
