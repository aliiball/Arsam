# Analytics Modülü

**Domain:** Arsam'da üye analitiği ve iş zekası — ilan performansı, görüntülenme/favori/mesaj metrikleri, kaynak analizi ve kayıtlı arama bildirimleri. M15.

**Spec referansları (arsam-module-catalog'tan):**
- ../../../../arsam-module-catalog/docs/M15-analitik-bi.html

**Sahip squad:**
- Analytics & Growth Squad

**Route'lar:**
| Path | Dosya | Açıklama |
|---|---|---|
| `/uye/analitik` | `routes/uye.analitik.tsx` | Üye analitik dashboard — KPI kartlar, MiniChart trendler, kaynak dağılımı, top ilanlar |
| `/uye/kayitli-aramalar` | `routes/uye.kayitli-aramalar.tsx` | Kayıtlı aramalar listesi + bildirim sıklığı yönetimi |

**Public API:**
- `UserAnalytics`, `SavedSearch`, `NotificationFreq`, `ViewSource` tipleri (`lib/types.ts`)
- `MOCK_USER_ANALYTICS`, `MOCK_SAVED_SEARCHES` (`lib/mock.ts`)
- Helper'lar: `getCurrentUserAnalytics`, `getSavedSearches`, `getSavedSearchById`

**Bağımlılıklar:**
- `~/shared/components/Header`, `~/shared/components/Footer`
- `~/shared/components/ui/{button,badge,card}` + `~/shared/components/ui/mini-chart`
- `~/shared/lib/utils` → `cn()`
- `@phosphor-icons/react/dist/ssr`
- `~/modules/listings/components/ListingCard` → "en çok görüntülenen ilanlar" listesi
- `~/modules/listings/lib/mock` → `MOCK_LISTINGS` (top listings için referans)

**Mock veri dağılımı:**
- 1 `UserAnalytics`: toplam 12.450 görüntülenme, %8 hafta delta, 340 favori, 28 mesaj, %67 doping etkinliği. 7 günlük seri (görüntülenme + mesaj). 5 top listing. 5 görüntülenme kaynağı (Arama, Harita, Direkt, Sosyal, Diğer).
- 5 kayıtlı arama (İstanbul satılık 3+1, Antalya kiralık yazlık, vs.) — bildirim sıklığı çeşitli.

**İş kuralları:**
- Tüm sayılar mock; backend yok.
- MiniChart kullanılır: günlük görüntülenme ve mesaj trendi.
- Görüntülenme kaynağı dağılımı: stacked bar tarzı yatay kart sırası.
- "Detaylı rapor indir" CTA mock; alert yapar.
- Kayıtlı arama silinince listeden state ile çıkar; ekleme yok (zaten ilan listesinde "Aramayı kaydet" var).

**Tasarım kuralları:**
- Mobile-first; üst KPI grid: 2 kolon mobil → 4 kolon `sm+`.
- MiniChart `max-w-sm`; iki tane yan yana `lg+`; tek altta `<lg`.
- Tablo yerine kart listesi mobilde; desktop'ta tablo grid.
- Touch target ≥ 44×44px her interaktif element.
- Token kullan; hardcoded hex YOK; soğuk renk YOK; italik YOK.
