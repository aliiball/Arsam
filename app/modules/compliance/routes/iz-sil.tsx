/**
 * /iz-sil — Veri Silme Talebi (DSAR) (M20).
 *
 * - Hero + KVKK Madde 7 atıfı.
 * - Form: ad-soyad, e-posta, TC (opsiyonel), talep türü (radio), açıklama,
 *   ilanlarım da silinsin checkbox, KYC onay.
 * - Submit mock: alert + console.log + sayfa içi onay paneli.
 */
import { useId, useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { MetaFunction } from "react-router";
import {
  Trash,
  ShieldCheck,
  Warning,
  CheckCircle,
  Info,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Verilerimi Sil — DSAR Talebi · Arsam" },
  {
    name: "description",
    content:
      "KVKK Madde 7 ve Madde 11 kapsamında kişisel verilerinizin silinmesini, anonim hale getirilmesini ya da bir kopyasının iletilmesini talep edin.",
  },
];

type RequestType = "tum-veriler" | "pazarlama-profili" | "veri-kopyasi";

type FormState = {
  adSoyad: string;
  email: string;
  tcKimlik: string;
  requestType: RequestType;
  aciklama: string;
  ilanlarimSilinsin: boolean;
  kvkkOnayi: boolean;
};

const INITIAL_STATE: FormState = {
  adSoyad: "",
  email: "",
  tcKimlik: "",
  requestType: "tum-veriler",
  aciklama: "",
  ilanlarimSilinsin: false,
  kvkkOnayi: false,
};

const REQUEST_OPTIONS: {
  value: RequestType;
  label: string;
  description: string;
}[] = [
  {
    value: "tum-veriler",
    label: "Tüm verilerimi sil",
    description:
      "Hesabım, ilanlarım, mesajlarım ve tüm pazarlama profilim KVKK m.7 kapsamında silinsin.",
  },
  {
    value: "pazarlama-profili",
    label: "Sadece reklam/pazarlama profilimi sil",
    description:
      "Üyeliğim ve ilan geçmişim kalsın; davranış ve hedefleme verim silinsin.",
  },
  {
    value: "veri-kopyasi",
    label: "Veri kopyası iste (DSAR)",
    description:
      "İşlenen kişisel verilerimin makine okunabilir bir kopyasını e-posta ile gönderin.",
  },
];

function generateTrackingNumber() {
  const seq = Math.floor(100000 + Math.random() * 900000);
  return `ARSAM-DSAR-2026-${seq}`;
}

export default function IzSilRoute() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState<{
    trackingNo: string;
    requestType: RequestType;
  } | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );

  const adId = useId();
  const emailId = useId();
  const tcId = useId();
  const aciklamaId = useId();

  const showIlanlarimWarning = useMemo(
    () => form.ilanlarimSilinsin && form.requestType !== "veri-kopyasi",
    [form.ilanlarimSilinsin, form.requestType],
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((s) => ({ ...s, [key]: value }));
    if (errors[key]) {
      setErrors((e) => {
        const { [key]: _drop, ...rest } = e;
        return rest;
      });
    }
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.adSoyad.trim().length < 3)
      next.adSoyad = "Ad ve soyad en az 3 karakter olmalı.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Geçerli bir e-posta adresi giriniz.";
    if (form.tcKimlik && !/^\d{11}$/.test(form.tcKimlik))
      next.tcKimlik = "T.C. kimlik 11 haneli rakam olmalı (opsiyonel).";
    if (!form.kvkkOnayi)
      next.kvkkOnayi = "Devam etmek için onay vermeniz gerekiyor.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    const trackingNo = generateTrackingNumber();
    // Mock submit — backend yok
    // eslint-disable-next-line no-console
    console.log("[Arsam DSAR] talep alındı", {
      trackingNo,
      ...form,
      tcKimlik: form.tcKimlik ? `${form.tcKimlik.slice(0, 3)}******` : "",
    });
    if (typeof window !== "undefined") {
      window.alert(`Talebiniz alındı. Takip numaranız: ${trackingNo}`);
    }
    setSubmitted({ trackingNo, requestType: form.requestType });
  }

  function reset() {
    setForm(INITIAL_STATE);
    setErrors({});
    setSubmitted(null);
  }

  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Compliance · M20 · KVKK m.7
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Verilerimi sil
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            6698 sayılı KVKK&apos;nın 7. ve 11. maddeleri kapsamında, Arsam
            tarafından işlenen kişisel verilerinizin silinmesini, anonim hâle
            getirilmesini veya bir kopyasının e-posta ile iletilmesini
            talep etme yasal hakkınız vardır.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <ShieldCheck size={14} aria-hidden="true" />
              30 günlük yasal süre
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <Trash size={14} aria-hidden="true" />
              Geri alınamaz
            </span>
          </div>
        </header>

        {/* Onay paneli */}
        {submitted ? (
          <section
            aria-live="polite"
            className="mt-8 max-w-3xl rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <CheckCircle size={22} weight="duotone" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Talep alındı
                </p>
                <h2 className="mt-1 font-serif text-2xl font-light tracking-tight text-foreground">
                  Talebiniz işleme alındı
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Takip numarası:{" "}
                  <span className="font-mono text-foreground">
                    {submitted.trackingNo}
                  </span>
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground/90">
                  KVKK m.13 uyarınca talebiniz, başvurunun ulaştığı tarihten
                  itibaren en geç 30 gün içinde ücretsiz olarak
                  sonuçlandırılır. Süreç tamamlandığında belirttiğiniz e-posta
                  adresine bilgilendirme yapılacaktır.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button type="button" onClick={reset}>
                    Yeni talep oluştur
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <a href="/sss">Sıkça sorulanlar</a>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_280px]">
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="max-w-3xl rounded-2xl border border-border bg-card p-5 sm:p-7"
            >
              {/* Ad-Soyad */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={adId}
                  className="text-sm font-medium text-foreground"
                >
                  Ad ve Soyad <span className="text-foreground/70">*</span>
                </label>
                <input
                  id={adId}
                  type="text"
                  autoComplete="name"
                  value={form.adSoyad}
                  onChange={(e) => update("adSoyad", e.target.value)}
                  aria-invalid={Boolean(errors.adSoyad)}
                  aria-describedby={errors.adSoyad ? `${adId}-err` : undefined}
                  className={cn(
                    "min-h-[44px] px-3 py-2 rounded-xl text-sm",
                    "bg-background border border-border text-foreground",
                    "focus:outline-none focus:border-foreground/40",
                    errors.adSoyad && "border-destructive",
                  )}
                />
                {errors.adSoyad && (
                  <p
                    id={`${adId}-err`}
                    className="text-xs text-destructive mt-0.5"
                  >
                    {errors.adSoyad}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="mt-5 flex flex-col gap-1.5">
                <label
                  htmlFor={emailId}
                  className="text-sm font-medium text-foreground"
                >
                  E-posta <span className="text-foreground/70">*</span>
                </label>
                <input
                  id={emailId}
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="ornek@mail.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${emailId}-err` : undefined}
                  className={cn(
                    "min-h-[44px] px-3 py-2 rounded-xl text-sm",
                    "bg-background border border-border text-foreground",
                    "focus:outline-none focus:border-foreground/40",
                    errors.email && "border-destructive",
                  )}
                />
                <p className="text-xs text-muted-foreground">
                  Sonuç bu adrese gönderilecektir.
                </p>
                {errors.email && (
                  <p
                    id={`${emailId}-err`}
                    className="text-xs text-destructive mt-0.5"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* TC */}
              <div className="mt-5 flex flex-col gap-1.5">
                <label
                  htmlFor={tcId}
                  className="text-sm font-medium text-foreground"
                >
                  T.C. Kimlik No{" "}
                  <span className="text-muted-foreground font-normal">
                    (opsiyonel)
                  </span>
                </label>
                <input
                  id={tcId}
                  type="text"
                  inputMode="numeric"
                  pattern="\d{11}"
                  maxLength={11}
                  value={form.tcKimlik}
                  onChange={(e) =>
                    update("tcKimlik", e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="11 hane"
                  aria-invalid={Boolean(errors.tcKimlik)}
                  aria-describedby={errors.tcKimlik ? `${tcId}-err` : `${tcId}-hint`}
                  className={cn(
                    "min-h-[44px] px-3 py-2 rounded-xl text-sm font-mono tracking-wider",
                    "bg-background border border-border text-foreground",
                    "focus:outline-none focus:border-foreground/40",
                    errors.tcKimlik && "border-destructive",
                  )}
                />
                <p id={`${tcId}-hint`} className="text-xs text-muted-foreground">
                  Talep sahibi doğrulaması için kullanılır; logda
                  maskelenir, hiçbir yerde tam görüntülenmez.
                </p>
                {errors.tcKimlik && (
                  <p
                    id={`${tcId}-err`}
                    className="text-xs text-destructive mt-0.5"
                  >
                    {errors.tcKimlik}
                  </p>
                )}
              </div>

              {/* Talep türü */}
              <fieldset className="mt-6">
                <legend className="text-sm font-medium text-foreground">
                  Talep türü <span className="text-foreground/70">*</span>
                </legend>
                <div className="mt-3 flex flex-col gap-2">
                  {REQUEST_OPTIONS.map((opt) => {
                    const checked = form.requestType === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={cn(
                          "flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors",
                          "min-h-[44px]",
                          checked
                            ? "border-foreground/40 bg-muted/40"
                            : "border-border bg-background hover:bg-muted/40",
                        )}
                      >
                        <input
                          type="radio"
                          name="requestType"
                          value={opt.value}
                          checked={checked}
                          onChange={() => update("requestType", opt.value)}
                          className="mt-1 h-4 w-4 accent-foreground"
                        />
                        <span className="flex flex-col gap-1">
                          <span className="text-sm font-medium text-foreground">
                            {opt.label}
                          </span>
                          <span className="text-xs leading-relaxed text-muted-foreground">
                            {opt.description}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Açıklama */}
              <div className="mt-6 flex flex-col gap-1.5">
                <label
                  htmlFor={aciklamaId}
                  className="text-sm font-medium text-foreground"
                >
                  Açıklama
                </label>
                <textarea
                  id={aciklamaId}
                  rows={4}
                  value={form.aciklama}
                  onChange={(e) => update("aciklama", e.target.value)}
                  placeholder="Talebinize ilişkin ek bilgileri, hangi kayıtların ele alınmasını istediğinizi belirtebilirsiniz."
                  className={cn(
                    "px-3 py-2 rounded-xl text-sm",
                    "bg-background border border-border text-foreground",
                    "focus:outline-none focus:border-foreground/40",
                  )}
                />
              </div>

              {/* İlanlarım da silinsin */}
              <label className="mt-6 flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.ilanlarimSilinsin}
                  onChange={(e) =>
                    update("ilanlarimSilinsin", e.target.checked)
                  }
                  className="mt-1 h-5 w-5 accent-foreground"
                />
                <span className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-foreground">
                    İlanlarım da silinsin
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    Aktif ve pasif ilanlarımın tamamı, mesajlaşma geçmişi ile
                    birlikte kaldırılsın.
                  </span>
                </span>
              </label>

              {showIlanlarimWarning && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-3"
                >
                  <Warning
                    size={18}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-foreground"
                  />
                  <p className="text-xs leading-relaxed text-foreground/90">
                    Silinen ilanlar geri yüklenemez ve favorilere ekleyen
                    diğer kullanıcıların listelerinden de kaldırılır.
                  </p>
                </div>
              )}

              {/* KVKK uyarı kutusu */}
              <aside className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4">
                <Info
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-foreground"
                />
                <p className="text-xs leading-relaxed text-foreground/90">
                  Talebiniz, başvurunun Arsam&apos;a ulaştığı tarihten itibaren
                  en geç <strong className="font-semibold">30 gün</strong>{" "}
                  içinde sonuçlandırılır. Bazı veriler (fatura, log, mali
                  kayıt) ilgili mevzuat süresi boyunca anonimleştirilmemiş
                  hâlde saklanmak zorundadır; bu durumda tarafınıza ayrıca
                  bildirim yapılır.
                </p>
              </aside>

              {/* KVKK onayı */}
              <label className="mt-5 flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.kvkkOnayi}
                  onChange={(e) => update("kvkkOnayi", e.target.checked)}
                  aria-invalid={Boolean(errors.kvkkOnayi)}
                  className="mt-1 h-5 w-5 accent-foreground"
                />
                <span className="text-sm leading-relaxed text-foreground">
                  <a
                    href="/aydinlatma"
                    className="font-medium underline underline-offset-4"
                  >
                    KVKK Aydınlatma Metni
                  </a>
                  &apos;ni okudum; verilerimin işlenmesine ve doğrulama
                  amacıyla saklanmasına onay veriyorum.
                </span>
              </label>
              {errors.kvkkOnayi && (
                <p className="text-xs text-destructive mt-1">
                  {errors.kvkkOnayi}
                </p>
              )}

              {/* Submit */}
              <div className="mt-7 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-xs text-muted-foreground">
                  Talep no, başarıyla iletildiğinde size bildirilir.
                </p>
                <Button type="submit" size="lg" className="min-h-[44px]">
                  <Trash size={16} aria-hidden="true" className="mr-2" />
                  Talebi gönder
                </Button>
              </div>
            </form>

            {/* Sağ panel */}
            <aside className="lg:sticky lg:top-24 lg:self-start space-y-3">
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Süreç
                </p>
                <ol className="mt-3 flex flex-col gap-3 text-sm text-foreground/90">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-[11px] font-semibold">
                      1
                    </span>
                    <span>Form gönderilir, takip numarası üretilir.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-[11px] font-semibold">
                      2
                    </span>
                    <span>
                      DPO ekibi e-posta üzerinden kimlik doğrulaması yapar.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-[11px] font-semibold">
                      3
                    </span>
                    <span>
                      Talep işlenir, sonuç en geç 30 gün içinde bildirilir.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Doğrudan iletişim
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div>
                    <dt className="text-muted-foreground">DPO</dt>
                    <dd className="font-medium text-foreground">
                      kvkk@arsam.com.tr
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">KEP</dt>
                    <dd className="font-medium text-foreground">
                      arsam.teknoloji@hs01.kep.tr
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
