/**
 * /odeme — Ödeme akışı (M07).
 *
 * - Mobile-first: tek kolon dikey; `lg+` 2-kolon (form + sticky özet).
 * - Plan ID URL search param'dan okunur (`?plan=premium-uyelik`); yoksa
 *   default Premium Üyelik gösterilir.
 * - Kart formu mock: submit `e.preventDefault()` + setTimeout 1s →
 *   `/odeme/basarili` veya `/odeme/basarisiz` (50/50 random).
 * - 3D Secure lozenge bilgi amaçlı; gerçek doğrulama yok.
 * - Kurumsal checkbox açıldığında Vergi No alanı zorunlu hale gelir.
 */
import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import { useNavigate, useSearchParams } from "react-router";
import {
  CreditCard,
  Lock,
  ShieldCheck,
  CalendarBlank,
  User as UserIcon,
  Buildings,
  Info,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import { MOCK_PLANS, getPlanById } from "~/modules/billing/lib/mock";
import type { PlanId } from "~/modules/billing/lib/types";

export const meta: MetaFunction = () => [
  { title: "Ödeme — Arsam" },
];

const TRY_FORMATTER = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 2,
});

const TRY_FORMATTER_INT = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

const VAT_RATE = 0.18;

function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function formatCvv(value: string): string {
  return value.replace(/\D/g, "").slice(0, 4);
}

const TR_CITIES = [
  "İstanbul",
  "Ankara",
  "İzmir",
  "Bursa",
  "Antalya",
  "Adana",
  "Konya",
  "Gaziantep",
  "Kayseri",
  "Trabzon",
];

export default function OdemeRoute() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const planParam = searchParams.get("plan") as PlanId | null;
  const plan = useMemo(() => {
    if (planParam) {
      const found = getPlanById(planParam);
      if (found) return found;
    }
    return MOCK_PLANS[2]; // default: Premium Üyelik
  }, [planParam]);

  // Form state
  const [holder, setHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [isCorporate, setIsCorporate] = useState(false);
  const [taxNo, setTaxNo] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = plan.price / (1 + VAT_RATE);
  const vat = plan.price - subtotal;
  const total = plan.price;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agreed || submitting) return;
    setSubmitting(true);
    // Mock: 50% başarı
    const success = Math.random() > 0.5;
    setTimeout(() => {
      navigate(success ? "/odeme/basarili" : "/odeme/basarisiz");
    }, 1000);
  }

  return (
    <>
      <Header />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        {/* Başlık */}
        <header>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Billing · M07 — Ödeme
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Ödeme bilgileri
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tüm ödemeler 3D Secure ile güvenli alınır. Kart bilgilerin Arsam
            tarafından saklanmaz.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]"
          noValidate
        >
          {/* Sol: Form */}
          <div className="flex flex-col gap-6 min-w-0">
            {/* 3D Secure lozenge */}
            <div className="rounded-2xl border border-border bg-muted/40 p-4 flex items-start gap-3">
              <ShieldCheck
                size={24}
                weight="duotone"
                className="text-foreground shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm">
                <p className="font-medium text-foreground">
                  3D Secure ile güvenli ödeme
                </p>
                <p className="text-muted-foreground mt-0.5 leading-relaxed">
                  Bankan tarafından gönderilen tek kullanımlık şifre ile işlem
                  doğrulanır.
                </p>
              </div>
            </div>

            {/* Kart bilgileri */}
            <section
              aria-label="Kart bilgileri"
              className="rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <CreditCard size={20} aria-hidden="true" />
                <h2 className="font-serif text-xl font-light tracking-tight text-foreground">
                  Kart bilgileri
                </h2>
              </div>

              <div className="mt-5 flex flex-col gap-4">
                <Field
                  id="holder"
                  label="Kart üzerindeki isim"
                  icon={<UserIcon size={16} aria-hidden="true" />}
                >
                  <input
                    id="holder"
                    type="text"
                    value={holder}
                    onChange={(e) => setHolder(e.target.value)}
                    placeholder="MEHMET AYDIN"
                    autoComplete="cc-name"
                    required
                    className={inputClass}
                  />
                </Field>

                <Field
                  id="card-number"
                  label="Kart numarası"
                  icon={<CreditCard size={16} aria-hidden="true" />}
                >
                  <input
                    id="card-number"
                    type="text"
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={(e) =>
                      setCardNumber(formatCardNumber(e.target.value))
                    }
                    placeholder="0000 0000 0000 0000"
                    autoComplete="cc-number"
                    required
                    className={inputClass}
                  />
                </Field>

                <div className="grid grid-cols-2 gap-3">
                  <Field
                    id="expiry"
                    label="SKT (AA/YY)"
                    icon={<CalendarBlank size={16} aria-hidden="true" />}
                  >
                    <input
                      id="expiry"
                      type="text"
                      inputMode="numeric"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      placeholder="12/28"
                      autoComplete="cc-exp"
                      required
                      className={inputClass}
                    />
                  </Field>
                  <Field
                    id="cvv"
                    label="CVV"
                    icon={<Lock size={16} aria-hidden="true" />}
                  >
                    <input
                      id="cvv"
                      type="text"
                      inputMode="numeric"
                      value={cvv}
                      onChange={(e) => setCvv(formatCvv(e.target.value))}
                      placeholder="123"
                      autoComplete="cc-csc"
                      required
                      className={inputClass}
                    />
                  </Field>
                </div>
              </div>
            </section>

            {/* Fatura adresi */}
            <section
              aria-label="Fatura adresi"
              className="rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <Buildings size={20} aria-hidden="true" />
                <h2 className="font-serif text-xl font-light tracking-tight text-foreground">
                  Fatura adresi
                </h2>
              </div>

              <div className="mt-5 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field id="city" label="İl">
                    <select
                      id="city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      className={inputClass}
                    >
                      <option value="">İl seç</option>
                      {TR_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="district" label="İlçe">
                    <input
                      id="district"
                      type="text"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder="Kadıköy"
                      required
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field id="address" label="Açık adres">
                  <textarea
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Mahalle, sokak, bina no, daire"
                    required
                    rows={3}
                    className={cn(inputClass, "min-h-[88px] resize-none")}
                  />
                </Field>

                {/* Kurumsal checkbox */}
                <label className="flex items-start gap-3 mt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isCorporate}
                    onChange={(e) => setIsCorporate(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-border accent-accent"
                  />
                  <span className="text-sm text-foreground">
                    Kurumsal fatura kesilsin
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      Vergi numarası ve şirket adı gerekir.
                    </span>
                  </span>
                </label>

                {isCorporate && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <Field id="company" label="Şirket adı">
                      <input
                        id="company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="ABC Tic. Ltd. Şti."
                        required={isCorporate}
                        className={inputClass}
                      />
                    </Field>
                    <Field id="tax-no" label="Vergi numarası">
                      <input
                        id="tax-no"
                        type="text"
                        inputMode="numeric"
                        value={taxNo}
                        onChange={(e) =>
                          setTaxNo(e.target.value.replace(/\D/g, "").slice(0, 11))
                        }
                        placeholder="1234567890"
                        required={isCorporate}
                        className={inputClass}
                      />
                    </Field>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Sağ: Sipariş özeti — sticky lg+ */}
          <aside className="lg:sticky lg:top-24 self-start">
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Sipariş özeti
              </p>
              <h2 className="mt-2 font-serif text-xl font-light tracking-tight text-foreground">
                {plan.name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                {plan.description}
              </p>

              <dl className="mt-5 flex flex-col gap-2.5 text-sm border-t border-border pt-4">
                <div className="flex items-baseline justify-between">
                  <dt className="text-muted-foreground">
                    Alt-toplam (1 × {plan.period})
                  </dt>
                  <dd className="text-foreground font-medium tabular-nums">
                    {TRY_FORMATTER.format(subtotal)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between">
                  <dt className="text-muted-foreground">KDV (%18)</dt>
                  <dd className="text-foreground tabular-nums">
                    {TRY_FORMATTER.format(vat)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-border pt-3 mt-1">
                  <dt className="font-medium text-foreground">Toplam</dt>
                  <dd className="font-serif text-2xl font-light text-foreground tabular-nums">
                    {TRY_FORMATTER_INT.format(total)}
                  </dd>
                </div>
              </dl>

              {/* Cayma hakkı notu */}
              <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                <Info size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  14 gün içinde cayma hakkına sahipsin. Aboneliği iptal
                  ettiğinde kalan dönem ücreti iade edilir.
                </span>
              </p>

              {/* Sözleşme onayı */}
              <label className="mt-4 flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 rounded border-border accent-accent"
                />
                <span className="text-xs text-foreground leading-relaxed">
                  Mesafeli sözleşme ve gizlilik politikasını okudum, onaylıyorum.
                </span>
              </label>

              {/* Submit */}
              <Button
                type="submit"
                disabled={submitting || !agreed}
                className="mt-5 w-full min-h-[48px] text-base"
              >
                {submitting ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-4 w-4 rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground animate-spin" />
                    İşleniyor...
                  </span>
                ) : (
                  <>
                    <Lock size={16} aria-hidden="true" />
                    {TRY_FORMATTER_INT.format(total)} öde
                  </>
                )}
              </Button>

              <p className="mt-3 text-center text-[10px] uppercase tracking-[0.16em] font-mono text-muted-foreground">
                256-bit SSL · PCI-DSS
              </p>
            </div>
          </aside>
        </form>
      </main>

      <Footer />
    </>
  );
}

// ---------------------------------------------------------------------------
// Field helper
// ---------------------------------------------------------------------------

const inputClass = cn(
  "w-full min-h-[44px] px-3.5 py-2.5 rounded-xl",
  "bg-background border border-border text-foreground text-base",
  "placeholder:text-muted-foreground/60",
  "focus:outline-none focus:border-foreground/40 focus:ring-2 focus:ring-ring focus:ring-offset-1 focus:ring-offset-card",
  "transition",
);

interface FieldProps {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

function Field({ id, label, icon, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="flex items-center gap-1.5 text-xs font-medium text-foreground"
      >
        {icon}
        <span>{label}</span>
      </label>
      {children}
    </div>
  );
}
