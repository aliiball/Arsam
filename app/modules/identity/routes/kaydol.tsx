/**
 * /kaydol — Yeni hesap oluşturma sayfası (M03).
 *
 * Hesap türü chip'leri (Bireysel / Kurumsal / Emlak Danışmanı). Tip
 * seçimine göre koşullu alanlar (Şirket adı/Vergi no veya Lisans no/Ofis adı).
 * KVKK + Kullanım koşulları onay zorunlu. Form mock submit.
 */
import { useState, type FormEvent } from "react";
import { Link, useNavigate, type MetaFunction } from "react-router";
import {
  Buildings,
  Briefcase,
  CheckCircle,
  IdentificationCard,
  User as UserIcon,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import type { AccountType } from "~/modules/identity/lib/types";

export const meta: MetaFunction = () => [
  { title: "Kayıt ol — Arsam" },
  {
    name: "description",
    content:
      "Bireysel, kurumsal veya emlak danışmanı hesabı aç. İlan ver, mesajlaş, doğrulamanı tamamla.",
  },
];

const HESAP_TIPLERI: {
  value: AccountType;
  label: string;
  desc: string;
  icon: typeof UserIcon;
}[] = [
  {
    value: "Bireysel",
    label: "Bireysel",
    desc: "Kendi mülkünü ya da kiraladığın evi listelemek için.",
    icon: UserIcon,
  },
  {
    value: "Kurumsal",
    label: "Kurumsal",
    desc: "Şirket / emlak ofisi adına portföy yönetimi.",
    icon: Buildings,
  },
  {
    value: "Emlak Danışmanı",
    label: "Emlak Danışmanı",
    desc: "Lisanslı bireysel danışman; kendi adına hizmet.",
    icon: Briefcase,
  },
];

const labelCls =
  "font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground";
const inputCls = cn(
  "w-full min-h-[44px] rounded-xl border border-border bg-background",
  "px-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
);

export default function KaydolRoute() {
  const navigate = useNavigate();
  const [hesapTipi, setHesapTipi] = useState<AccountType>("Bireysel");
  const [ad, setAd] = useState("");
  const [soyad, setSoyad] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [sifre, setSifre] = useState("");
  const [sifreTekrar, setSifreTekrar] = useState("");
  const [sirketAdi, setSirketAdi] = useState("");
  const [vergiNo, setVergiNo] = useState("");
  const [lisansNo, setLisansNo] = useState("");
  const [ofisAdi, setOfisAdi] = useState("");
  const [kvkk, setKvkk] = useState(false);
  const [pazarlama, setPazarlama] = useState(false);
  const [hata, setHata] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setHata(null);

    if (sifre !== sifreTekrar) {
      setHata("Şifreler eşleşmiyor.");
      return;
    }
    if (!kvkk) {
      setHata("Devam etmek için KVKK ve Kullanım Koşulları onayı gerekli.");
      return;
    }

    console.log("mock kayıt", {
      hesapTipi,
      ad,
      soyad,
      email,
      telefon,
      sirketAdi,
      vergiNo,
      lisansNo,
      ofisAdi,
      pazarlama,
    });
    alert("Hesabın oluşturuldu (mock). Doğrulama sayfasına yönlendiriliyorsun.");
    navigate("/dogrula");
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="mx-auto w-full max-w-lg">
          <div className="mb-8 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Identity · Kayıt
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-light tracking-tight text-foreground">
              Hesabını oluştur
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              30 saniyede başla — ilan vermek için doğrulama sonradan tamamlanır.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card shadow-sm p-5 sm:p-7">
            <fieldset className="mb-5">
              <legend className={labelCls}>Hesap türü</legend>
              <div
                role="radiogroup"
                aria-label="Hesap türü"
                className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2"
              >
                {HESAP_TIPLERI.map((opt) => {
                  const Icon = opt.icon;
                  const active = hesapTipi === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setHesapTipi(opt.value)}
                      className={cn(
                        "min-h-[44px] flex items-start gap-3 rounded-xl border px-3 py-3 text-left transition",
                        active
                          ? "border-foreground bg-accent text-accent-foreground"
                          : "border-border bg-background text-foreground hover:bg-muted/60",
                      )}
                    >
                      <Icon
                        size={20}
                        weight="duotone"
                        aria-hidden="true"
                        className="mt-0.5 flex-shrink-0"
                      />
                      <span className="flex-1">
                        <span className="block text-sm font-medium">
                          {opt.label}
                        </span>
                        <span
                          className={cn(
                            "block text-xs leading-snug",
                            active
                              ? "text-accent-foreground/80"
                              : "text-muted-foreground",
                          )}
                        >
                          {opt.desc}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="kayit-ad" className={labelCls}>
                    Ad
                  </label>
                  <input
                    id="kayit-ad"
                    type="text"
                    autoComplete="given-name"
                    required
                    value={ad}
                    onChange={(e) => setAd(e.target.value)}
                    className={cn(inputCls, "mt-1")}
                  />
                </div>
                <div>
                  <label htmlFor="kayit-soyad" className={labelCls}>
                    Soyad
                  </label>
                  <input
                    id="kayit-soyad"
                    type="text"
                    autoComplete="family-name"
                    required
                    value={soyad}
                    onChange={(e) => setSoyad(e.target.value)}
                    className={cn(inputCls, "mt-1")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="kayit-email" className={labelCls}>
                  E-posta
                </label>
                <input
                  id="kayit-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@arsam.com"
                  className={cn(inputCls, "mt-1")}
                />
              </div>

              <div>
                <label htmlFor="kayit-telefon" className={labelCls}>
                  Telefon
                </label>
                <input
                  id="kayit-telefon"
                  type="tel"
                  autoComplete="tel"
                  required
                  pattern="^\+?[0-9 ]{10,16}$"
                  value={telefon}
                  onChange={(e) => setTelefon(e.target.value)}
                  placeholder="+90 5xx xxx xx xx"
                  className={cn(inputCls, "mt-1")}
                />
              </div>

              {hesapTipi === "Kurumsal" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-border bg-muted/30 p-4">
                  <div>
                    <label htmlFor="kayit-sirket" className={labelCls}>
                      Şirket adı
                    </label>
                    <input
                      id="kayit-sirket"
                      type="text"
                      required
                      value={sirketAdi}
                      onChange={(e) => setSirketAdi(e.target.value)}
                      className={cn(inputCls, "mt-1")}
                    />
                  </div>
                  <div>
                    <label htmlFor="kayit-vergi" className={labelCls}>
                      Vergi no
                    </label>
                    <input
                      id="kayit-vergi"
                      type="text"
                      required
                      pattern="^[0-9]{10}$"
                      maxLength={10}
                      value={vergiNo}
                      onChange={(e) => setVergiNo(e.target.value)}
                      placeholder="10 hane"
                      className={cn(inputCls, "mt-1")}
                    />
                  </div>
                </div>
              )}

              {hesapTipi === "Emlak Danışmanı" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-border bg-muted/30 p-4">
                  <div>
                    <label htmlFor="kayit-lisans" className={labelCls}>
                      Lisans no
                    </label>
                    <input
                      id="kayit-lisans"
                      type="text"
                      required
                      value={lisansNo}
                      onChange={(e) => setLisansNo(e.target.value)}
                      placeholder="TR-DAN-YYYY-XXXX"
                      className={cn(inputCls, "mt-1")}
                    />
                  </div>
                  <div>
                    <label htmlFor="kayit-ofis" className={labelCls}>
                      Ofis adı
                    </label>
                    <input
                      id="kayit-ofis"
                      type="text"
                      required
                      value={ofisAdi}
                      onChange={(e) => setOfisAdi(e.target.value)}
                      className={cn(inputCls, "mt-1")}
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="kayit-sifre" className={labelCls}>
                    Şifre
                  </label>
                  <input
                    id="kayit-sifre"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={sifre}
                    onChange={(e) => setSifre(e.target.value)}
                    placeholder="En az 8 karakter"
                    className={cn(inputCls, "mt-1")}
                  />
                </div>
                <div>
                  <label htmlFor="kayit-sifre-tekrar" className={labelCls}>
                    Şifre (tekrar)
                  </label>
                  <input
                    id="kayit-sifre-tekrar"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={sifreTekrar}
                    onChange={(e) => setSifreTekrar(e.target.value)}
                    className={cn(inputCls, "mt-1")}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <label className="flex items-start gap-2 text-sm text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={kvkk}
                    onChange={(e) => setKvkk(e.target.checked)}
                    required
                    className="mt-0.5 h-4 w-4 rounded border-border accent-foreground"
                  />
                  <span className="leading-snug">
                    <strong className="font-medium">KVKK Aydınlatma Metni</strong>
                    {" ve "}
                    <strong className="font-medium">Kullanım Koşulları</strong>
                    'nı okudum, onaylıyorum.
                  </span>
                </label>
                <label className="flex items-start gap-2 text-sm text-muted-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pazarlama}
                    onChange={(e) => setPazarlama(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-border accent-foreground"
                  />
                  <span className="leading-snug">
                    Yeni ilan ve fiyat değişikliği e-postaları gönderebilirsiniz
                    (opsiyonel).
                  </span>
                </label>
              </div>

              {hata && (
                <p
                  role="alert"
                  className="text-sm text-foreground bg-foreground/5 rounded-xl px-3 py-2"
                >
                  {hata}
                </p>
              )}

              <Button
                type="submit"
                className="w-full min-h-[44px] gap-2"
              >
                <CheckCircle size={16} weight="bold" />
                Hesabımı oluştur
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Zaten hesabın var mı?{" "}
            <Link
              to="/giris"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Giriş yap
            </Link>
          </p>

          <p className="mt-4 text-center text-xs text-muted-foreground inline-flex items-center justify-center gap-1.5 w-full">
            <IdentificationCard size={12} weight="duotone" aria-hidden="true" />
            İlan vermeden önce kimlik doğrulamanı tamamlaman gerekir.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
