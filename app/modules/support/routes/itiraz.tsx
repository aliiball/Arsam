/**
 * /itiraz — İtiraz / Şikayet formu (M11), public.
 *
 * - Hero: başlık + açıklama
 * - Form: tip / ilan id (ops) / konu / açıklama / dosya placeholder / email
 * - KVKK uyarı kutusu
 * - Submit mock: ARSAM-2026-XYZ-#### numarası ile alert
 */
import { useMemo, useState, type FormEvent } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  CheckCircle,
  Envelope,
  Hash,
  Paperclip,
  Scales,
  ShieldCheck,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "İtiraz / Şikayet — Arsam" },
  {
    name: "description",
    content:
      "Bir ilan, kullanıcı veya hizmet hakkında bildirimde bulun; ekibimiz inceleyecek.",
  },
];

type ItirazTipi =
  | "ilan"
  | "kullanici"
  | "odeme"
  | "doping"
  | "diger";

const TIP_SECENEKLERI: { key: ItirazTipi; label: string; aciklama: string }[] = [
  {
    key: "ilan",
    label: "İlan şikayeti",
    aciklama: "Yanıltıcı bilgi, sahte fotoğraf, yasaklı içerik vb.",
  },
  {
    key: "kullanici",
    label: "Kullanıcı",
    aciklama: "Kötüye kullanım, taciz, dolandırıcılık şüphesi.",
  },
  {
    key: "odeme",
    label: "Ödeme",
    aciklama: "Yanlış tahsilat, iade ve fatura sorunları.",
  },
  {
    key: "doping",
    label: "Doping / Premium",
    aciklama: "Premium hizmet ya da doping ile ilgili itiraz.",
  },
  {
    key: "diger",
    label: "Diğer",
    aciklama: "Yukarıdaki kategorilere uymayan başka bir konu.",
  },
];

function generateRefNo(): string {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const triple = Array.from(
    { length: 3 },
    () => letters[Math.floor(Math.random() * letters.length)],
  ).join("");
  const num = Math.floor(1000 + Math.random() * 9000);
  return `ARSAM-2026-${triple}-${num}`;
}

export default function ItirazRoute() {
  const [tip, setTip] = useState<ItirazTipi>("ilan");
  const [ilanId, setIlanId] = useState("");
  const [konu, setKonu] = useState("");
  const [aciklama, setAciklama] = useState("");
  const [email, setEmail] = useState("");
  const [kvkkOnay, setKvkkOnay] = useState(false);
  const [dosyaAdlari, setDosyaAdlari] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [refNo, setRefNo] = useState<string | null>(null);

  const aciklamaMax = 2000;

  const ilanLink = useMemo(() => {
    const t = ilanId.trim();
    if (!t) return null;
    return `/ilan/${t}`;
  }, [ilanId]);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    setDosyaAdlari(files.map((f) => f.name));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!konu.trim() || !aciklama.trim() || !email.trim() || !kvkkOnay) return;
    setPending(true);
    const ref = generateRefNo();
    console.log("itiraz form (mock)", {
      tip,
      ilanId: ilanId || null,
      konu,
      aciklama,
      email,
      dosyaAdlari,
      ref,
    });
    setTimeout(() => {
      setPending(false);
      setRefNo(ref);
      alert(`Talebiniz ${ref} numarayla alındı.`);
    }, 500);
  }

  if (refNo) {
    return (
      <>
        <Header />
        <main className="max-w-screen-md mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <CheckCircle size={26} weight="duotone" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-serif text-2xl sm:text-3xl font-light text-foreground">
              Talebin alındı
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Ekibimiz en geç 5 iş günü içinde dönüş yapacak. Lütfen referans
              numaranı saklı tut.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 font-mono text-sm text-foreground">
              <Hash size={14} aria-hidden="true" />
              {refNo}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
              <Link
                to="/destek"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground hover:bg-muted/60 transition min-h-[44px]"
              >
                Destek merkezine dön
              </Link>
              <Link
                to="/uye/anlasmazliklar"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
              >
                Anlaşmazlıklarım
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-md mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Support · M11
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            İtiraz / Şikayet
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Bir ilan, kullanıcı veya hizmet hakkında bildirimde bulun. Ekibimiz
            inceleyip 5 iş günü içinde dönüş yapacak.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Tip */}
          <fieldset className="rounded-2xl border border-border bg-card p-5">
            <legend className="px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              İtiraz tipi
            </legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {TIP_SECENEKLERI.map((s) => {
                const aktif = tip === s.key;
                return (
                  <label
                    key={s.key}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border px-3 py-3 cursor-pointer transition min-h-[64px]",
                      aktif
                        ? "border-transparent bg-accent text-accent-foreground"
                        : "border-border bg-background hover:bg-muted/40",
                    )}
                  >
                    <input
                      type="radio"
                      name="tip"
                      value={s.key}
                      checked={aktif}
                      onChange={() => setTip(s.key)}
                      className="mt-1 h-4 w-4 accent-foreground"
                    />
                    <div>
                      <p className="font-medium text-sm">{s.label}</p>
                      <p
                        className={cn(
                          "mt-0.5 text-xs",
                          aktif
                            ? "text-accent-foreground/80"
                            : "text-muted-foreground",
                        )}
                      >
                        {s.aciklama}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* İlan ID */}
          <div className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-2">
            <label
              htmlFor="ilan-id"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              İlan ID (opsiyonel)
            </label>
            <input
              id="ilan-id"
              value={ilanId}
              onChange={(e) => setIlanId(e.target.value)}
              placeholder="örn. ilan_12 veya URL slug"
              className={cn(
                "min-h-[44px] rounded-xl border border-border bg-background",
                "px-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              )}
            />
            {ilanLink ? (
              <Link
                to={ilanLink}
                className="text-xs text-foreground underline-offset-4 hover:underline"
              >
                {ilanLink} sayfasını aç
              </Link>
            ) : (
              <p className="text-xs text-muted-foreground">
                Belirli bir ilanla ilgiliyse buraya yaz; ekibimiz daha hızlı
                inceler.
              </p>
            )}
          </div>

          {/* Konu */}
          <div className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-2">
            <label
              htmlFor="konu"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              Konu
            </label>
            <input
              id="konu"
              required
              maxLength={120}
              value={konu}
              onChange={(e) => setKonu(e.target.value)}
              placeholder="Kısa bir başlık"
              className={cn(
                "min-h-[44px] rounded-xl border border-border bg-background",
                "px-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              )}
            />
          </div>

          {/* Açıklama */}
          <div className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-2">
            <label
              htmlFor="aciklama"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              Açıklama
            </label>
            <textarea
              id="aciklama"
              required
              rows={6}
              maxLength={aciklamaMax}
              value={aciklama}
              onChange={(e) => setAciklama(e.target.value)}
              placeholder="Yaşanan durumu olabildiğince ayrıntılı ve tarafsız anlat. Ekran görüntüsü varsa bilgilendir."
              className={cn(
                "rounded-xl border border-border bg-background",
                "px-3 py-2 text-base text-foreground placeholder:text-muted-foreground resize-none",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              )}
            />
            <p className="text-[11px] text-muted-foreground self-end">
              {aciklama.length} / {aciklamaMax} karakter
            </p>
          </div>

          {/* Dosya */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Dosya ekle (opsiyonel)
            </p>
            <label
              htmlFor="dosya"
              className={cn(
                "mt-2 flex items-center gap-3 rounded-xl border border-dashed border-border bg-background px-4 py-5 cursor-pointer hover:bg-muted/40 transition min-h-[80px]",
              )}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted text-foreground">
                <Paperclip size={18} weight="duotone" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-foreground">
                  {dosyaAdlari.length === 0
                    ? "Görsel veya PDF yüklemek için tıkla"
                    : `${dosyaAdlari.length} dosya seçildi`}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {dosyaAdlari.length === 0
                    ? "PNG, JPG, PDF · maks. 10 MB / dosya"
                    : dosyaAdlari.join(", ")}
                </p>
              </div>
            </label>
            <input
              id="dosya"
              type="file"
              accept="image/*,application/pdf"
              multiple
              onChange={handleFile}
              className="sr-only"
            />
          </div>

          {/* Email */}
          <div className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-2">
            <label
              htmlFor="email"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              İletişim e-postası
            </label>
            <div className="relative">
              <Envelope
                size={18}
                weight="duotone"
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@arsam.com"
                className={cn(
                  "w-full min-h-[44px] rounded-xl border border-border bg-background",
                  "pl-10 pr-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                )}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Sonuç bildirimleri bu adrese gönderilecek.
            </p>
          </div>

          {/* KVKK */}
          <div className="rounded-2xl border border-border bg-muted/40 p-5">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-foreground">
                <ShieldCheck size={16} weight="duotone" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  KVKK Bilgilendirmesi
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Verdiğin bilgiler 6698 sayılı KVKK kapsamında, yalnızca
                  başvurunun değerlendirilmesi amacıyla işlenir. Detaylar için{" "}
                  <Link
                    to="/aydinlatma"
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    Aydınlatma Metni
                  </Link>
                  .
                </p>
                <label className="mt-3 flex items-start gap-2 cursor-pointer text-sm text-foreground select-none">
                  <input
                    type="checkbox"
                    required
                    checked={kvkkOnay}
                    onChange={(e) => setKvkkOnay(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-border accent-foreground"
                  />
                  <span>
                    Aydınlatma metnini okudum, paylaştığım bilgilerin başvurum
                    için işlenmesini onaylıyorum.
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Uyarı */}
          <div className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
              <WarningCircle size={16} weight="duotone" aria-hidden="true" />
            </span>
            <p className="text-xs text-muted-foreground">
              Asılsız veya kötü niyetli başvurular hesabının kısıtlanmasına yol
              açabilir. Lütfen yalnızca somut bilgiler paylaş.
            </p>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <Link
              to="/destek"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground hover:bg-muted/60 transition min-h-[44px]"
            >
              Vazgeç
            </Link>
            <Button
              type="submit"
              disabled={pending}
              className="gap-2 min-h-[44px]"
            >
              {pending ? "Gönderiliyor..." : "Gönder"}
              {!pending ? <Scales size={16} weight="duotone" /> : null}
            </Button>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}
