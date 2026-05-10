/**
 * /uye/ilan/yeni — Multi-step yeni ilan ekleme (M01).
 *
 * Step indicator: Kategori → Konum → Özellikler → Fotoğraflar → Fiyat → Önizleme
 * - Mobile: yatay scroll step indicator + sticky bottom nav
 * - Desktop (lg+): yan panel step indicator
 * - Tek `formData` state. `useState<number>(step)`.
 * - Submit: console.log + alert + navigate /uye/ilanlarim
 */
import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import { Link, useNavigate } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Buildings,
  Camera,
  Check,
  CurrencyDollar,
  House,
  ListChecks,
  MapPin,
  X,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import ListingCard from "~/modules/listings/components/ListingCard";
import type {
  AmenityKey,
  IsitmaTipi,
  Listing,
  ListingKategori,
  OdaSayisi,
  ParaBirimi,
  TransactionType,
  YapiTipi,
} from "~/modules/listings/lib/types";

export const meta: MetaFunction = () => [
  { title: "Yeni ilan ekle — Arsam" },
];

interface FormData {
  // Step 1
  kategori: ListingKategori | "";
  alt_kategori: string;
  transaction_type: TransactionType | "";
  // Step 2
  il: string;
  ilce: string;
  mahalle: string;
  konum_gizle: boolean;
  // Step 3
  m2_brut: string;
  m2_net: string;
  oda_sayisi: OdaSayisi | "";
  banyo_sayisi: string;
  bina_yasi: string;
  bulundugu_kat: string;
  toplam_kat: string;
  isitma_tipi: IsitmaTipi | "";
  yapi_tipi: YapiTipi | "";
  amenities: AmenityKey[];
  // Step 4
  foto_count: number;
  // Step 5
  baslik: string;
  aciklama: string;
  fiyat: string;
  para_birimi: ParaBirimi;
}

const INITIAL: FormData = {
  kategori: "",
  alt_kategori: "",
  transaction_type: "",
  il: "",
  ilce: "",
  mahalle: "",
  konum_gizle: false,
  m2_brut: "",
  m2_net: "",
  oda_sayisi: "",
  banyo_sayisi: "",
  bina_yasi: "",
  bulundugu_kat: "",
  toplam_kat: "",
  isitma_tipi: "",
  yapi_tipi: "",
  amenities: [],
  foto_count: 0,
  baslik: "",
  aciklama: "",
  fiyat: "",
  para_birimi: "TRY",
};

const STEPS = [
  { num: 1, label: "Kategori", icon: House },
  { num: 2, label: "Konum", icon: MapPin },
  { num: 3, label: "Özellikler", icon: ListChecks },
  { num: 4, label: "Fotoğraflar", icon: Camera },
  { num: 5, label: "Fiyat", icon: CurrencyDollar },
  { num: 6, label: "Önizleme", icon: Check },
] as const;

const KATEGORILER: ListingKategori[] = [
  "Konut",
  "İşyeri",
  "Arsa",
  "Devre Mülk",
  "Bina",
  "Turistik Tesis",
];

const ALT_KATEGORI_MAP: Record<ListingKategori, string[]> = {
  Konut: ["Daire", "Villa", "Müstakil", "Yazlık", "Residence"],
  İşyeri: ["Ofis", "Dükkan", "Depo", "Fabrika"],
  Arsa: ["İmarlı", "Tarla", "Bağ-Bahçe"],
  "Devre Mülk": ["Yıllık", "Aylık"],
  Bina: ["Apartman", "İş Merkezi"],
  "Turistik Tesis": ["Otel", "Pansiyon", "Apart"],
};

const TRANSACTION_TYPES: TransactionType[] = [
  "Satılık",
  "Kiralık",
  "Devren Satılık",
  "Devren Kiralık",
];

const ODA_OPTIONS: OdaSayisi[] = [
  "1+0",
  "1+1",
  "2+1",
  "3+1",
  "4+1",
  "5+1",
  "6+",
];

const ISITMA_OPTIONS: IsitmaTipi[] = [
  "Kombi (Doğalgaz)",
  "Merkezi",
  "Klima",
  "Soba",
  "Yerden Isıtma",
  "Yok",
];

const YAPI_OPTIONS: YapiTipi[] = [
  "Betonarme",
  "Çelik",
  "Ahşap",
  "Kargir",
  "Yığma",
];

const AMENITY_LABELS: { key: AmenityKey; label: string }[] = [
  { key: "balkon", label: "Balkon" },
  { key: "asansor", label: "Asansör" },
  { key: "otopark", label: "Otopark" },
  { key: "bahce", label: "Bahçe" },
  { key: "havuz", label: "Havuz" },
  { key: "guvenlik", label: "Güvenlik" },
  { key: "esyali", label: "Eşyalı" },
];

const PARA_OPTIONS: ParaBirimi[] = ["TRY", "USD", "EUR", "GBP", "AED"];

const ACIKLAMA_MAX = 4000;

export default function UyeIlanYeniRoute() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const toggleAmenity = (a: AmenityKey) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(a)
        ? prev.amenities.filter((x) => x !== a)
        : [...prev.amenities, a],
    }));
  };

  const altKategoriler = formData.kategori
    ? ALT_KATEGORI_MAP[formData.kategori as ListingKategori]
    : [];

  const goNext = () => setStep((s) => Math.min(STEPS.length, s + 1));
  const goPrev = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = (e: React.FormEvent, asDraft: boolean) => {
    e.preventDefault();
    console.log("[uye.ilan.yeni] submit", { asDraft, formData });
    alert(
      asDraft
        ? "Taslak kaydedildi. (mock)"
        : "İlan yayına alındı. (mock)",
    );
    navigate("/uye/ilanlarim");
  };

  const previewListing = useMemo<Listing | null>(() => {
    if (!formData.baslik || !formData.fiyat) return null;
    return {
      ilan_id: "preview",
      baslik: formData.baslik,
      aciklama: formData.aciklama,
      kategori: (formData.kategori || "Konut") as ListingKategori,
      alt_kategori: formData.alt_kategori || "Daire",
      transaction_type: (formData.transaction_type ||
        "Satılık") as TransactionType,
      yapi_tipi: (formData.yapi_tipi || "Betonarme") as YapiTipi,
      il: formData.il || "—",
      ilce: formData.ilce || "—",
      mahalle: formData.mahalle || "—",
      latitude: 0,
      longitude: 0,
      konum_gizle: formData.konum_gizle,
      fiyat: Number(formData.fiyat) || 0,
      para_birimi: formData.para_birimi,
      m2_brut: Number(formData.m2_brut) || 0,
      m2_net: Number(formData.m2_net) || 0,
      oda_sayisi: (formData.oda_sayisi || "1+1") as OdaSayisi,
      banyo_sayisi: Number(formData.banyo_sayisi) || 1,
      bina_yasi: Number(formData.bina_yasi) || 0,
      bulundugu_kat: formData.bulundugu_kat || "Zemin",
      toplam_kat: Number(formData.toplam_kat) || 1,
      isitma_tipi: (formData.isitma_tipi ||
        "Kombi (Doğalgaz)") as IsitmaTipi,
      balkon: formData.amenities.includes("balkon"),
      asansor: formData.amenities.includes("asansor"),
      otopark: formData.amenities.includes("otopark"),
      bahce: formData.amenities.includes("bahce"),
      havuz: formData.amenities.includes("havuz"),
      guvenlik: formData.amenities.includes("guvenlik"),
      esyali: formData.amenities.includes("esyali"),
      tapu_durumu: "Kat Mülkiyetli",
      krediye_uygun: true,
      durum: "Taslak",
      yayin_tarihi: new Date().toISOString(),
      son_gecerlilik: new Date(
        Date.now() + 60 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      goruntulenme: 0,
      favori_sayisi: 0,
      sahip_tipi: "Bireysel",
      sahip_ad: "Siz",
      fotograflar: [],
      vitrin: false,
      acil: false,
    };
  }, [formData]);

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-32 lg:pb-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Üye paneli · İlan ekle
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Yeni ilan ekle
          </h1>
        </header>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Step indicator */}
          <aside className="lg:w-72 lg:flex-shrink-0">
            {/* Mobile: yatay scroll */}
            <ol className="lg:hidden flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
              {STEPS.map((s) => {
                const isActive = step === s.num;
                const isDone = step > s.num;
                return (
                  <li key={s.num} className="flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setStep(s.num)}
                      className={cn(
                        "min-h-[44px] inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs",
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : isDone
                            ? "border-border bg-muted text-foreground"
                            : "border-border bg-card text-muted-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px]",
                          isActive
                            ? "bg-background text-foreground"
                            : isDone
                              ? "bg-foreground text-background"
                              : "bg-muted text-muted-foreground",
                        )}
                      >
                        {isDone ? <Check size={12} /> : s.num}
                      </span>
                      {s.label}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Desktop: yan panel */}
            <ol className="hidden lg:flex lg:flex-col lg:gap-1 sticky top-20 rounded-2xl border border-border bg-card p-3">
              {STEPS.map((s) => {
                const Icon = s.icon;
                const isActive = step === s.num;
                const isDone = step > s.num;
                return (
                  <li key={s.num}>
                    <button
                      type="button"
                      onClick={() => setStep(s.num)}
                      className={cn(
                        "w-full min-h-[44px] inline-flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                        isActive
                          ? "bg-foreground text-background"
                          : "text-foreground hover:bg-muted/60",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex h-7 w-7 items-center justify-center rounded-full",
                          isActive
                            ? "bg-background text-foreground"
                            : isDone
                              ? "bg-foreground text-background"
                              : "bg-muted text-muted-foreground",
                        )}
                      >
                        {isDone ? <Check size={14} /> : <Icon size={14} />}
                      </span>
                      <span className="font-medium">
                        {s.num}. {s.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </aside>

          {/* Form area */}
          <section className="flex-1 min-w-0">
            <form onSubmit={(e) => handleSubmit(e, false)}>
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-8">
                {step === 1 && (
                  <Step1Kategori
                    formData={formData}
                    update={update}
                    altKategoriler={altKategoriler}
                  />
                )}
                {step === 2 && (
                  <Step2Konum formData={formData} update={update} />
                )}
                {step === 3 && (
                  <Step3Ozellikler
                    formData={formData}
                    update={update}
                    toggleAmenity={toggleAmenity}
                  />
                )}
                {step === 4 && (
                  <Step4Fotograflar formData={formData} update={update} />
                )}
                {step === 5 && (
                  <Step5Fiyat formData={formData} update={update} />
                )}
                {step === 6 && previewListing && (
                  <Step6Onizleme
                    formData={formData}
                    previewListing={previewListing}
                  />
                )}
                {step === 6 && !previewListing && (
                  <p className="text-sm text-muted-foreground">
                    Önizleme için başlık ve fiyat girin (Adım 5).
                  </p>
                )}
              </div>

              {/* Desktop nav */}
              <div className="hidden lg:flex mt-6 items-center justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={goPrev}
                  disabled={step === 1}
                >
                  <ArrowLeft size={16} className="mr-2" aria-hidden="true" />
                  Önceki
                </Button>
                <div className="flex gap-2">
                  {step === STEPS.length ? (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={(e) =>
                          handleSubmit(e as unknown as React.FormEvent, true)
                        }
                      >
                        Taslak kaydet
                      </Button>
                      <Button type="submit">Yayınla</Button>
                    </>
                  ) : (
                    <Button type="button" onClick={goNext}>
                      Sonraki
                      <ArrowRight
                        size={16}
                        className="ml-2"
                        aria-hidden="true"
                      />
                    </Button>
                  )}
                </div>
              </div>

              {/* Mobile sticky bottom */}
              <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur-sm p-3">
                <div className="flex gap-2 max-w-screen-2xl mx-auto">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 min-h-[44px]"
                    onClick={goPrev}
                    disabled={step === 1}
                  >
                    Önceki
                  </Button>
                  {step === STEPS.length ? (
                    <Button type="submit" className="flex-1 min-h-[44px]">
                      Yayınla
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      onClick={goNext}
                      className="flex-1 min-h-[44px]"
                    >
                      Sonraki
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

// ---------------------------------------------------------------------------
// Steps
// ---------------------------------------------------------------------------

interface StepProps {
  formData: FormData;
  update: <K extends keyof FormData>(key: K, value: FormData[K]) => void;
}

function StepHeading({
  num,
  title,
  description,
}: {
  num: number;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        Adım {num} / 6
      </p>
      <h2 className="mt-2 font-serif text-2xl text-foreground">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

interface ChipsProps<T extends string> {
  options: readonly T[];
  value: T | "";
  onSelect: (v: T) => void;
}

function Chips<T extends string>({ options, value, onSelect }: ChipsProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const isSelected = value === o;
        return (
          <button
            key={o}
            type="button"
            onClick={() => onSelect(o)}
            className={cn(
              "min-h-[44px] rounded-full border px-4 py-2 text-sm transition-colors",
              isSelected
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card text-foreground hover:bg-muted/60",
            )}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground mb-1.5">
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>
      )}
    </label>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full min-h-[44px] rounded-xl border border-border bg-background px-3 text-sm text-foreground",
        "focus:outline-none focus:ring-2 focus:ring-ring focus:border-foreground/40",
        props.className,
      )}
    />
  );
}

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "w-full min-h-[44px] rounded-xl border border-border bg-background px-3 text-sm text-foreground",
        "focus:outline-none focus:ring-2 focus:ring-ring",
        props.className,
      )}
    />
  );
}

function Step1Kategori({
  formData,
  update,
  altKategoriler,
}: StepProps & { altKategoriler: string[] }) {
  return (
    <div>
      <StepHeading
        num={1}
        title="Kategori seçin"
        description="İlan türünü ve işlem tipini belirleyin."
      />
      <div className="space-y-6">
        <div>
          <span className="block text-sm font-medium text-foreground mb-2">
            Kategori
          </span>
          <Chips
            options={KATEGORILER}
            value={formData.kategori}
            onSelect={(v) => {
              update("kategori", v);
              update("alt_kategori", "");
            }}
          />
        </div>
        {altKategoriler.length > 0 && (
          <div>
            <span className="block text-sm font-medium text-foreground mb-2">
              Alt kategori
            </span>
            <Chips
              options={altKategoriler}
              value={formData.alt_kategori}
              onSelect={(v) => update("alt_kategori", v)}
            />
          </div>
        )}
        <div>
          <span className="block text-sm font-medium text-foreground mb-2">
            İşlem tipi
          </span>
          <Chips
            options={TRANSACTION_TYPES}
            value={formData.transaction_type}
            onSelect={(v) => update("transaction_type", v)}
          />
        </div>
      </div>
    </div>
  );
}

function Step2Konum({ formData, update }: StepProps) {
  return (
    <div>
      <StepHeading
        num={2}
        title="Konum bilgileri"
        description="İl, ilçe, mahalle ve harita üzerinde konumu belirtin."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="İl">
          <Select
            value={formData.il}
            onChange={(e) => update("il", e.target.value)}
          >
            <option value="">Seçin</option>
            {[
              "İstanbul",
              "Ankara",
              "İzmir",
              "Bursa",
              "Antalya",
              "Adana",
              "Konya",
              "Eskişehir",
            ].map((il) => (
              <option key={il} value={il}>
                {il}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="İlçe">
          <Input
            value={formData.ilce}
            onChange={(e) => update("ilce", e.target.value)}
            placeholder="Örn. Kadıköy"
          />
        </Field>
        <Field label="Mahalle" hint="Sokak/bina_no detayını ayrıca belirtmeyin.">
          <Input
            value={formData.mahalle}
            onChange={(e) => update("mahalle", e.target.value)}
            placeholder="Örn. Caferağa"
          />
        </Field>
      </div>

      <div className="mt-6 rounded-xl border border-dashed border-border bg-muted/40 p-6 text-center">
        <Buildings size={36} className="mx-auto text-muted-foreground" />
        <p className="mt-3 text-sm text-foreground font-medium">
          Harita üzerinden konum seçin
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Pin'i sürükleyerek tam konumu belirleyin (mock).
        </p>
      </div>

      <label className="mt-6 flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={formData.konum_gizle}
          onChange={(e) => update("konum_gizle", e.target.checked)}
          className="mt-1 h-5 w-5 rounded border-border accent-foreground"
        />
        <span className="text-sm text-foreground">
          Konumu gizle
          <span className="block text-xs text-muted-foreground">
            Sokak ve bina numarasını gösterme; sadece mahalleyi paylaş.
          </span>
        </span>
      </label>
    </div>
  );
}

function Step3Ozellikler({
  formData,
  update,
  toggleAmenity,
}: StepProps & { toggleAmenity: (a: AmenityKey) => void }) {
  return (
    <div>
      <StepHeading
        num={3}
        title="Mülk özellikleri"
        description="m², oda, kat, ısıtma ve donatıları girin."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Brüt m²">
          <Input
            type="number"
            inputMode="numeric"
            min={0}
            value={formData.m2_brut}
            onChange={(e) => update("m2_brut", e.target.value)}
          />
        </Field>
        <Field label="Net m²" hint="Net m² brüttün üzerinde olamaz.">
          <Input
            type="number"
            inputMode="numeric"
            min={0}
            value={formData.m2_net}
            onChange={(e) => update("m2_net", e.target.value)}
          />
        </Field>
        <Field label="Oda sayısı">
          <Select
            value={formData.oda_sayisi}
            onChange={(e) =>
              update("oda_sayisi", e.target.value as OdaSayisi)
            }
          >
            <option value="">Seçin</option>
            {ODA_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Banyo sayısı">
          <Input
            type="number"
            inputMode="numeric"
            min={0}
            value={formData.banyo_sayisi}
            onChange={(e) => update("banyo_sayisi", e.target.value)}
          />
        </Field>
        <Field label="Bina yaşı">
          <Input
            type="number"
            inputMode="numeric"
            min={0}
            value={formData.bina_yasi}
            onChange={(e) => update("bina_yasi", e.target.value)}
          />
        </Field>
        <Field label="Bulunduğu kat">
          <Input
            value={formData.bulundugu_kat}
            onChange={(e) => update("bulundugu_kat", e.target.value)}
            placeholder="Örn. 5, Zemin, Çatı"
          />
        </Field>
        <Field label="Toplam kat">
          <Input
            type="number"
            inputMode="numeric"
            min={1}
            value={formData.toplam_kat}
            onChange={(e) => update("toplam_kat", e.target.value)}
          />
        </Field>
        <Field label="Isıtma tipi">
          <Select
            value={formData.isitma_tipi}
            onChange={(e) =>
              update("isitma_tipi", e.target.value as IsitmaTipi)
            }
          >
            <option value="">Seçin</option>
            {ISITMA_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Yapı tipi">
          <Select
            value={formData.yapi_tipi}
            onChange={(e) => update("yapi_tipi", e.target.value as YapiTipi)}
          >
            <option value="">Seçin</option>
            {YAPI_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="mt-6">
        <span className="block text-sm font-medium text-foreground mb-2">
          Donatılar
        </span>
        <div className="flex flex-wrap gap-2">
          {AMENITY_LABELS.map(({ key, label }) => {
            const selected = formData.amenities.includes(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleAmenity(key)}
                className={cn(
                  "min-h-[44px] rounded-full border px-4 py-2 text-sm transition-colors",
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-foreground hover:bg-muted/60",
                )}
              >
                {selected && (
                  <Check
                    size={14}
                    className="inline mr-1.5"
                    aria-hidden="true"
                  />
                )}
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Step4Fotograflar({ formData, update }: StepProps) {
  const handleAdd = () => update("foto_count", formData.foto_count + 1);
  const handleRemove = (i: number) => {
    void i;
    update("foto_count", Math.max(0, formData.foto_count - 1));
  };
  return (
    <div>
      <StepHeading
        num={4}
        title="Fotoğraflar"
        description="En az 3 fotoğraf önerilir. Sürükleyerek sıralayabilirsiniz."
      />

      <button
        type="button"
        onClick={handleAdd}
        className="w-full rounded-2xl border-2 border-dashed border-border bg-muted/40 p-10 text-center hover:bg-muted/60 transition-colors"
      >
        <Camera size={40} className="mx-auto text-muted-foreground" />
        <p className="mt-3 text-sm font-medium text-foreground">
          Fotoğraf eklemek için tıklayın veya sürükleyin
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          PNG, JPG (en fazla 10 MB)
        </p>
      </button>

      {formData.foto_count > 0 && (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {Array.from({ length: formData.foto_count }).map((_, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-xl bg-muted border border-border overflow-hidden"
            >
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <Camera size={28} />
              </div>
              <span className="absolute left-2 top-2 font-mono text-[10px] uppercase tracking-[0.16em] bg-foreground text-background rounded-lg px-2 py-1">
                #{i + 1}
              </span>
              <button
                type="button"
                onClick={() => handleRemove(i)}
                aria-label="Fotoğrafı kaldır"
                className="absolute right-2 top-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-card/90 border border-border"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Step5Fiyat({ formData, update }: StepProps) {
  const remaining = ACIKLAMA_MAX - formData.aciklama.length;
  return (
    <div>
      <StepHeading
        num={5}
        title="Fiyat ve açıklama"
        description="İlan başlığı, fiyat ve açıklama girin."
      />
      <div className="space-y-4">
        <Field label="İlan başlığı">
          <Input
            value={formData.baslik}
            onChange={(e) => update("baslik", e.target.value)}
            placeholder="Örn. Kadıköy Caferağa'da Deniz Manzaralı 2+1 Daire"
            maxLength={120}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <Field label="Fiyat">
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              value={formData.fiyat}
              onChange={(e) => update("fiyat", e.target.value)}
              placeholder="0"
            />
          </Field>
          <Field label="Para birimi">
            <Select
              value={formData.para_birimi}
              onChange={(e) =>
                update("para_birimi", e.target.value as ParaBirimi)
              }
            >
              {PARA_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field
          label="Açıklama"
          hint={`${remaining} karakter kaldı (maks. ${ACIKLAMA_MAX}).`}
        >
          <textarea
            value={formData.aciklama}
            onChange={(e) =>
              update("aciklama", e.target.value.slice(0, ACIKLAMA_MAX))
            }
            rows={6}
            placeholder="İlanınızla ilgili ayrıntılar..."
            className="w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>
      </div>
    </div>
  );
}

function Step6Onizleme({
  formData,
  previewListing,
}: {
  formData: FormData;
  previewListing: Listing;
}) {
  const summary: { label: string; value: string }[] = [
    { label: "Kategori", value: formData.kategori || "—" },
    { label: "Alt kategori", value: formData.alt_kategori || "—" },
    { label: "İşlem tipi", value: formData.transaction_type || "—" },
    {
      label: "Konum",
      value: [formData.il, formData.ilce, formData.mahalle]
        .filter(Boolean)
        .join(" · "),
    },
    {
      label: "Brüt / Net m²",
      value: `${formData.m2_brut || "—"} / ${formData.m2_net || "—"}`,
    },
    { label: "Oda", value: formData.oda_sayisi || "—" },
    { label: "Bina yaşı", value: formData.bina_yasi || "—" },
    { label: "Isıtma", value: formData.isitma_tipi || "—" },
    { label: "Donatılar", value: formData.amenities.join(", ") || "—" },
    { label: "Fotoğraf", value: `${formData.foto_count} adet` },
  ];
  return (
    <div>
      <StepHeading
        num={6}
        title="Önizleme"
        description="Bilgileri kontrol edin ve yayınlayın."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-muted/30 p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-3">
            Özet
          </p>
          <dl className="grid grid-cols-1 gap-2 text-sm">
            {summary.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-1.5 last:border-0"
              >
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd className="text-foreground text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-3">
            Kart önizleme
          </p>
          <ListingCard listing={previewListing} />
          {!previewListing.fotograflar.length && (
            <p className="mt-2 text-xs text-muted-foreground">
              Fotoğraf yüklediğinizde burada görünecek.
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Badge variant="outline">Taslak</Badge>
        <Link
          to="/uye/ilanlarim"
          className="text-sm text-muted-foreground hover:text-foreground underline"
        >
          İlanlarıma dön
        </Link>
      </div>

      <div className="hidden lg:block mt-6 rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground">
        Yayınlamadan önce bilgilerin doğruluğunu kontrol edin. Yayınladıktan
        sonra düzenlemek için "İlanlarım" sayfasından "Düzenle"yi seçin.
      </div>
    </div>
  );
}
