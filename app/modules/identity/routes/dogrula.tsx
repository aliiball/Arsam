/**
 * /dogrula — KYC başlatma sayfası (M04).
 *
 * 3 adımlı flow placeholder. Şu anki sayfa adım 1 (TC kimlik).
 * - 11 hane TC no, ad, soyad, doğum tarihi
 * - "Devam et" mock submit → "Adım 2'ye geçildi" alert + durum sayfasına git
 * - Sağ panelde KVKK / veri saklama açıklaması
 */
import { useState, type FormEvent } from "react";
import { Link, useNavigate, type MetaFunction } from "react-router";
import {
  ArrowRight,
  IdentificationBadge,
  Info,
  Lock,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Kimliğini doğrula — Arsam" },
  {
    name: "description",
    content:
      "İlan verebilmek için kimlik doğrulamanı tamamla. TC kimlik bilgilerin KVKK kapsamında korunur.",
  },
];

const ADIMLAR = [
  { no: 1, baslik: "Kimlik bilgileri", aciklama: "TC kimlik + isim eşleşmesi" },
  { no: 2, baslik: "Belge", aciklama: "Kimlik fotoğrafı / e-Devlet kodu" },
  { no: 3, baslik: "Selfie", aciklama: "Canlılık testi (likeness check)" },
];

const labelCls =
  "font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground";
const inputCls = cn(
  "w-full min-h-[44px] rounded-xl border border-border bg-background",
  "px-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
);

export default function DogrulaRoute() {
  const navigate = useNavigate();
  const [tcNo, setTcNo] = useState("");
  const [ad, setAd] = useState("");
  const [soyad, setSoyad] = useState("");
  const [dogumTarihi, setDogumTarihi] = useState("");
  const [kabul, setKabul] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[0-9]{11}$/.test(tcNo)) {
      alert("TC kimlik numarası 11 haneli olmalı.");
      return;
    }
    if (!kabul) {
      alert("Devam etmek için aydınlatma metnini onayla.");
      return;
    }
    console.log("mock KYC adım 1", {
      tcNo: tcNo.slice(0, 3) + "********",
      ad,
      soyad,
      dogumTarihi,
    });
    alert("Kimlik bilgilerin alındı. Adım 2'ye geçiliyor (mock).");
    navigate("/uye/dogrula/durum");
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Identity-Trust · KYC
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Kimliğini doğrula
          </h1>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
            İlan verebilmek ve "Onaylı kullanıcı" rozetine sahip olmak için 3
            adımlı kimlik doğrulamayı tamamla. Tüm veriler KVKK kapsamında
            şifrelenerek saklanır.
          </p>
        </header>

        {/* Step indicator */}
        <ol
          aria-label="Doğrulama adımları"
          className="mb-8 grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {ADIMLAR.map((a, idx) => {
            const aktif = idx === 0;
            return (
              <li
                key={a.no}
                className={cn(
                  "rounded-2xl border px-4 py-3 flex items-start gap-3",
                  aktif
                    ? "border-foreground bg-accent text-accent-foreground"
                    : "border-border bg-card text-foreground",
                )}
              >
                <span
                  className={cn(
                    "h-7 w-7 rounded-full inline-flex items-center justify-center text-sm font-medium flex-shrink-0",
                    aktif
                      ? "bg-accent-foreground text-accent"
                      : "bg-muted text-muted-foreground",
                  )}
                  aria-hidden="true"
                >
                  {a.no}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-medium">{a.baslik}</span>
                  <span
                    className={cn(
                      "block text-xs mt-0.5",
                      aktif
                        ? "text-accent-foreground/80"
                        : "text-muted-foreground",
                    )}
                  >
                    {a.aciklama}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* Form */}
          <section className="rounded-2xl border border-border bg-card shadow-sm p-5 sm:p-7">
            <div className="mb-5">
              <p className={labelCls}>Adım 1 / 3</p>
              <h2 className="mt-1 font-serif text-2xl font-light tracking-tight text-foreground">
                Kimlik bilgilerin
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Nüfus kayıtlarındaki bilgilerle eşleşmesi gerekir.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="kyc-tc" className={labelCls}>
                  TC kimlik numarası
                </label>
                <input
                  id="kyc-tc"
                  type="text"
                  inputMode="numeric"
                  pattern="^[0-9]{11}$"
                  maxLength={11}
                  required
                  value={tcNo}
                  onChange={(e) =>
                    setTcNo(e.target.value.replace(/[^0-9]/g, ""))
                  }
                  placeholder="11 hane"
                  className={cn(inputCls, "mt-1 tracking-[0.16em] font-mono")}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="kyc-ad" className={labelCls}>
                    Ad
                  </label>
                  <input
                    id="kyc-ad"
                    type="text"
                    required
                    value={ad}
                    onChange={(e) => setAd(e.target.value)}
                    placeholder="Nüfusta yazıldığı gibi"
                    className={cn(inputCls, "mt-1")}
                  />
                </div>
                <div>
                  <label htmlFor="kyc-soyad" className={labelCls}>
                    Soyad
                  </label>
                  <input
                    id="kyc-soyad"
                    type="text"
                    required
                    value={soyad}
                    onChange={(e) => setSoyad(e.target.value)}
                    placeholder="Nüfusta yazıldığı gibi"
                    className={cn(inputCls, "mt-1")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="kyc-dogum" className={labelCls}>
                  Doğum tarihi
                </label>
                <input
                  id="kyc-dogum"
                  type="date"
                  required
                  value={dogumTarihi}
                  onChange={(e) => setDogumTarihi(e.target.value)}
                  className={cn(inputCls, "mt-1")}
                />
              </div>

              <label className="flex items-start gap-2 text-sm text-foreground cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={kabul}
                  onChange={(e) => setKabul(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-border accent-foreground"
                />
                <span className="leading-snug">
                  Bilgilerimin kimlik doğrulaması amacıyla işlenmesini ve KVKK
                  Aydınlatma Metni'nde belirtilen şekilde saklanmasını
                  kabul ediyorum.
                </span>
              </label>

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <Button asChild variant="outline" className="min-h-[44px]">
                  <Link to="/uye/hesabim">Vazgeç</Link>
                </Button>
                <Button
                  type="submit"
                  className="min-h-[44px] gap-2 sm:ml-auto"
                >
                  Devam et
                  <ArrowRight size={16} weight="bold" />
                </Button>
              </div>
            </form>
          </section>

          {/* Yan açıklama */}
          <aside className="flex flex-col gap-3 lg:sticky lg:top-20 lg:self-start">
            <BilgiKart
              icon={<ShieldCheck size={20} weight="duotone" />}
              baslik="Verilerin korunur"
              metin="TC kimlik no ve doğum tarihi yalnızca kimlik eşleşmesi amacıyla kullanılır; üçüncü taraflarla paylaşılmaz."
            />
            <BilgiKart
              icon={<Lock size={20} weight="duotone" />}
              baslik="KVKK uyumlu"
              metin="Veri saklama süresi yasal yükümlülüklerle sınırlıdır. İstediğin zaman silme talep edebilirsin."
            />
            <BilgiKart
              icon={<IdentificationBadge size={20} weight="duotone" />}
              baslik="E-Devlet entegrasyonu"
              metin="Adım 2'de e-Devlet üzerinden tek seferlik kod ile hızlı doğrulama yapabilirsin."
            />
            <p className="inline-flex items-start gap-1.5 text-xs text-muted-foreground px-2">
              <Info size={14} weight="duotone" aria-hidden="true" />
              Doğrulama tipik olarak 1-2 iş günü içinde sonuçlanır.
            </p>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}

function BilgiKart({
  icon,
  baslik,
  metin,
}: {
  icon: React.ReactNode;
  baslik: string;
  metin: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 flex gap-3">
      <span className="flex-shrink-0 text-foreground/70" aria-hidden="true">
        {icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-sm font-medium text-foreground">
          {baslik}
        </span>
        <span className="block text-xs text-muted-foreground mt-1 leading-relaxed">
          {metin}
        </span>
      </span>
    </div>
  );
}
