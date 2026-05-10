# Arsam

Sahibinden tarzı emlak ilan platformu — **mobile-first**, **frontend-only**, **modüler monolit**.

**Tech:** React Router v7 (SPA) · TypeScript · Tailwind 3 · Flowbite · SCSS · Phosphor Icons · Recharts · Inter / Lora / JetBrains Mono.

---

## Hızlı başlangıç

```bash
npm install
npm run dev          # localhost:5173
```

---

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Dev sunucusu (port 5173) |
| `npm run dev:clean` | Cache temizle + dev |
| `npm run build` | Production build |
| `npm run typecheck` | RR7 typegen + TypeScript kontrol |
| `npm run clean` | Cache + build temizle |

---

## Mevcut sayfalar

| Path | Açıklama |
|---|---|
| `/` | Ana sayfa — hero search + öne çıkan ilanlar + popüler şehirler + kategoriler |
| `/ilan` | İlan listesi — filtre + sort + grid/list |
| `/ilan/:slug` | İlan detayı — galeri + lightbox + benzer ilanlar |
| `/harita` | Harita araması — pin + selected card |
| `*` | 404 sayfası |

---

## Modüller

| Modül | Durum | Sayfalar |
|---|---|---|
| `listings` | ✅ Hazır | `/ilan`, `/ilan/:slug`, `/harita` |
| `identity` | ❌ Eksik | `/giris`, `/kaydol`, `/profil/:username`, `/uye/hesabim` |
| `trust` | ❌ Eksik | Moderasyon, fraud admin sayfaları |
| `billing` | ❌ Eksik | `/premium`, `/odeme`, `/uye/odemeler`, `/uye/islemler` |
| `support` | ❌ Eksik | `/destek`, `/uye/destek/biletler` |
| `messaging` | ❌ Eksik | `/uye/gelen-kutusu`, `/uye/bildirimler` |
| `analytics` | ❌ Eksik | `/uye/analitik`, admin BI |
| `content` | ❌ Eksik | `/blog`, `/kategori/:slug`, `/rehber/:slug` |
| `compliance` | ❌ Eksik | `/privacy`, `/terms`, `/aydinlatma`, `/iz-sil` |
| `platform` | ❌ Eksik | Admin sistem ayarları |

---

## Klasör yapısı (modüler monolit)

```
arsam/
├── CLAUDE.md             AI yönergesi
├── design.md             Tasarım kuralları (workshop'tan kopya)
├── README.md
├── package.json
└── app/
    ├── root.tsx
    ├── routes.ts          Modül route'ları + global route'lar burada birleşir
    ├── routes/            ← Global sayfalar
    │   ├── _index.tsx     Ana sayfa
    │   └── $.tsx          404
    ├── shared/            ← Cross-cutting concerns
    │   ├── components/    Header, Footer, ui/
    │   ├── lib/utils.ts
    │   ├── styles/
    │   └── contexts/      (gelecek)
    └── modules/
        └── listings/      ✅
            ├── MODULE.md
            ├── routes.ts
            ├── routes/
            ├── components/
            └── lib/
                ├── types.ts
                └── mock.ts (36 örnek ilan)
```

---

## Sayfa nasıl sipariş edilir?

> Arsam'da `<modül>` modülünde `<sayfa>` oluştur — `<içerik açıklaması>`.

Örnek:

> Arsam'da `identity` modülünde `giris` sayfası oluştur — email/şifre formu, "Şifremi unuttum" linki, sosyal login butonları, kayıt sayfasına yönlendirme.

---

## Tasarım sistemi özeti

- **Renk:** Warm cream/brown — light: krem zemin + dark coffee accent; dark: warm brown + krem accent.
- **Tipografi:** Inter (gövde), Lora (başlıklar), JetBrains Mono (etiket). İtalik yasak.
- **Glassmorphism:** Sınırlı — header/dock/modal.
- **Köşe:** `rounded-xl` buton, `rounded-2xl` kart, `rounded-full` chip.

Detay: `design.md`.

---

## İlgili klasörler

- `../workshop/` — İç araç/atölye. AI kalibrasyonu, bileşen demoları. **Yöneticiye sunulmaz**.
- `../sahibinden-v2-main-panel/` — Görsel/tasarım referansı (read-only).
- `../landxpanel/` — Stack şablonu (read-only).
- `../arsam-module-catalog/` — 23 modülün spec dokümantasyonu (M01–M23).

---

## Deploy — GitHub Pages

Repo `main` branch'e her push'ta otomatik deploy. Workflow: `.github/workflows/deploy-pages.yml`.

**Yayın URL'i:** `https://<github-username>.github.io/arsam/`

### İlk deploy adımları (bir kerelik)

1. Repo'yu GitHub'a push et (aşağıdaki kurulum adımları)
2. Repo Settings → **Pages** → Source: **GitHub Actions**
3. Push sonrası Actions sekmesinde build → deploy çalışır
4. Yayın URL'i Pages ayar sayfasında görünür

### Path konfigürasyonu

- Local dev: `BASE_PATH` boş → tüm path'ler `/`'tan başlar
- GitHub Actions build: `BASE_PATH=/arsam/` → asset'ler `/arsam/...` olur
- `vite.config.ts` ve `react-router.config.ts` env'i okur, otomatik ayarlar

### SPA fallback

GitHub Pages bilinmeyen path'lerde `404.html` serv eder. Workflow build sonrası `index.html`'i `404.html` olarak kopyalar — RR7 client'ta route'u çözer.

### `.nojekyll`

`public/.nojekyll` boş dosyası, GitHub Pages'in Jekyll işlemcisini bypass eder (RR7 chunk'larındaki `_` ile başlayan klasörler için zorunlu).
