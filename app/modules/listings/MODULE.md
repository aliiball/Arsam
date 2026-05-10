# Listings Modülü

**Domain:** Sahibinden tarzı emlak portalında ilan görüntüleme ve arama.

**Spec referansları (arsam-module-catalog'tan):**
- ../../../../arsam-module-catalog/docs/M01-ilan-yonetimi.html
- ../../../../arsam-module-catalog/docs/M13-arama-kesif.html
- ../../../../arsam-module-catalog/docs/M14-harita-gis.html

**Sahip squad:**
- ../../../../arsam-module-catalog/docs/squad-listings-squad.html

**Route'lar:**
| Path | Dosya | Açıklama |
|---|---|---|
| `/ilan` | `routes/ilan._index.tsx` | İlan listesi (filtre + grid) |
| `/ilan/:slug` | `routes/ilan.$slug.tsx` | Tek ilan detayı |
| `/harita` | `routes/harita.tsx` | Harita araması (Leaflet cluster) |

**Public API:**
- `Listing` tipi (`lib/types.ts`)
- `ListingFilter`, `ListingSortBy` tipleri
- `<ListingCard />`, `<FilterPanel />`, `<ListingMap />` (`components/`)
- `MOCK_LISTINGS` ve filtreleme yardımcıları (`lib/mock.ts`)

**Bağımlılıklar:**
- `~/shared/*` (UI primitive, layout, utils)
- Hiçbir başka modüle bağımlı değil

**Mock veri:**
30+ Türk emlak gerçekliğine uygun ilan. Şehirler: İstanbul, Ankara, İzmir, Bursa, Antalya. Karışık (Konut: Daire/Villa/Müstakil), Satılık + Kiralık, fiyat aralığı geniş (₺3.500 ay/kira → ₺25M satılık).

**İş kuralları:**
- m2_brut ≥ m2_net
- Yayında ilanlar listede görünür; Taslak/Pasif/Süresi Doldu görünmez
- Para birimi: çoğunluk TRY, 2-3 USD/EUR örnek
- konum_gizle: true → mahalleyi göster, sokak/bina_no gösterme
- vitrin: ilk sıraya çıkar; acil: badge gösterilir
