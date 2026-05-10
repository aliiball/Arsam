/**
 * /uye/ilan/:id/duzenle — İlan düzenleme (M01).
 *
 * Yeni ilan akışından farklı olarak step yerine TAB yapısı:
 * Genel | Konum | Özellikler | Fotoğraflar | Fiyat
 * (zaten yayında olduğu için kullanıcı istediği bölüme gidebilir).
 *
 * - useMemo ile mock'tan ilan al; yoksa 404.
 * - Form state listing'ten prefill.
 * - Aksiyonlar: Kaydet (default), Yayından kaldır (outline), İlanı sil (outline).
 */
import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import { Link, useNavigate, useParams } from "react-router";
import {
  ArrowSquareOut,
  Camera,
  Check,
  House,
  ListChecks,
  MapPin,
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
  AmenityKey,
  IsitmaTipi,
  Listing,
  ListingDurum,
  ListingKategori,
  OdaSayisi,
  ParaBirimi,
  TransactionType,
  YapiTipi,
} from "~/modules/listings/lib/types";

export const meta: MetaFunction = () => [
  { title: "İlanı düzenle — Arsam" },
];

type TabKey = "genel" | "konum" | "ozellikler" | "fotograflar" | "fiyat";

const TABS: { key: TabKey; label: string }[] = [
  { key: "genel", label: "Genel" },
  { key: "konum", label: "Konum" },
  { key: "ozellikler", label: "Özellikler" },
  { key: "fotograflar", label: "Fotoğraflar" },
  { key: "fiyat", label: "Fiyat" },
];

interface FormData {
  baslik: string;
  aciklama: string;
  kategori: ListingKategori;
  alt_kategori: string;
  transaction_type: TransactionType;
  il: string;
  ilce: string;
  mahalle: string;
  konum_gizle: boolean;
  m2_brut: string;
  m2_net: string;
  oda_sayisi: OdaSayisi;
  banyo_sayisi: string;
  bina_yasi: string;
  bulundugu_kat: string;
  toplam_kat: string;
  isitma_tipi: IsitmaTipi;
  yapi_tipi: YapiTipi;
  amenities: AmenityKey[];
  fiyat: string;
  para_birimi: ParaBirimi;
  fotograflar: string[];
}

function listingToFormData(l: Listing): FormData {
  const amenities: AmenityKey[] = [];
  if (l.balkon) amenities.push("balkon");
  if (l.asansor) amenities.push("asansor");
  if (l.otopark) amenities.push("otopark");
  if (l.bahce) amenities.push("bahce");
  if (l.havuz) amenities.push("havuz");
  if (l.guvenlik) amenities.push("guvenlik");
  if (l.esyali) amenities.push("esyali");
  return {
    baslik: l.baslik,
    aciklama: l.aciklama,
    kategori: l.kategori,
    alt_kategori: l.alt_kategori,
    transaction_type: l.transaction_type,
    il: l.il,
    ilce: l.ilce,
    mahalle: l.mahalle,
    konum_gizle: l.konum_gizle,
    m2_brut: String(l.m2_brut),
    m2_net: String(l.m2_net),
    oda_sayisi: l.oda_sayisi,
    banyo_sayisi: String(l.banyo_sayisi),
    bina_yasi: String(l.bina_yasi),
    bulundugu_kat: String(l.bulundugu_kat),
    toplam_kat: String(l.toplam_kat),
    isitma_tipi: l.isitma_tipi,
    yapi_tipi: l.yapi_tipi,
    amenities,
    fiyat: String(l.fiyat),
    para_birimi: l.para_birimi,
    fotograflar: l.fotograflar,
  };
}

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

const PARA_OPTIONS: ParaBirimi[] = ["TRY", "USD", "EUR", "GBP", "AED"];

const AMENITY_LABELS: { key: AmenityKey; label: string }[] = [
  { key: "balkon", label: "Balkon" },
  { key: "asansor", label: "Asansör" },
  { key: "otopark", label: "Otopark" },
  { key: "bahce", label: "Bahçe" },
  { key: "havuz", label: "Havuz" },
  { key: "guvenlik", label: "Güvenlik" },
  { key: "esyali", label: "Eşyalı" },
];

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

export default function UyeIlanDuzenleRoute() {
  const params = useParams();
  const navigate = useNavigate();
  const id = params.id ?? "";

  const listing = useMemo(
    () => MOCK_LISTINGS.find((l) => l.ilan_id === id) ?? null,
    [id],
  );

  if (!listing) {
    return <NotFound />;
  }

  return <EditForm listing={listing} navigate={navigate} />;
}

interface EditFormProps {
  listing: Listing;
  navigate: ReturnType<typeof useNavigate>;
}

function EditForm({ listing, navigate }: EditFormProps) {
  const [tab, setTab] = useState<TabKey>("genel");
  const [formData, setFormData] = useState<FormData>(() =>
    listingToFormData(listing),
  );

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[uye.ilan.duzenle] save", { id: listing.ilan_id, formData });
    alert("Değişiklikler kaydedildi. (mock)");
  };

  const handleUnpublish = () => {
    if (
      window.confirm("İlanı yayından kaldırmak istediğinizden emin misiniz?")
    ) {
      console.log("[uye.ilan.duzenle] unpublish", listing.ilan_id);
      alert("İlan yayından kaldırıldı. (mock)");
      navigate("/uye/ilanlarim");
    }
  };

  const handleDelete = () => {
    if (
      window.confirm(
        "Bu ilanı silmek istediğinizden emin misiniz? Geri alınamaz.",
      )
    ) {
      console.log("[uye.ilan.duzenle] delete", listing.ilan_id);
      alert("İlan silindi. (mock)");
      navigate("/uye/ilanlarim");
    }
  };

  const slug = listingToSlug(listing);

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Üye paneli · İlan düzenle
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h1 className="font-serif text-2xl sm:text-3xl md:text-[36px] font-light tracking-tight text-foreground line-clamp-2">
                {listing.baslik}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Badge variant={statusVariant(listing.durum)}>
                  {listing.durum}
                </Badge>
                <Link
                  to={`/ilan/${slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground underline"
                >
                  Yayında görüntüle
                  <ArrowSquareOut size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Tab nav */}
        <div className="mb-6 border-b border-border overflow-x-auto">
          <nav
            className="flex gap-1 min-w-max"
            role="tablist"
            aria-label="Düzenleme bölümleri"
          >
            {TABS.map((t) => {
              const isActive = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTab(t.key)}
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

        <form onSubmit={handleSubmit}>
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-8">
            {tab === "genel" && (
              <GenelTab formData={formData} update={update} />
            )}
            {tab === "konum" && (
              <KonumTab formData={formData} update={update} />
            )}
            {tab === "ozellikler" && (
              <OzelliklerTab
                formData={formData}
                update={update}
                toggleAmenity={toggleAmenity}
              />
            )}
            {tab === "fotograflar" && (
              <FotograflarTab formData={formData} update={update} />
            )}
            {tab === "fiyat" && (
              <FiyatTab formData={formData} update={update} />
            )}
          </div>

          {/* Aksiyonlar */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <Button
              type="submit"
              size="lg"
              className="sm:w-auto w-full min-h-[44px]"
            >
              Kaydet
            </Button>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="min-h-[44px]"
                onClick={handleUnpublish}
              >
                Yayından kaldır
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="min-h-[44px] border-foreground text-foreground"
                onClick={handleDelete}
              >
                <TrashSimple size={16} className="mr-2" aria-hidden="true" />
                İlanı sil
              </Button>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}

interface TabProps {
  formData: FormData;
  update: <K extends keyof FormData>(key: K, value: FormData[K]) => void;
}

// ---------------------------------------------------------------------------
// Tabs
// ---------------------------------------------------------------------------

function GenelTab({ formData, update }: TabProps) {
  const remaining = 4000 - formData.aciklama.length;
  return (
    <div>
      <SectionHeading icon={<House size={18} />} title="Genel bilgiler" />
      <div className="space-y-4">
        <Field label="İlan başlığı">
          <Input
            value={formData.baslik}
            onChange={(e) => update("baslik", e.target.value)}
            maxLength={120}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Kategori">
            <Input value={formData.kategori} disabled />
          </Field>
          <Field label="Alt kategori">
            <Input
              value={formData.alt_kategori}
              onChange={(e) => update("alt_kategori", e.target.value)}
            />
          </Field>
          <Field label="İşlem tipi">
            <Select
              value={formData.transaction_type}
              onChange={(e) =>
                update(
                  "transaction_type",
                  e.target.value as TransactionType,
                )
              }
            >
              {(
                [
                  "Satılık",
                  "Kiralık",
                  "Devren Satılık",
                  "Devren Kiralık",
                ] as TransactionType[]
              ).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Yapı tipi">
            <Select
              value={formData.yapi_tipi}
              onChange={(e) =>
                update("yapi_tipi", e.target.value as YapiTipi)
              }
            >
              {YAPI_OPTIONS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label="Açıklama" hint={`${remaining} karakter kaldı.`}>
          <textarea
            value={formData.aciklama}
            onChange={(e) =>
              update("aciklama", e.target.value.slice(0, 4000))
            }
            rows={6}
            className="w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>
      </div>
    </div>
  );
}

function KonumTab({ formData, update }: TabProps) {
  return (
    <div>
      <SectionHeading icon={<MapPin size={18} />} title="Konum bilgileri" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="İl">
          <Input
            value={formData.il}
            onChange={(e) => update("il", e.target.value)}
          />
        </Field>
        <Field label="İlçe">
          <Input
            value={formData.ilce}
            onChange={(e) => update("ilce", e.target.value)}
          />
        </Field>
        <Field label="Mahalle">
          <Input
            value={formData.mahalle}
            onChange={(e) => update("mahalle", e.target.value)}
          />
        </Field>
      </div>
      <label className="mt-4 flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={formData.konum_gizle}
          onChange={(e) => update("konum_gizle", e.target.checked)}
          className="mt-1 h-5 w-5 rounded border-border accent-foreground"
        />
        <span className="text-sm text-foreground">
          Konumu gizle
          <span className="block text-xs text-muted-foreground">
            Sokak ve bina numarasını gösterme.
          </span>
        </span>
      </label>
      <div className="mt-6 rounded-xl border border-dashed border-border bg-muted/40 p-6 text-center">
        <MapPin size={32} className="mx-auto text-muted-foreground" />
        <p className="mt-2 text-sm text-foreground">
          Harita pin'i — {formData.il} · {formData.ilce} · {formData.mahalle}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          (mock — etkileşim devre dışı)
        </p>
      </div>
    </div>
  );
}

function OzelliklerTab({
  formData,
  update,
  toggleAmenity,
}: TabProps & { toggleAmenity: (a: AmenityKey) => void }) {
  return (
    <div>
      <SectionHeading
        icon={<ListChecks size={18} />}
        title="Mülk özellikleri"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Brüt m²">
          <Input
            type="number"
            inputMode="numeric"
            value={formData.m2_brut}
            onChange={(e) => update("m2_brut", e.target.value)}
          />
        </Field>
        <Field label="Net m²">
          <Input
            type="number"
            inputMode="numeric"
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
            value={formData.banyo_sayisi}
            onChange={(e) => update("banyo_sayisi", e.target.value)}
          />
        </Field>
        <Field label="Bina yaşı">
          <Input
            type="number"
            inputMode="numeric"
            value={formData.bina_yasi}
            onChange={(e) => update("bina_yasi", e.target.value)}
          />
        </Field>
        <Field label="Bulunduğu kat">
          <Input
            value={formData.bulundugu_kat}
            onChange={(e) => update("bulundugu_kat", e.target.value)}
          />
        </Field>
        <Field label="Toplam kat">
          <Input
            type="number"
            inputMode="numeric"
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
            {ISITMA_OPTIONS.map((i) => (
              <option key={i} value={i}>
                {i}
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

function FotograflarTab({ formData, update }: TabProps) {
  const handleAdd = () => {
    update("fotograflar", [
      ...formData.fotograflar,
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
    ]);
  };
  const handleRemove = (i: number) => {
    update(
      "fotograflar",
      formData.fotograflar.filter((_, idx) => idx !== i),
    );
  };
  return (
    <div>
      <SectionHeading icon={<Camera size={18} />} title="Fotoğraflar" />

      <button
        type="button"
        onClick={handleAdd}
        className="w-full rounded-2xl border-2 border-dashed border-border bg-muted/40 p-8 text-center hover:bg-muted/60 transition-colors"
      >
        <Camera size={32} className="mx-auto text-muted-foreground" />
        <p className="mt-2 text-sm font-medium text-foreground">
          Yeni fotoğraf ekle
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          (mock — placeholder eklenir)
        </p>
      </button>

      {formData.fotograflar.length > 0 && (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {formData.fotograflar.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative aspect-[4/3] rounded-xl bg-muted border border-border overflow-hidden"
            >
              <img
                src={src}
                alt={`Fotoğraf ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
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

function FiyatTab({ formData, update }: TabProps) {
  return (
    <div>
      <SectionHeading
        icon={
          <span className="font-mono text-sm font-semibold">{formData.para_birimi}</span>
        }
        title="Fiyat"
      />
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <Field label="Fiyat">
          <Input
            type="number"
            inputMode="numeric"
            value={formData.fiyat}
            onChange={(e) => update("fiyat", e.target.value)}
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
    </div>
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function SectionHeading({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground">
        {icon}
      </span>
      <h2 className="font-serif text-xl text-foreground">{title}</h2>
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
        "disabled:opacity-60 disabled:cursor-not-allowed",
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

function NotFound() {
  return (
    <>
      <Header />
      <main className="max-w-screen-md mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          404 · Üye paneli
        </p>
        <h1 className="mt-3 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
          İlan bulunamadı
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Aradığınız ilan silinmiş veya hiç var olmamış olabilir.
        </p>
        <div className="mt-8 inline-flex flex-col sm:flex-row gap-2">
          <Button asChild>
            <Link to="/uye/ilanlarim">İlanlarıma dön</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/ilan">İlan listesine git</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
