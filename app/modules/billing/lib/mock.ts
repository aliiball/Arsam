/**
 * Billing modülü mock verisi ve helper'lar.
 *
 * - 4 plan (Vitrin, Doping, Premium Üyelik, Premium Yıllık)
 * - 10 ödeme (6 Tamamlandı, 2 Beklemede, 1 İade, 1 Başarısız)
 * - 4 fatura (3 başarılı + 1 iade)
 * - 6 escrow işlem (2 aktif, 3 tamamlandı, 1 uyuşmazlıkta)
 * - 4 doping rozet
 *
 * `current user` mock olarak Mehmet Aydın (`usr_01HV9X2A0MEHMETAYDIN`) — listings
 * ve identity modülleriyle senkron.
 */
import type {
  Doping,
  Invoice,
  Payment,
  Plan,
  Transaction,
} from './types';

// ---------------------------------------------------------------------------
// Sabit: mock current user
// ---------------------------------------------------------------------------

/** identity modülündeki Mehmet Aydın user_id'siyle senkron */
export const CURRENT_USER_ID = 'usr_01HV9X2A0MEHMETAYDIN';

// ---------------------------------------------------------------------------
// Planlar
// ---------------------------------------------------------------------------

export const MOCK_PLANS: Plan[] = [
  {
    id: 'vitrin',
    name: 'Vitrin',
    price: 149,
    currency: 'TRY',
    period: 'hafta',
    description: 'Ana sayfada öne çıkar, ilk gözlerin sana çevrilmesini sağla.',
    features: [
      'Ana sayfa "Öne Çıkanlar" bölümünde 7 gün',
      'İlanına altın çerçeve ve "Vitrin" rozeti',
      'Liste başında sabit konum',
      'Sosyal medyada otomatik paylaşım',
      'Detaylı görüntülenme istatistiği',
    ],
  },
  {
    id: 'doping',
    name: 'Doping',
    price: 79,
    currency: 'TRY',
    period: 'gün',
    description:
      'Sıralamada 24 saat üstte kal — hızlı görünürlük, hızlı dönüş.',
    features: [
      'Arama sonuçlarında 24 saat üstte',
      '"Yeniden Yayında" rozeti',
      'Bölgesel öne çıkarma',
      'Anlık tıklanma takibi',
    ],
  },
  {
    id: 'premium-uyelik',
    name: 'Premium Üyelik',
    price: 249,
    currency: 'TRY',
    period: 'ay',
    description:
      'Ciddi satıcı/kiracılar için aylık paket. Sınırsız ilan + analitik.',
    features: [
      'Sınırsız aktif ilan hakkı',
      'Detaylı analitik panel (görüntülenme, mesaj, dönüşüm)',
      'Aylık 4 ücretsiz Doping hakkı',
      'Öncelikli müşteri desteği (4 saat içinde dönüş)',
      '"Premium Üye" rozeti profilde',
      'Mesajlarda okundu bilgisi',
    ],
    highlighted: true,
    badge: 'EN POPÜLER',
  },
  {
    id: 'premium-yillik',
    name: 'Premium Yıllık',
    price: 2490,
    currency: 'TRY',
    period: 'yıl',
    description:
      'Yıllık ödemede 2 ay hediye — emlak ofisleri ve seri yatırımcılar için.',
    features: [
      'Aylık planın tüm avantajları',
      '2 ay ücretsiz (toplam %17 indirim)',
      'Aylık 8 ücretsiz Doping hakkı',
      'Yıllık özel ekibinizden hesap yöneticisi',
      'API erişimi (gelişmekte)',
      'Yıllık özet raporu',
    ],
    badge: 'EN İYİ DEĞER',
  },
];

// ---------------------------------------------------------------------------
// Doping rozetleri
// ---------------------------------------------------------------------------

export const MOCK_DOPINGS: Doping[] = [
  {
    id: 'dop-acil',
    name: 'Acil Rozeti',
    price: 49,
    currency: 'TRY',
    duration_days: 7,
    description: 'İlanına "Acil" rozeti ekle, ciddi alıcıların dikkatini çek.',
    icon_label: 'Lightning',
  },
  {
    id: 'dop-vitrin',
    name: 'Vitrine Çık',
    price: 149,
    currency: 'TRY',
    duration_days: 7,
    description: 'Ana sayfanın vitrin alanında 7 gün boyunca yer al.',
    icon_label: 'Storefront',
  },
  {
    id: 'dop-ust',
    name: 'Liste Üstü',
    price: 79,
    currency: 'TRY',
    duration_days: 1,
    description: 'Arama sonuçlarında 24 saat boyunca en üstte kal.',
    icon_label: 'ArrowUp',
  },
  {
    id: 'dop-renk',
    name: 'Renkli Çerçeve',
    price: 39,
    currency: 'TRY',
    duration_days: 14,
    description: '14 gün ilan kartına özel renk çerçevesi ekle.',
    icon_label: 'Palette',
  },
];

// ---------------------------------------------------------------------------
// Ödemeler — 10 kayıt, current user'a 6'sı bağlı
// ---------------------------------------------------------------------------

export const MOCK_PAYMENTS: Payment[] = [
  {
    payment_id: 'pay_01HVAA001PREMIUMAY',
    user_id: CURRENT_USER_ID,
    plan_name: 'Premium Üyelik',
    plan_id: 'premium-uyelik',
    amount: 249,
    vat: 44.82,
    currency: 'TRY',
    status: 'Tamamlandı',
    created_at: '2026-05-01T09:14:00.000Z',
    card_last4: '4242',
    invoice_id: 'inv_01HVAA001PREMIUMAY',
  },
  {
    payment_id: 'pay_02HVAA002VITRIN',
    user_id: CURRENT_USER_ID,
    plan_name: 'Vitrin',
    plan_id: 'vitrin',
    amount: 149,
    vat: 26.82,
    currency: 'TRY',
    status: 'Tamamlandı',
    created_at: '2026-04-18T14:22:00.000Z',
    card_last4: '4242',
    invoice_id: 'inv_02HVAA002VITRIN',
  },
  {
    payment_id: 'pay_03HVAA003DOPING',
    user_id: CURRENT_USER_ID,
    plan_name: 'Doping',
    plan_id: 'doping',
    amount: 79,
    vat: 14.22,
    currency: 'TRY',
    status: 'Tamamlandı',
    created_at: '2026-04-12T11:05:00.000Z',
    card_last4: '4242',
    invoice_id: 'inv_03HVAA003DOPING',
  },
  {
    payment_id: 'pay_04HVAA004PREMIUMAY',
    user_id: CURRENT_USER_ID,
    plan_name: 'Premium Üyelik',
    plan_id: 'premium-uyelik',
    amount: 249,
    vat: 44.82,
    currency: 'TRY',
    status: 'Tamamlandı',
    created_at: '2026-04-01T08:30:00.000Z',
    card_last4: '4242',
    invoice_id: 'inv_04HVAA004PREMIUMAY',
  },
  {
    payment_id: 'pay_05HVAA005VITRINREF',
    user_id: CURRENT_USER_ID,
    plan_name: 'Vitrin',
    plan_id: 'vitrin',
    amount: 149,
    vat: 26.82,
    currency: 'TRY',
    status: 'İade Edildi',
    created_at: '2026-03-22T16:40:00.000Z',
    card_last4: '4242',
  },
  {
    payment_id: 'pay_06HVAA006PREMIUMAY',
    user_id: CURRENT_USER_ID,
    plan_name: 'Premium Üyelik',
    plan_id: 'premium-uyelik',
    amount: 249,
    vat: 44.82,
    currency: 'TRY',
    status: 'Tamamlandı',
    created_at: '2026-03-01T08:30:00.000Z',
    card_last4: '4242',
  },
  {
    payment_id: 'pay_07HVAA007PENDING',
    user_id: CURRENT_USER_ID,
    plan_name: 'Doping',
    plan_id: 'doping',
    amount: 79,
    vat: 14.22,
    currency: 'TRY',
    status: 'Beklemede',
    created_at: '2026-05-09T22:15:00.000Z',
    card_last4: '5544',
  },
  {
    payment_id: 'pay_08HVAA008FAIL',
    user_id: CURRENT_USER_ID,
    plan_name: 'Premium Yıllık',
    plan_id: 'premium-yillik',
    amount: 2490,
    vat: 448.2,
    currency: 'TRY',
    status: 'Başarısız',
    created_at: '2026-05-08T19:50:00.000Z',
    card_last4: '0009',
  },
  {
    payment_id: 'pay_09HVAA009OTHER',
    user_id: 'usr_04HV9X2D0BOGAZICIEM',
    plan_name: 'Premium Yıllık',
    plan_id: 'premium-yillik',
    amount: 2490,
    vat: 448.2,
    currency: 'TRY',
    status: 'Tamamlandı',
    created_at: '2026-02-15T10:00:00.000Z',
    card_last4: '1111',
  },
  {
    payment_id: 'pay_10HVAA010PENDING',
    user_id: 'usr_07HV9X2G0HASANDEMIR',
    plan_name: 'Premium Üyelik',
    plan_id: 'premium-uyelik',
    amount: 249,
    vat: 44.82,
    currency: 'TRY',
    status: 'Beklemede',
    created_at: '2026-05-09T13:25:00.000Z',
    card_last4: '8742',
  },
];

// ---------------------------------------------------------------------------
// Faturalar — 4 fatura, ödeme statüsü Tamamlandı olanlar için
// ---------------------------------------------------------------------------

export const MOCK_INVOICES: Invoice[] = [
  {
    invoice_id: 'inv_01HVAA001PREMIUMAY',
    payment_id: 'pay_01HVAA001PREMIUMAY',
    invoice_number: 'ARS-2026-000142',
    issue_date: '2026-05-01T09:14:00.000Z',
    customer_name: 'Mehmet Aydın',
    customer_address:
      'Caferağa Mah. Moda Cad. No:34 Daire:7 Kadıköy / İstanbul',
    items: [
      {
        description: 'Premium Üyelik — Mayıs 2026',
        quantity: 1,
        unit_price: 211.02,
        amount: 211.02,
      },
    ],
    subtotal: 211.02,
    vat: 37.98,
    total: 249,
    currency: 'TRY',
  },
  {
    invoice_id: 'inv_02HVAA002VITRIN',
    payment_id: 'pay_02HVAA002VITRIN',
    invoice_number: 'ARS-2026-000131',
    issue_date: '2026-04-18T14:22:00.000Z',
    customer_name: 'Mehmet Aydın',
    customer_address:
      'Caferağa Mah. Moda Cad. No:34 Daire:7 Kadıköy / İstanbul',
    items: [
      {
        description: 'Vitrin Paketi — 1 Hafta',
        quantity: 1,
        unit_price: 126.27,
        amount: 126.27,
      },
    ],
    subtotal: 126.27,
    vat: 22.73,
    total: 149,
    currency: 'TRY',
  },
  {
    invoice_id: 'inv_03HVAA003DOPING',
    payment_id: 'pay_03HVAA003DOPING',
    invoice_number: 'ARS-2026-000128',
    issue_date: '2026-04-12T11:05:00.000Z',
    customer_name: 'Mehmet Aydın',
    customer_address:
      'Caferağa Mah. Moda Cad. No:34 Daire:7 Kadıköy / İstanbul',
    items: [
      {
        description: 'Doping — 1 Gün',
        quantity: 1,
        unit_price: 66.95,
        amount: 66.95,
      },
    ],
    subtotal: 66.95,
    vat: 12.05,
    total: 79,
    currency: 'TRY',
  },
  {
    invoice_id: 'inv_04HVAA004PREMIUMAY',
    payment_id: 'pay_04HVAA004PREMIUMAY',
    invoice_number: 'ARS-2026-000119',
    issue_date: '2026-04-01T08:30:00.000Z',
    customer_name: 'Mehmet Aydın',
    customer_address:
      'Caferağa Mah. Moda Cad. No:34 Daire:7 Kadıköy / İstanbul',
    items: [
      {
        description: 'Premium Üyelik — Nisan 2026',
        quantity: 1,
        unit_price: 211.02,
        amount: 211.02,
      },
    ],
    subtotal: 211.02,
    vat: 37.98,
    total: 249,
    currency: 'TRY',
  },
];

// ---------------------------------------------------------------------------
// Escrow işlemleri — 6 kayıt
// ---------------------------------------------------------------------------

export const MOCK_TRANSACTIONS: Transaction[] = [
  // 1) Aktif — Kaparo aşaması, current user Alıcı
  {
    transaction_id: 'txn_01HVBB001LEVENT',
    type: 'Satış',
    status: 'Kaparo',
    listing_id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
    listing_title: "Beşiktaş Levent'te Boğaz Manzaralı 3+1 Lüks Daire",
    listing_address: 'Levent Mah., Beşiktaş / İstanbul',
    buyer_name: 'Mehmet Aydın',
    seller_name: 'Boğaziçi Emlak',
    amount: 18500000,
    currency: 'TRY',
    deposit_amount: 925000,
    deposit_paid: true,
    commission_rate: 2,
    contract_signed: false,
    created_at: '2026-04-25T10:00:00.000Z',
    updated_at: '2026-05-08T15:30:00.000Z',
    current_user_role: 'Alıcı',
    timeline: [
      {
        date: '2026-04-25T10:00:00.000Z',
        event: 'Görüşme başlatıldı',
        actor: 'Mehmet Aydın',
        note: 'İlana mesaj atıldı, taraf yanıtladı.',
      },
      {
        date: '2026-04-29T14:20:00.000Z',
        event: 'Teklif iletildi',
        actor: 'Mehmet Aydın',
        note: 'Listelenen fiyat üzerinden teklif.',
      },
      {
        date: '2026-05-02T09:10:00.000Z',
        event: 'Teklif kabul edildi',
        actor: 'Boğaziçi Emlak',
      },
      {
        date: '2026-05-08T15:30:00.000Z',
        event: 'Kaparo yatırıldı',
        actor: 'Mehmet Aydın',
        note: 'Escrow hesabına ₺925.000 transferi onaylandı.',
      },
    ],
  },

  // 2) Aktif — İmza Bekleniyor, current user Alıcı, Kira
  {
    transaction_id: 'txn_02HVBB002BESIKTAS',
    type: 'Kira',
    status: 'İmza Bekleniyor',
    listing_id: 'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e',
    listing_title: 'Beşiktaş Etiler 2+1 Eşyalı Kiralık',
    listing_address: 'Etiler Mah., Beşiktaş / İstanbul',
    buyer_name: 'Mehmet Aydın',
    seller_name: 'Ayşe Kara',
    amount: 35000,
    currency: 'TRY',
    deposit_amount: 70000,
    deposit_paid: true,
    commission_rate: 4.17,
    contract_signed: false,
    created_at: '2026-05-01T13:00:00.000Z',
    updated_at: '2026-05-09T11:00:00.000Z',
    current_user_role: 'Alıcı',
    timeline: [
      {
        date: '2026-05-01T13:00:00.000Z',
        event: 'Görüşme başlatıldı',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2026-05-04T10:00:00.000Z',
        event: 'Teklif kabul edildi',
        actor: 'Ayşe Kara',
      },
      {
        date: '2026-05-06T16:45:00.000Z',
        event: '2 ay depozito + 1 ay peşin kira yatırıldı',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2026-05-09T11:00:00.000Z',
        event: 'Sözleşme taslağı hazırlandı',
        actor: 'Arsam Sistem',
        note: 'E-imza için tarafların onayı bekleniyor.',
      },
    ],
  },

  // 3) Tamamlandı — Satış
  {
    transaction_id: 'txn_03HVBB003CANKAYA',
    type: 'Satış',
    status: 'Tamamlandı',
    listing_id: 'g7h8i9j0-k1l2-4m3n-4o5p-6q7r8s9t0u1v',
    listing_title: 'Çankaya Oran 4+1 Müstakil Villa',
    listing_address: 'Oran Mah., Çankaya / Ankara',
    buyer_name: 'Mehmet Aydın',
    seller_name: 'Hasan Demir',
    amount: 12750000,
    currency: 'TRY',
    deposit_amount: 637500,
    deposit_paid: true,
    commission_rate: 2,
    contract_signed: true,
    signed_at: '2026-02-28T14:00:00.000Z',
    created_at: '2026-01-12T09:30:00.000Z',
    updated_at: '2026-03-05T16:00:00.000Z',
    current_user_role: 'Alıcı',
    timeline: [
      {
        date: '2026-01-12T09:30:00.000Z',
        event: 'Görüşme başlatıldı',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2026-01-20T11:00:00.000Z',
        event: 'Teklif kabul edildi',
        actor: 'Hasan Demir',
      },
      {
        date: '2026-02-05T13:30:00.000Z',
        event: 'Kaparo yatırıldı',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2026-02-28T14:00:00.000Z',
        event: 'Sözleşme imzalandı',
        actor: 'Her iki taraf',
      },
      {
        date: '2026-03-05T16:00:00.000Z',
        event: 'Tapu devri tamamlandı',
        actor: 'Tapu Müdürlüğü',
        note: 'Komisyon (%2 = ₺255.000) Arsam tarafından tahsil edildi.',
      },
    ],
  },

  // 4) Tamamlandı — Kira
  {
    transaction_id: 'txn_04HVBB004CESME',
    type: 'Kira',
    status: 'Tamamlandı',
    listing_id: 'l5m6n7o8-p9q0-4r1s-2t3u-4v5w6x7y8z9a',
    listing_title: 'Çeşme Alaçatı Yazlık 3+1',
    listing_address: 'Alaçatı, Çeşme / İzmir',
    buyer_name: 'Mehmet Aydın',
    seller_name: 'Marina Real Estate',
    amount: 85000,
    currency: 'TRY',
    deposit_amount: 170000,
    deposit_paid: true,
    commission_rate: 4.17,
    contract_signed: true,
    signed_at: '2025-12-20T10:30:00.000Z',
    created_at: '2025-12-10T08:00:00.000Z',
    updated_at: '2025-12-22T12:00:00.000Z',
    current_user_role: 'Alıcı',
    timeline: [
      {
        date: '2025-12-10T08:00:00.000Z',
        event: 'Görüşme başlatıldı',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2025-12-15T15:00:00.000Z',
        event: 'Teklif kabul edildi',
        actor: 'Marina Real Estate',
      },
      {
        date: '2025-12-18T11:20:00.000Z',
        event: 'Depozito + peşin kira yatırıldı',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2025-12-20T10:30:00.000Z',
        event: 'Sözleşme imzalandı',
        actor: 'Her iki taraf',
      },
      {
        date: '2025-12-22T12:00:00.000Z',
        event: 'Anahtar teslimi tamamlandı',
        actor: 'Marina Real Estate',
      },
    ],
  },

  // 5) Tamamlandı — Satıcı tarafı
  {
    transaction_id: 'txn_05HVBB005KADIKOY',
    type: 'Satış',
    status: 'Tamamlandı',
    listing_id: 'd4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a',
    listing_title: 'Kadıköy Caferağa 2+1 Klasik Daire',
    listing_address: 'Caferağa Mah., Kadıköy / İstanbul',
    buyer_name: 'Cem Özkan',
    seller_name: 'Mehmet Aydın',
    amount: 6800000,
    currency: 'TRY',
    deposit_amount: 340000,
    deposit_paid: true,
    commission_rate: 2,
    contract_signed: true,
    signed_at: '2025-11-08T13:00:00.000Z',
    created_at: '2025-10-15T09:00:00.000Z',
    updated_at: '2025-11-12T17:30:00.000Z',
    current_user_role: 'Satıcı',
    timeline: [
      {
        date: '2025-10-15T09:00:00.000Z',
        event: 'Görüşme başlatıldı',
        actor: 'Cem Özkan',
      },
      {
        date: '2025-10-22T14:00:00.000Z',
        event: 'Teklif kabul edildi',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2025-10-30T11:00:00.000Z',
        event: 'Kaparo yatırıldı',
        actor: 'Cem Özkan',
      },
      {
        date: '2025-11-08T13:00:00.000Z',
        event: 'Sözleşme imzalandı',
        actor: 'Her iki taraf',
      },
      {
        date: '2025-11-12T17:30:00.000Z',
        event: 'Tapu devri tamamlandı',
        actor: 'Tapu Müdürlüğü',
      },
    ],
  },

  // 6) Uyuşmazlıkta — Satış, kaparo iadesi tartışması
  {
    transaction_id: 'txn_06HVBB006DISPUTE',
    type: 'Satış',
    status: 'Uyuşmazlıkta',
    listing_id: 'q1r2s3t4-u5v6-4w7x-8y9z-0a1b2c3d4e5f',
    listing_title: 'Bursa Nilüfer 3+1 Yeni Yapı Daire',
    listing_address: 'Görükle, Nilüfer / Bursa',
    buyer_name: 'Mehmet Aydın',
    seller_name: 'Plaza Properties',
    amount: 4250000,
    currency: 'TRY',
    deposit_amount: 212500,
    deposit_paid: true,
    commission_rate: 2,
    contract_signed: false,
    created_at: '2026-03-10T11:00:00.000Z',
    updated_at: '2026-04-30T15:45:00.000Z',
    current_user_role: 'Alıcı',
    timeline: [
      {
        date: '2026-03-10T11:00:00.000Z',
        event: 'Görüşme başlatıldı',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2026-03-18T13:30:00.000Z',
        event: 'Teklif kabul edildi',
        actor: 'Plaza Properties',
      },
      {
        date: '2026-03-25T10:15:00.000Z',
        event: 'Kaparo yatırıldı',
        actor: 'Mehmet Aydın',
      },
      {
        date: '2026-04-15T16:00:00.000Z',
        event: 'Satıcı tapu randevusuna gelmedi',
        actor: 'Sistem',
        note: 'Alıcı tarafından bildirildi.',
      },
      {
        date: '2026-04-30T15:45:00.000Z',
        event: 'Uyuşmazlık açıldı',
        actor: 'Mehmet Aydın',
        note: "Kaparo iadesi talep edildi. Çözüm Merkezi'ne yönlendirildi.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Helper'lar
// ---------------------------------------------------------------------------

export function getPlanById(id: string): Plan | undefined {
  return MOCK_PLANS.find((p) => p.id === id);
}

export function getPaymentById(id: string): Payment | undefined {
  return MOCK_PAYMENTS.find((p) => p.payment_id === id);
}

export function getInvoiceByPaymentId(payment_id: string): Invoice | undefined {
  return MOCK_INVOICES.find((i) => i.payment_id === payment_id);
}

export function getInvoiceById(id: string): Invoice | undefined {
  return MOCK_INVOICES.find((i) => i.invoice_id === id);
}

export function getTransactionById(id: string): Transaction | undefined {
  return MOCK_TRANSACTIONS.find((t) => t.transaction_id === id);
}

/** Current user'a ait ödemeler — yeniden eskiye sıralı */
export function getCurrentUserPayments(): Payment[] {
  return MOCK_PAYMENTS.filter((p) => p.user_id === CURRENT_USER_ID).sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
}

/** Current user'a ait escrow işlemleri — yeniden eskiye sıralı */
export function getCurrentUserTransactions(): Transaction[] {
  return MOCK_TRANSACTIONS.filter(
    (t) => t.buyer_name === 'Mehmet Aydın' || t.seller_name === 'Mehmet Aydın',
  ).sort(
    (a, b) =>
      new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
  );
}

/**
 * Status'a göre badge varyantı.
 * - Tamamlandı: default (accent)
 * - Beklemede / Görüşme / Teklif / Kaparo / İmza Bekleniyor / Tapu: secondary
 * - İade Edildi: outline
 * - Başarısız / Uyuşmazlıkta: ghost
 */
export function paymentStatusVariant(
  status: Payment['status'],
): 'default' | 'secondary' | 'outline' | 'ghost' {
  switch (status) {
    case 'Tamamlandı':
      return 'default';
    case 'Beklemede':
      return 'secondary';
    case 'İade Edildi':
      return 'outline';
    case 'Başarısız':
      return 'ghost';
  }
}

export function transactionStatusVariant(
  status: Transaction['status'],
): 'default' | 'secondary' | 'outline' | 'ghost' {
  switch (status) {
    case 'Tamamlandı':
      return 'default';
    case 'Görüşme':
    case 'Teklif':
    case 'Kaparo':
    case 'İmza Bekleniyor':
    case 'Tapu':
      return 'secondary';
    case 'Uyuşmazlıkta':
      return 'ghost';
  }
}

/** Escrow 5 ana adım — current status'tan hangisine kadar tamamlandığını döner. */
export const TRANSACTION_STEPS = [
  'Görüşme',
  'Teklif',
  'Kaparo',
  'İmza Bekleniyor',
  'Tapu',
] as const;

export function getStepIndex(status: Transaction['status']): number {
  if (status === 'Tamamlandı') return TRANSACTION_STEPS.length;
  if (status === 'Uyuşmazlıkta') return -1;
  return TRANSACTION_STEPS.indexOf(status as (typeof TRANSACTION_STEPS)[number]);
}
