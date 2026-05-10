/**
 * /uye/hesabim — Hesap ayarları (M03).
 *
 * Sticky sol nav (md+ ekran), mobilde üstte yatay tab.
 * 4 sekme: Hesap, Profil, Bildirim Tercihleri, Güvenlik.
 * Her bölüm kendi mock submit'ini yapar (preventDefault + console + alert).
 */
import { useState, type FormEvent } from "react";
import type { MetaFunction } from "react-router";
import {
  Bell,
  Camera,
  CheckCircle,
  IdentificationBadge,
  ShieldCheck,
  SignOut,
  Trash,
  UserGear,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import { getCurrentUser } from "~/modules/identity/lib/mock";

type SekmeKey = "hesap" | "profil" | "bildirim" | "guvenlik";

const SEKMELER: { key: SekmeKey; label: string; icon: typeof UserGear }[] = [
  { key: "hesap", label: "Hesap", icon: UserGear },
  { key: "profil", label: "Profil", icon: IdentificationBadge },
  { key: "bildirim", label: "Bildirimler", icon: Bell },
  { key: "guvenlik", label: "Güvenlik", icon: ShieldCheck },
];

export const meta: MetaFunction = () => [
  { title: "Hesabım — Arsam" },
  {
    name: "description",
    content: "Arsam hesap ayarları: bilgilerini, bildirimlerini ve güvenliğini yönet.",
  },
];

const labelCls =
  "font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground";
const inputCls = cn(
  "w-full min-h-[44px] rounded-xl border border-border bg-background",
  "px-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
);

export default function HesabimRoute() {
  const me = getCurrentUser();
  const [sekme, setSekme] = useState<SekmeKey>("hesap");

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Identity · Üye Paneli
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Hesabım
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {me.ad} {me.soyad} · {me.email}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
          {/* Sol nav (md+) / üst tab (mobil) */}
          <aside className="md:sticky md:top-20 md:self-start">
            {/* Mobil yatay tab */}
            <nav
              aria-label="Hesap ayarları sekmeleri"
              className="md:hidden -mx-4 sm:-mx-6 px-4 sm:px-6 overflow-x-auto"
            >
              <div className="flex gap-2 pb-2 min-w-max">
                {SEKMELER.map(({ key, label, icon: Icon }) => {
                  const active = sekme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSekme(key)}
                      className={cn(
                        "min-h-[44px] inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition",
                        active
                          ? "border-foreground bg-accent text-accent-foreground"
                          : "border-border bg-card text-foreground hover:bg-muted/60",
                      )}
                    >
                      <Icon size={16} weight="duotone" aria-hidden="true" />
                      {label}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Desktop dikey nav */}
            <nav
              aria-label="Hesap ayarları menüsü"
              className="hidden md:flex flex-col gap-1 rounded-2xl border border-border bg-card p-2"
            >
              {SEKMELER.map(({ key, label, icon: Icon }) => {
                const active = sekme === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSekme(key)}
                    className={cn(
                      "min-h-[44px] inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-left transition",
                      active
                        ? "bg-accent text-accent-foreground"
                        : "text-foreground hover:bg-muted/60",
                    )}
                  >
                    <Icon size={18} weight="duotone" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <section className="min-w-0">
            {sekme === "hesap" && <HesapBolum />}
            {sekme === "profil" && <ProfilBolum />}
            {sekme === "bildirim" && <BildirimBolum />}
            {sekme === "guvenlik" && <GuvenlikBolum />}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Bölüm: Hesap                                                                */
/* -------------------------------------------------------------------------- */

function HesapBolum() {
  const me = getCurrentUser();
  const [email, setEmail] = useState(me.email);
  const [telefon, setTelefon] = useState(me.telefon);
  const [eskiSifre, setEskiSifre] = useState("");
  const [yeniSifre, setYeniSifre] = useState("");

  function submitIletisim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("mock iletisim güncelleme", { email, telefon });
    alert("İletişim bilgilerin güncellendi (mock).");
  }
  function submitSifre(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (yeniSifre.length < 8) {
      alert("Yeni şifre en az 8 karakter olmalı.");
      return;
    }
    console.log("mock şifre değişikliği");
    setEskiSifre("");
    setYeniSifre("");
    alert("Şifren güncellendi (mock).");
  }
  function hesapSil() {
    if (
      confirm(
        "Hesabını kalıcı olarak silmek istediğinden emin misin? Bu işlem geri alınamaz.",
      )
    ) {
      console.log("mock hesap silme");
      alert("Hesap silme isteği gönderildi (mock).");
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <BolumKart
        baslik="İletişim bilgileri"
        aciklama="E-posta veya telefonu güncellediğinde tekrar doğrulaman istenebilir."
      >
        <form onSubmit={submitIletisim} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="hesap-email" className={labelCls}>
                E-posta
              </label>
              <input
                id="hesap-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={cn(inputCls, "mt-1")}
              />
            </div>
            <div>
              <label htmlFor="hesap-telefon" className={labelCls}>
                Telefon
              </label>
              <input
                id="hesap-telefon"
                type="tel"
                required
                value={telefon}
                onChange={(e) => setTelefon(e.target.value)}
                className={cn(inputCls, "mt-1")}
              />
            </div>
          </div>
          <div>
            <Button type="submit" className="min-h-[44px]">
              Kaydet
            </Button>
          </div>
        </form>
      </BolumKart>

      <BolumKart
        baslik="Şifre değiştir"
        aciklama="En az 8 karakter, harf + rakam içermeli."
      >
        <form onSubmit={submitSifre} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="hesap-eski-sifre" className={labelCls}>
                Mevcut şifre
              </label>
              <input
                id="hesap-eski-sifre"
                type="password"
                autoComplete="current-password"
                required
                value={eskiSifre}
                onChange={(e) => setEskiSifre(e.target.value)}
                className={cn(inputCls, "mt-1")}
              />
            </div>
            <div>
              <label htmlFor="hesap-yeni-sifre" className={labelCls}>
                Yeni şifre
              </label>
              <input
                id="hesap-yeni-sifre"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                value={yeniSifre}
                onChange={(e) => setYeniSifre(e.target.value)}
                className={cn(inputCls, "mt-1")}
              />
            </div>
          </div>
          <div>
            <Button type="submit" className="min-h-[44px]">
              Şifreyi güncelle
            </Button>
          </div>
        </form>
      </BolumKart>

      <BolumKart
        baslik="Hesabı sil"
        aciklama="Tüm ilanların pasifleşir, profilin kapanır. Bu işlem geri alınamaz."
        ton="tehlike"
      >
        <Button
          type="button"
          variant="outline"
          onClick={hesapSil}
          className="min-h-[44px] gap-2"
        >
          <Trash size={16} weight="duotone" />
          Hesabımı sil
        </Button>
      </BolumKart>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Bölüm: Profil                                                               */
/* -------------------------------------------------------------------------- */

function ProfilBolum() {
  const me = getCurrentUser();
  const [ad, setAd] = useState(me.ad);
  const [soyad, setSoyad] = useState(me.soyad);
  const [biyografi, setBiyografi] = useState(me.biyografi ?? "");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("mock profil güncelleme", { ad, soyad, biyografi });
    alert("Profil bilgilerin güncellendi (mock).");
  }

  return (
    <div className="flex flex-col gap-5">
      <BolumKart
        baslik="Profil fotoğrafı"
        aciklama="Kare format, en az 400×400 px önerilir. Maks 4 MB."
      >
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            {me.avatar ? (
              <img
                src={me.avatar}
                alt="Avatar önizleme"
                className="h-16 w-16 rounded-full object-cover border border-border"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                <Camera size={24} weight="duotone" />
              </div>
            )}
          </div>
          <Button type="button" variant="outline" className="min-h-[44px] gap-2">
            <Camera size={16} weight="duotone" />
            Fotoğraf seç
          </Button>
        </div>
      </BolumKart>

      <BolumKart
        baslik="Görünür bilgiler"
        aciklama="Bu alanlar herkese açık profilinde görünür."
      >
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="profil-ad" className={labelCls}>
                Ad
              </label>
              <input
                id="profil-ad"
                type="text"
                required
                value={ad}
                onChange={(e) => setAd(e.target.value)}
                className={cn(inputCls, "mt-1")}
              />
            </div>
            <div>
              <label htmlFor="profil-soyad" className={labelCls}>
                Soyad
              </label>
              <input
                id="profil-soyad"
                type="text"
                required
                value={soyad}
                onChange={(e) => setSoyad(e.target.value)}
                className={cn(inputCls, "mt-1")}
              />
            </div>
          </div>
          <div>
            <label htmlFor="profil-bio" className={labelCls}>
              Biyografi
            </label>
            <textarea
              id="profil-bio"
              rows={4}
              maxLength={280}
              value={biyografi}
              onChange={(e) => setBiyografi(e.target.value)}
              placeholder="Kendinden kısaca bahset (280 karakter)..."
              className={cn(
                inputCls,
                "mt-1 min-h-[120px] resize-y leading-relaxed",
              )}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {biyografi.length}/280 karakter
            </p>
          </div>
          <div>
            <Button type="submit" className="min-h-[44px]">
              Kaydet
            </Button>
          </div>
        </form>
      </BolumKart>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Bölüm: Bildirimler                                                          */
/* -------------------------------------------------------------------------- */

interface BildirimAyari {
  key: string;
  baslik: string;
  aciklama: string;
  email: boolean;
  push: boolean;
}

const BILDIRIM_DEFAULT: BildirimAyari[] = [
  {
    key: "yeni_mesaj",
    baslik: "Yeni mesaj",
    aciklama: "İlanlarına biri yazdığında bildirim al.",
    email: true,
    push: true,
  },
  {
    key: "fiyat_degisimi",
    baslik: "Favori ilanların fiyat değişimi",
    aciklama: "Takip ettiğin ilanların fiyatı düştüğünde haber ver.",
    email: true,
    push: false,
  },
  {
    key: "yeni_ilan_aramam",
    baslik: "Kayıtlı aramalarına uyan yeni ilan",
    aciklama: "Filtre kriterlerine uyan ilan yayına girdiğinde bildir.",
    email: false,
    push: true,
  },
  {
    key: "haftalik_ozet",
    baslik: "Haftalık portföy özeti",
    aciklama: "İlanlarının görüntülenme ve mesaj istatistikleri haftalık.",
    email: true,
    push: false,
  },
];

function BildirimBolum() {
  const [ayarlar, setAyarlar] = useState<BildirimAyari[]>(BILDIRIM_DEFAULT);

  function toggle(key: string, alan: "email" | "push") {
    setAyarlar((arr) =>
      arr.map((a) => (a.key === key ? { ...a, [alan]: !a[alan] } : a)),
    );
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("mock bildirim güncellemesi", ayarlar);
    alert("Bildirim tercihleri kaydedildi (mock).");
  }

  return (
    <BolumKart
      baslik="Bildirim tercihleri"
      aciklama="Hangi olayda nasıl haber alacağını seç."
    >
      <form onSubmit={submit} className="flex flex-col gap-4">
        <ul className="flex flex-col divide-y divide-border">
          {ayarlar.map((a) => (
            <li
              key={a.key}
              className="py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {a.baslik}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {a.aciklama}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Toggle
                  label="E-posta"
                  checked={a.email}
                  onChange={() => toggle(a.key, "email")}
                />
                <Toggle
                  label="Push"
                  checked={a.push}
                  onChange={() => toggle(a.key, "push")}
                />
              </div>
            </li>
          ))}
        </ul>
        <div>
          <Button type="submit" className="min-h-[44px] gap-2">
            <CheckCircle size={16} weight="bold" />
            Tercihleri kaydet
          </Button>
        </div>
      </form>
    </BolumKart>
  );
}

/* -------------------------------------------------------------------------- */
/* Bölüm: Güvenlik                                                             */
/* -------------------------------------------------------------------------- */

interface OturumKaydi {
  id: string;
  cihaz: string;
  konum: string;
  zaman: string;
  bu_oturum: boolean;
}

const OTURUMLAR: OturumKaydi[] = [
  {
    id: "s1",
    cihaz: "Chrome · macOS",
    konum: "İstanbul, TR",
    zaman: "Şu an aktif",
    bu_oturum: true,
  },
  {
    id: "s2",
    cihaz: "Arsam iOS · iPhone 14",
    konum: "İstanbul, TR",
    zaman: "2 saat önce",
    bu_oturum: false,
  },
  {
    id: "s3",
    cihaz: "Safari · macOS",
    konum: "Bursa, TR",
    zaman: "3 gün önce",
    bu_oturum: false,
  },
];

function GuvenlikBolum() {
  const [iki_fa, setIki_fa] = useState(false);

  function kaydet(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("mock 2FA durumu", { iki_fa });
    alert(`İki adımlı doğrulama ${iki_fa ? "açıldı" : "kapatıldı"} (mock).`);
  }

  function oturumKapat(id: string) {
    console.log("mock oturum kapatma", id);
    alert("Oturum kapatıldı (mock).");
  }

  return (
    <div className="flex flex-col gap-5">
      <BolumKart
        baslik="İki adımlı doğrulama"
        aciklama="Telefonuna gönderilen kodla giriş güvenliğini artır."
      >
        <form onSubmit={kaydet} className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-muted/30 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-foreground">
                2FA durumu
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {iki_fa ? "Aktif — SMS ile" : "Kapalı"}
              </p>
            </div>
            <Toggle
              label={iki_fa ? "Açık" : "Kapalı"}
              checked={iki_fa}
              onChange={() => setIki_fa((v) => !v)}
            />
          </div>
          <div>
            <Button type="submit" className="min-h-[44px]">
              Kaydet
            </Button>
          </div>
        </form>
      </BolumKart>

      <BolumKart
        baslik="Aktif oturumlar"
        aciklama="Tanımadığın bir oturum görürsen hemen kapat ve şifreni değiştir."
      >
        <ul className="flex flex-col divide-y divide-border">
          {OTURUMLAR.map((o) => (
            <li
              key={o.id}
              className="py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground">
                    {o.cihaz}
                  </p>
                  {o.bu_oturum && (
                    <Badge variant="default">Bu cihaz</Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {o.konum} · {o.zaman}
                </p>
              </div>
              {!o.bu_oturum && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => oturumKapat(o.id)}
                  className="min-h-[44px] gap-2 self-start sm:self-auto"
                >
                  <SignOut size={16} weight="duotone" />
                  Çıkış
                </Button>
              )}
            </li>
          ))}
        </ul>
      </BolumKart>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Yardımcılar                                                                 */
/* -------------------------------------------------------------------------- */

function BolumKart({
  baslik,
  aciklama,
  ton = "normal",
  children,
}: {
  baslik: string;
  aciklama?: string;
  ton?: "normal" | "tehlike";
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-card shadow-sm p-5 sm:p-6",
        ton === "tehlike" ? "border-foreground/30" : "border-border",
      )}
    >
      <div className="mb-4">
        <h2 className="font-serif text-xl sm:text-2xl font-light tracking-tight text-foreground">
          {baslik}
        </h2>
        {aciklama && (
          <p className="mt-1 text-sm text-muted-foreground">{aciklama}</p>
        )}
      </div>
      {children}
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "min-h-[44px] inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition border",
        checked
          ? "bg-accent text-accent-foreground border-transparent"
          : "bg-background text-muted-foreground border-border hover:bg-muted/60",
      )}
    >
      <span
        className={cn(
          "inline-block h-2 w-2 rounded-full",
          checked ? "bg-accent-foreground" : "bg-muted-foreground/40",
        )}
        aria-hidden="true"
      />
      {label}
    </button>
  );
}
