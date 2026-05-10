/**
 * /profil/:username — Public kullanıcı profili (M03).
 *
 * URL'den username alınır, mock'ta aranır. Yoksa basit 404 ekranı.
 * Header: avatar + ad + hesap tipi + KYC rozet + üyelik tarihi.
 * Stats: aktif ilan, toplam görüntülenme, üyelik puanı.
 * Listings grid: kullanıcının `sahip_ad` ile eşleşen ilanları
 * (`MOCK_LISTINGS.filter(...)`).
 */
import type { MetaFunction } from "react-router";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  Buildings,
  Briefcase,
  ChatCircleDots,
  Eye,
  House,
  ShieldCheck,
  Star,
  User as UserIcon,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import ListingCard from "~/modules/listings/components/ListingCard";
import { MOCK_LISTINGS } from "~/modules/listings/lib/mock";
import {
  getUserByUsername,
  kycStatusMeta,
  userListingNames,
} from "~/modules/identity/lib/mock";
import type { User } from "~/modules/identity/lib/types";

export const meta: MetaFunction = ({ params }) => {
  const username = (params as { username?: string })?.username ?? "kullanıcı";
  return [
    { title: `${username} — Profil · Arsam` },
    {
      name: "description",
      content: `${username} kullanıcısının Arsam profili ve aktif ilanları.`,
    },
  ];
};

function formatDateTR(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

function formatNumberTR(n: number): string {
  return new Intl.NumberFormat("tr-TR").format(n);
}

function HesapTipiIcon({ tip }: { tip: User["hesap_tipi"] }) {
  if (tip === "Kurumsal") {
    return <Buildings size={16} weight="duotone" aria-hidden="true" />;
  }
  if (tip === "Emlak Danışmanı") {
    return <Briefcase size={16} weight="duotone" aria-hidden="true" />;
  }
  return <UserIcon size={16} weight="duotone" aria-hidden="true" />;
}

export default function ProfilRoute() {
  const { username = "" } = useParams<{ username: string }>();
  const user = getUserByUsername(username);

  if (!user) {
    return (
      <>
        <Header />
        <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="mx-auto max-w-md text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              404 · Profil yok
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-light tracking-tight text-foreground">
              Bu kullanıcı bulunamadı
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              <code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
                /{username}
              </code>{" "}
              adresinde aktif bir profil yok. Yazımı kontrol et veya ilanlara dön.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
              <Button asChild variant="outline" className="min-h-[44px]">
                <Link to="/ilan">
                  <ArrowLeft size={16} weight="bold" className="mr-2" />
                  İlanlara dön
                </Link>
              </Button>
              <Button asChild className="min-h-[44px]">
                <Link to="/kaydol">Hesap aç</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const isimVaryasyonlari = userListingNames(user);
  const userListings = MOCK_LISTINGS.filter((l) =>
    isimVaryasyonlari.includes(l.sahip_ad),
  );
  const aktifSayi = userListings.length;
  const toplamGoruntulenme = userListings.reduce(
    (s, l) => s + l.goruntulenme,
    0,
  );

  const kycMeta = kycStatusMeta(user.kyc_durumu);
  const kycOnaylandi = user.kyc_durumu === "Onaylandı";

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Identity · Profil
          </p>
          <h1 className="sr-only">{user.ad} {user.soyad} profili</h1>
        </header>

        {/* Profil header kartı */}
        <section className="rounded-2xl border border-border bg-card shadow-sm p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <div className="flex-shrink-0 self-center sm:self-start">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={`${user.ad} ${user.soyad} avatar`}
                  className="h-20 w-20 sm:h-24 sm:w-24 rounded-full object-cover border border-border"
                />
              ) : (
                <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <UserIcon size={36} weight="duotone" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
                  {user.ad} {user.soyad}
                </h2>
                {kycOnaylandi && (
                  <Badge variant="default" className="gap-1">
                    <ShieldCheck size={12} weight="bold" aria-hidden="true" />
                    Onaylı
                  </Badge>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <HesapTipiIcon tip={user.hesap_tipi} />
                  {user.hesap_tipi}
                </span>
                {user.sirket_adi && (
                  <span className="text-foreground">{user.sirket_adi}</span>
                )}
                {user.ofis_adi && (
                  <span className="text-foreground">{user.ofis_adi}</span>
                )}
                <span aria-hidden="true">·</span>
                <span>Üyelik: {formatDateTR(user.uyelik_tarihi)}</span>
              </div>

              {user.biyografi && (
                <p className="mt-3 text-sm sm:text-base text-foreground leading-relaxed">
                  {user.biyografi}
                </p>
              )}

              {!kycOnaylandi && (
                <p className="mt-3 text-xs text-muted-foreground inline-flex items-center gap-1.5 rounded-lg bg-muted/60 px-2.5 py-1.5">
                  <ShieldCheck size={12} weight="duotone" aria-hidden="true" />
                  KYC durumu: {user.kyc_durumu}
                </p>
              )}
            </div>

            <div className="sm:ml-auto sm:self-start flex-shrink-0">
              <Button className="w-full sm:w-auto min-h-[44px] gap-2">
                <ChatCircleDots size={16} weight="bold" />
                Mesaj at
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4 border-t border-border pt-5">
            <Stat
              icon={<House size={18} weight="duotone" />}
              label="Aktif ilan"
              value={formatNumberTR(aktifSayi)}
            />
            <Stat
              icon={<Eye size={18} weight="duotone" />}
              label="Toplam görüntülenme"
              value={formatNumberTR(toplamGoruntulenme || user.toplam_goruntulenme)}
            />
            <Stat
              icon={<Star size={18} weight="duotone" />}
              label="Üyelik puanı"
              value={user.uyelik_puani.toFixed(1)}
              suffix="/ 5"
            />
          </div>
        </section>

        {/* Aktif ilanlar */}
        <section className="mt-10">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Portföy
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-light tracking-tight text-foreground">
                Aktif ilanlar
              </h2>
            </div>
            <span className="text-sm text-muted-foreground">
              {aktifSayi} sonuç
            </span>
          </div>

          {userListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {userListings.map((l) => (
                <ListingCard key={l.ilan_id} listing={l} variant="grid" />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center">
              <p className="text-sm text-muted-foreground">
                Bu kullanıcının şu anda yayında ilanı yok.
              </p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

function Stat({
  icon,
  label,
  value,
  suffix,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl bg-muted/40 px-3 py-3 sm:px-4 sm:py-4",
        "flex flex-col gap-1",
      )}
    >
      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
          {label}
        </span>
      </span>
      <span className="font-serif text-xl sm:text-2xl font-light tracking-tight text-foreground">
        {value}
        {suffix && (
          <span className="ml-1 text-sm text-muted-foreground font-sans">
            {suffix}
          </span>
        )}
      </span>
    </div>
  );
}
