# Content Modülü

**Domain:** Arsam'da içerik & SEO — blog yazıları, uzun-form rehberler ve şehir/kategori bazlı SEO landing sayfaları. M16 + (M17 yer tutucusu) birleşik.

**Spec referansları (arsam-module-catalog'tan):**
- ../../../../arsam-module-catalog/docs/M16-icerik-seo.html

**Sahip squad:**
- Content & Growth Squad

**Route'lar:**
| Path | Dosya | Açıklama |
|---|---|---|
| `/blog` | `routes/blog._index.tsx` | Blog ana sayfası — kategori filtreleri + yazı kartları |
| `/blog/:slug` | `routes/blog.$slug.tsx` | Tek blog yazısı detayı + ilgili ilanlar |
| `/kategori/:slug` | `routes/kategori.$slug.tsx` | SEO landing — `/kategori/satilik-daire-istanbul` |
| `/rehber/:slug` | `routes/rehber.$slug.tsx` | Uzun-form rehber, adımlı + sticky TOC |

**Public API:**
- `BlogPost`, `BlogCategory`, `Guide` tipleri (`lib/types.ts`)
- `MOCK_BLOG_POSTS`, `MOCK_GUIDES` (`lib/mock.ts`)
- Helper'lar: `getBlogPostBySlug`, `getGuideBySlug`, `getRelatedPosts`, `getPostsByCategory`, `getFeaturedPost`, `parseCategorySlug`

**Bağımlılıklar:**
- `~/shared/components/Header`, `~/shared/components/Footer`
- `~/shared/components/ui/{button,badge,card}`
- `~/shared/lib/utils` → `cn()`
- `@phosphor-icons/react/dist/ssr`
- `~/modules/listings/lib/mock` → `MOCK_LISTINGS` (ilgili ilan grid'i)
- `~/modules/listings/components/ListingCard` → blog yazılarına gömülü ilan kartları

**Mock veri dağılımı:**
- 6 blog yazısı (2'si öne çıkan/featured): Tapu, Kredi, Yatırım, Şehir, İç Tasarım, Vergi kategorilerinden birer örnek.
- 4 uzun-form rehber: Konut kredisi, Tapu işlemleri, İlk ev alıcısı, Yatırım amaçlı emlak.

**İş kuralları:**
- Tüm içerik Türkçe ve gerçekçi — Lorem ipsum YOK.
- Blog yazılarında 8-10 paragraf, en az 2 alt başlık ve 1 alıntı (italik YASAK; `font-medium` kullan).
- Rehberde adımlar (`steps[]`); en az 5 adım önerilir; sticky TOC desktop sol panel.
- `/kategori/:slug` slug formatı: `<transaction_type>-<alt_kategori>-<il>` — örn. `satilik-daire-istanbul`.
- Kategori SEO landing `MOCK_LISTINGS`'den filtre uygular; SSS + bölge linkleri dahil.

**Tasarım kuralları:**
- Mobile-first; touch target ≥ 44×44px.
- Gradient placeholder hero görselleri (token-uyumlu, `bg-gradient-to-br from-accent/40 to-muted/60`).
- `prose`-tarzı tipografi: paragraf `text-base sm:text-lg leading-relaxed`, h2 `font-serif text-2xl sm:text-3xl`.
- Alıntı: `border-l-4 border-accent pl-4 font-medium text-foreground/90` — italik YOK.
- `rounded-2xl` kart, `rounded-xl` button, `rounded-full` chip.
- Token kullan; hardcoded hex YOK; soğuk renk YOK; italik YOK.
