# Billing Modülü

**Domain:** Arsam'da para akışı — premium tarifeler (doping/vitrin/üyelik), ödeme ve faturalama, escrow işlem yönetimi, komisyon paylaşımı. M06 + M07 + M08 + M09 birleşik.

**Spec referansları (arsam-module-catalog'tan):**
- ../../../../arsam-module-catalog/docs/M06-doping-premium-yonetimi.html
- ../../../../arsam-module-catalog/docs/M07-odeme-faturalama.html
- ../../../../arsam-module-catalog/docs/M08-escrow-transaction-management.html
- ../../../../arsam-module-catalog/docs/M09-komisyon-revenue-sharing.html

**Sahip squad:**
- Billing Squad + Trust Squad (escrow için)

**Route'lar:**
| Path | Dosya | Açıklama |
|---|---|---|
| `/premium` | `routes/premium.tsx` | Premium tarife seçim sayfası (public) |
| `/odeme` | `routes/odeme.tsx` | Kart formu + sipariş özeti |
| `/odeme/basarili` | `routes/odeme.basarili.tsx` | Ödeme başarı ekranı |
| `/odeme/basarisiz` | `routes/odeme.basarisiz.tsx` | Ödeme başarısız ekranı |
| `/uye/odemeler` | `routes/uye.odemeler.tsx` | Ödeme geçmişi (üye) |
| `/uye/odemeler/:id/fatura` | `routes/uye.odemeler.$id.fatura.tsx` | E-arşiv fatura görüntüsü |
| `/uye/islemler` | `routes/uye.islemler.tsx` | Escrow işlemleri listesi |
| `/uye/islemler/:id` | `routes/uye.islemler.$id.tsx` | Escrow işlem detayı |

**Public API:**
- `Plan`, `Payment`, `Invoice`, `Transaction` tipleri (`lib/types.ts`)
- `PaymentStatus`, `TransactionStatus` enum tipleri
- `MOCK_PLANS`, `MOCK_PAYMENTS`, `MOCK_INVOICES`, `MOCK_TRANSACTIONS` (`lib/mock.ts`)
- Helper'lar: `getPlanById`, `getPaymentById`, `getInvoiceByPaymentId`, `getTransactionById`, `getCurrentUserPayments`, `getCurrentUserTransactions`

**Bağımlılıklar:**
- `~/shared/components/Header`, `~/shared/components/Footer`
- `~/shared/components/ui/{button,badge,card}`
- `~/shared/lib/utils` → `cn()`
- `@phosphor-icons/react/dist/ssr`
- (Gelecekte) `~/modules/identity/lib/mock` → `getCurrentUser()` kullanıcı bilgisi

**Mock veri dağılımı:**
- 4 plan: Vitrin (₺149/hafta), Doping (₺79/gün), Premium Üyelik (₺249/ay), Premium Yıllık (₺2.490/yıl)
- 10 ödeme: 6 Tamamlandı, 2 Beklemede, 1 İade Edildi, 1 Başarısız
- 4 fatura (3 tamamlandı + 1 iade ödemesi)
- 6 escrow işlem: 2 Aktif (Görüşme/Kaparo), 3 Tamamlandı, 1 Uyuşmazlıkta

**İş kuralları:**
- KDV %18 — alt-toplam üzerine eklenir, faturada ayrı satır.
- Tüm tutarlar TRY varsayılan; USD/EUR opsiyonel ama mock'ta yok.
- Ödeme formu mock — gerçek kart almaz; submit `setTimeout` ile yönlendirir (random success/fail).
- Escrow adım göstergesi 5 adım: Görüşme → Teklif → Kaparo → İmza/Tapu → Tamamlandı.
- Uyuşmazlık ayrı durum; herhangi bir adımda "Uyuşmazlık aç" eylemiyle açılabilir.
- Cayma hakkı: 14 gün (mesafeli sözleşmeler yönetmeliği) — fatura/ödeme sayfasında belirtilir.
- E-arşiv fatura formatı: hizmet kalemleri + KDV + toplam + müşteri/tedarikçi bilgisi.
- Komisyon paylaşımı (M09): satış değerinin %2'si — escrow detayında görünür, ödeme akışında değil.

**Tasarım kuralları:**
- 2-kolon layout (`/odeme` ve `/uye/islemler/:id`): mobil dikey tek kolon, `lg+` 2/3 kolon grid.
- Sticky sipariş özeti `/odeme`'de `lg:` ekranlarda.
- Kart formu mobile-first — her input min-h-[44px], font-size ≥ 16px (iOS zoom önleme).
- Ödeme başarı/başarısız ekranı `max-w-md` ortalı.
- Touch target ≥ 44×44px her interaktif element.
- `rounded-xl` button, `rounded-2xl` kart, `rounded-full` chip/avatar.
- Token kullan; hardcoded hex YOK; soğuk renk YOK; italik YOK.
