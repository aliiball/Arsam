/**
 * /uye/kayitli-aramalar — Kayıtlı aramalar listesi (M15).
 *
 * 5 mock arama → filter özet + bildirim sıklığı toggle + yeni sonuç badge +
 * "Sonuçları gör" / 3-nokta menü (Sil, Bildirim ayarları). Empty state.
 */
import { useEffect, useRef, useState } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  ArrowRight,
  Bell,
  BellSlash,
  CalendarBlank,
  Clock,
  DotsThreeVertical,
  MagnifyingGlass,
  Plus,
  TrashSimple,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { cn } from "~/shared/lib/utils";

import { MOCK_SAVED_SEARCHES } from "~/modules/analytics/lib/mock";
import type {
  NotificationFreq,
  SavedSearch,
} from "~/modules/analytics/lib/types";

export const meta: MetaFunction = () => [
  { title: "Kayıtlı Aramalarım — Arsam" },
  {
    name: "description",
    content:
      "Kaydettiğin aramaların listesi. Yeni ilan alanlarına anlık bildirim al.",
  },
];

const FREQUENCIES: NotificationFreq[] = [
  "Anlık",
  "Günlük",
  "Haftalık",
  "Kapalı",
];

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

interface SearchCardProps {
  search: SavedSearch;
  onFrequencyChange: (id: string, freq: NotificationFreq) => void;
  onDelete: (id: string) => void;
}

function SearchCard({
  search,
  onFrequencyChange,
  onDelete,
}: SearchCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const isNotifOn = search.notification_freq !== "Kapalı";

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground">
              {search.name}
            </h3>
            {search.new_results_count > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent text-accent-foreground px-2.5 py-1 text-xs font-mono uppercase tracking-[0.16em]">
                Bu hafta {search.new_results_count} yeni
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {search.filter_summary}
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarBlank size={12} aria-hidden="true" />
            {formatDate(search.created_at)} tarihinde kaydedildi
          </p>
        </div>

        {/* 3-nokta menü */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Arama menüsü"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/60 transition min-h-[44px] min-w-[44px]"
          >
            <DotsThreeVertical size={20} weight="bold" aria-hidden="true" />
          </button>
          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-12 z-10 w-56 rounded-2xl border border-border bg-card shadow-lg py-2"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  alert("Bildirim ayarları (mock)");
                }}
                className="w-full px-4 py-2.5 text-left text-sm text-foreground hover:bg-muted/60 inline-flex items-center gap-2 min-h-[44px]"
              >
                <Bell size={14} aria-hidden="true" />
                Bildirim ayarları
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  if (
                    typeof window !== "undefined" &&
                    window.confirm(
                      `"${search.name}" aramasını silmek istediğine emin misin?`,
                    )
                  ) {
                    onDelete(search.search_id);
                  }
                }}
                className="w-full px-4 py-2.5 text-left text-sm text-foreground hover:bg-muted/60 inline-flex items-center gap-2 min-h-[44px]"
              >
                <TrashSimple size={14} aria-hidden="true" />
                Aramayı sil
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bildirim sıklığı toggle */}
      <div className="mt-5 pt-5 border-t border-border">
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground inline-flex items-center gap-1.5">
            {isNotifOn ? (
              <Bell size={12} aria-hidden="true" />
            ) : (
              <BellSlash size={12} aria-hidden="true" />
            )}
            Bildirim sıklığı
          </span>
        </div>
        <div
          role="radiogroup"
          aria-label="Bildirim sıklığı"
          className="flex flex-wrap gap-2"
        >
          {FREQUENCIES.map((freq) => {
            const active = search.notification_freq === freq;
            return (
              <button
                key={freq}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() =>
                  onFrequencyChange(search.search_id, freq)
                }
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition min-h-[40px]",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  active
                    ? "bg-foreground text-background"
                    : "bg-card border border-border text-foreground hover:bg-muted/60",
                )}
              >
                {freq}
              </button>
            );
          })}
        </div>
      </div>

      {/* Aksiyon */}
      <div className="mt-5 flex items-center justify-between gap-3 flex-wrap">
        <Link
          to={search.url}
          className="inline-flex items-center gap-1.5 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
        >
          Sonuçları gör
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
          <Clock size={12} aria-hidden="true" />
          {isNotifOn
            ? `${search.notification_freq.toLocaleLowerCase("tr")} bildirim aktif`
            : "bildirim kapalı"}
        </span>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-muted/20 p-10 sm:p-14 text-center">
      <span
        aria-hidden="true"
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-card border border-border text-muted-foreground"
      >
        <MagnifyingGlass size={24} weight="duotone" />
      </span>
      <h2 className="mt-4 font-serif text-xl sm:text-2xl font-medium text-foreground">
        Henüz kayıtlı arama yok
      </h2>
      <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
        İlan listesinde filtreleri ayarla ve "Aramayı kaydet" butonuna tıkla.
        Yeni ilanlar geldiğinde sana bildirim atalım.
      </p>
      <Link
        to="/ilan"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
      >
        <Plus size={16} aria-hidden="true" />
        Yeni arama oluştur
      </Link>
    </div>
  );
}

export default function KayitliAramalarRoute() {
  const [searches, setSearches] = useState<SavedSearch[]>(MOCK_SAVED_SEARCHES);

  const handleFrequencyChange = (id: string, freq: NotificationFreq) => {
    setSearches((prev) =>
      prev.map((s) =>
        s.search_id === id ? { ...s, notification_freq: freq } : s,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setSearches((prev) => prev.filter((s) => s.search_id !== id));
  };

  const totalNewThisWeek = searches.reduce(
    (sum, s) => sum + s.new_results_count,
    0,
  );

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page header */}
        <header className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Analytics · M15
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-foreground">
              Kayıtlı Aramalarım
            </h1>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-xl">
              Yeni ilan alanlarına anlık bildirim al. Aramalarını burada
              yönet, sıklığı değiştir veya kaldır.
            </p>
          </div>
          <Link
            to="/ilan"
            className="inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
          >
            <Plus size={16} aria-hidden="true" />
            Yeni arama oluştur
          </Link>
        </header>

        {/* Stats banner */}
        {searches.length > 0 && (
          <div className="mb-6 sm:mb-8 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Toplam arama
              </p>
              <p className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground tabular-nums">
                {searches.length}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Bu haftaki yeni
              </p>
              <p className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground tabular-nums">
                {totalNewThisWeek}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 col-span-2 sm:col-span-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Bildirim açık
              </p>
              <p className="mt-2 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground tabular-nums">
                {
                  searches.filter((s) => s.notification_freq !== "Kapalı")
                    .length
                }
                <span className="text-base text-muted-foreground"> / {searches.length}</span>
              </p>
            </div>
          </div>
        )}

        {/* Liste */}
        <section aria-labelledby="searches-heading">
          <h2 id="searches-heading" className="sr-only">
            Kayıtlı aramalar
          </h2>
          {searches.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid gap-4 sm:gap-5">
              {searches.map((s) => (
                <SearchCard
                  key={s.search_id}
                  search={s}
                  onFrequencyChange={handleFrequencyChange}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>

        {/* Yardım kartı */}
        {searches.length > 0 && (
          <section
            aria-labelledby="help-heading"
            className="mt-10 sm:mt-12 rounded-2xl border border-dashed border-border bg-muted/20 p-6 sm:p-8"
          >
            <h2
              id="help-heading"
              className="font-serif text-lg sm:text-xl font-medium text-foreground"
            >
              Aramayı nasıl kaydederim?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              İlan listesi sayfasında filtreleri ayarladıktan sonra üst kısımda
              görünen "Aramayı kaydet" butonuna tıklayın. Aramanıza isim verin
              ve bildirim sıklığını seçin. Yeni eşleşen ilanlar geldiğinde
              seçtiğiniz sıklıkta bildirim alacaksınız.
            </p>
            <div className="mt-4">
              <Link
                to="/ilan"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
              >
                İlan listesine git →
              </Link>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
