/**
 * Billing modülü tip tanımları.
 * M06 (Doping/Premium) + M07 (Ödeme/Faturalama) + M08 (Escrow) + M09 (Komisyon)
 * için Plan, Payment, Invoice ve Transaction tiplerini içerir.
 */

/** Premium tarife kimlikleri — sabit liste */
export type PlanId =
  | 'vitrin'
  | 'doping'
  | 'premium-uyelik'
  | 'premium-yillik';

/** Para birimi */
export type Currency = 'TRY' | 'USD' | 'EUR';

/** Bir ödemenin yaşam döngüsü durumu */
export type PaymentStatus =
  | 'Tamamlandı'
  | 'Beklemede'
  | 'İade Edildi'
  | 'Başarısız';

/** Escrow işleminin yaşam döngüsü durumu — 5 ana adım + Uyuşmazlık */
export type TransactionStatus =
  | 'Görüşme'
  | 'Teklif'
  | 'Kaparo'
  | 'İmza Bekleniyor'
  | 'Tapu'
  | 'Tamamlandı'
  | 'Uyuşmazlıkta';

/** Premium tarife planı — `/premium` sayfasında listelenir */
export interface Plan {
  id: PlanId;
  name: string;
  /** Birim fiyat (KDV hariç değil — gösterim toplam) */
  price: number;
  currency: Currency;
  /** Faturalama dönemi */
  period: 'gün' | 'hafta' | 'ay' | 'yıl';
  /** Kısa pazarlama açıklaması — kart altyazısı */
  description: string;
  /** Madde madde özellikler — kart içinde liste */
  features: string[];
  /** Vurgulu kart (ortadaki, "popüler" rozetli) */
  highlighted?: boolean;
  /** Üst rozet metni — örn. "EN POPÜLER", "EN İYİ DEĞER" */
  badge?: string;
}

/** Tek ödeme kaydı — kart işlemi sonrası oluşur */
export interface Payment {
  payment_id: string;
  user_id: string;
  /** İlgili planın görünen adı */
  plan_name: string;
  /** PlanId — fatura kaleminde kullanılır */
  plan_id?: PlanId;
  amount: number;
  /** KDV dahil toplam */
  vat: number;
  currency: Currency;
  status: PaymentStatus;
  /** ISO 8601 */
  created_at: string;
  /** Kart son 4 hane — masked */
  card_last4: string;
  /** Bağlı fatura — yoksa fatura kesilmemiş */
  invoice_id?: string;
}

/** E-arşiv fatura kaydı */
export interface Invoice {
  invoice_id: string;
  payment_id: string;
  /** Fatura numarası — `ARS-2026-XXXXXX` */
  invoice_number: string;
  /** ISO 8601 */
  issue_date: string;
  customer_name: string;
  customer_address: string;
  customer_tax_no?: string;
  items: { description: string; quantity: number; unit_price: number; amount: number }[];
  subtotal: number;
  vat: number;
  total: number;
  currency: Currency;
}

/** Escrow taraf bilgisi (alıcı/satıcı) */
export interface TransactionParty {
  user_id: string;
  name: string;
  role: 'Alıcı' | 'Satıcı';
}

/** Escrow zaman çizgisi olayı */
export interface TransactionEvent {
  /** ISO 8601 */
  date: string;
  /** Olay başlığı — örn. "Kaparo yatırıldı" */
  event: string;
  /** Olayı tetikleyen taraf */
  actor: string;
  /** Açıklama / detay */
  note?: string;
}

/** Escrow işlem kaydı — alıcı + satıcı + ilan + ödeme planı */
export interface Transaction {
  transaction_id: string;
  type: 'Satış' | 'Kira';
  status: TransactionStatus;
  listing_id: string;
  listing_title: string;
  listing_address: string;
  /** Karşı taraf adları (current user perspektifinden) */
  buyer_name: string;
  seller_name: string;
  /** Toplam işlem tutarı */
  amount: number;
  currency: Currency;
  /** Kaparo / depozit tutarı */
  deposit_amount: number;
  /** Kaparo ödendi mi? */
  deposit_paid: boolean;
  /** Komisyon oranı (% — M09) */
  commission_rate: number;
  /** Sözleşme e-imza durumu */
  contract_signed: boolean;
  /** ISO 8601 */
  signed_at?: string;
  /** ISO 8601 */
  created_at: string;
  /** ISO 8601 */
  updated_at: string;
  /** Sıralı zaman çizgisi (eskiden → yeni) */
  timeline: TransactionEvent[];
  /** Mevcut kullanıcının rolü */
  current_user_role: 'Alıcı' | 'Satıcı';
}

/** Doping rozet seçeneği — `/premium` sayfasındaki ürünler */
export interface Doping {
  id: string;
  name: string;
  price: number;
  currency: Currency;
  duration_days: number;
  description: string;
  icon_label: string;
}
