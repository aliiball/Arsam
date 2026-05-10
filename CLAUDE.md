# CLAUDE.md — Arsam Yönergesi

> Bu dosya Claude (AI) için yazılmıştır. Sayfa siparişlerini bu kurallara göre işle.

## Görev (Mission)

`arsam/` = **sahibinden tarzı emlak platformunun gerçek frontend ürünü**.

Yönetici onayı için, alıcı/satıcı/danışmana sunulacak **mobile-first, modüler monolit, sadece frontend** SPA. Backend yok — her sayfa kendi mock'unu içerir.

`workshop/` (kardeş klasör) **iç araç/atölye**dir. Tasarım sistemi, bileşen envanteri ve AI kalibrasyonu için. **Arsam yöneticiye sunulan üründür; workshop sunulmaz.**

Yönetici "şu modülde şu sayfayı oluştur" dediğinde:

1. **İlgili modül klasörü altına yaz** → `app/modules/<modül>/routes/<sayfa>.tsx`
2. **Modülün route map'ine ekle** → `app/modules/<modül>/routes.ts`
3. **Modül yoksa kur** → `app/modules/<modül>/MODULE.md` + `lib/types.ts` + `lib/mock.ts` + `routes.ts`
4. **Modülün spec'ini oku** → `MODULE.md` + `arsam-module-catalog/docs/M*-*.html`
5. **`design.md`'ye + Mobile-first kuralına tam uy**
6. **`shared/components/ui/`'dan ihtiyaç duyduğunu adapte ederek import et**

---

## Stack

| Konu | Değer |
|---|---|
| Mimari | **Modüler monolit** — her domain `app/modules/<x>/` |
| Framework | React Router v7 (framework mode, SPA) |
| Render | `ssr: false`, `prerender: false` |
| Dil | TypeScript (strict) |
| UI | Tailwind 3 + Flowbite |
| Stil | SCSS (`app/shared/styles/`) |
| İkon | `@phosphor-icons/react/dist/ssr` |
| Animasyon | Framer Motion |
| Grafik | Recharts |
| Yardımcı | `cn()` → `~/shared/lib/utils` |
| Yol takma adları | `~/*` ve `@/*` → `./app/*` |
| **Tasarım** | **Mobile-first UX + Mobile-first Design** |
| **İçerik kaynağı** | `../arsam-module-catalog/docs/M*-*.html` |

---

## Modüler Monolit Yapısı

```
app/
├── shared/                    ← cross-cutting concerns
│   ├── components/
│   │   ├── Header.tsx          (Arsam markalı sticky glass nav + mobile drawer)
│   │   ├── Footer.tsx          (4-section site footer)
│   │   └── ui/                 (11 shadcn-style bileşen)
│   ├── lib/utils.ts
│   ├── styles/                 (warm palette tokens)
│   └── contexts/               (auth, theme, i18n — gelecek)
├── modules/                   ← her domain kendi modülünde
│   ├── listings/              ✅ (M01 + M13 + M14)
│   ├── identity/              ❌ (M03 + M04)
│   ├── trust/                 ❌ (M02 + M05)
│   ├── billing/               ❌ (M06 + M07 + M08 + M09)
│   ├── support/               ❌ (M10 + M11)
│   ├── messaging/             ❌ (M12 + M19)
│   ├── analytics/             ❌ (M15)
│   ├── content/               ❌ (M16 + M17)
│   ├── platform/              ❌ (M18 + M22 + M23)
│   └── compliance/            ❌ (M20 + M21)
├── routes/                    ← global sayfalar
│   ├── _index.tsx              (ana sayfa — hero search + öne çıkanlar)
│   └── $.tsx                   (404)
├── routes.ts
└── root.tsx
```

### Modül sınırları (Yumuşak)

ESLint kuralı yok; disiplin AI ve geliştirici taşır. Bir modül başka modülün iç dosyasına direkt import etmez. `shared/` her modülün serbestçe kullanabileceği nötr alandır.

### Modüller arası iletişim (Sahibinden ölçek)

URL = source of truth. Filtre URL search params'ta. Auth/Tema/Dil shared context. Modül-içi state useState + Context. Olay bus gerekirse `shared/lib/events.ts`. Veri her modülün `lib/mock.ts`'ten.

### MODULE.md zorunlu

Her modülde: spec referansları (`../../../../arsam-module-catalog/docs/M*-*.html`), sahip squad, route'lar, public API, bağımlılıklar.

---

## Tasarım — `design.md` BAĞLAYICI

- **Renk:** Warm cream/brown. Token kullan. Hardcoded hex YOK. Soğuk renkler (mavi/sky/indigo) yasak. Turuncu/bakır/terracotta yasak.
- **Tipografi:** Inter (gövde), Lora (h1-h3, `font-serif`), JetBrains Mono (etiket). İtalik yasak.
- **Glassmorphism:** Sınırlı — header/dock/modal.
- **Köşe:** `rounded-xl` buton, `rounded-2xl` kart, `rounded-full` chip.

---

## Mobile-First — ZORUNLU

- Default class'lar mobil; `sm:`/`md:`/`lg:` büyütür.
- Touch target ≥ 44×44px.
- Filtre paneli mobilde bottom sheet, desktop'ta yan panel.
- Sayfa yazdıktan sonra **375px (iPhone SE) mental check** yap.

Detay: `design.md` Bölüm 9.

---

## Sayfa Üretim Akışı

### Yönetici sipariş formatı

> Arsam'da `<modül>` modülünde `<sayfa>` oluştur — `<içerik açıklaması>`.

### Sayfa şablonu

```tsx
import type { MetaFunction } from "react-router";
import Header from "~/shared/components/Header";
import Footer from "~/shared/components/Footer";

export const meta: MetaFunction = () => [
  { title: "<Sayfa> — Arsam" },
];

export default function SayfaRoute() {
  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Modül adı
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Sayfa Başlığı
          </h1>
        </header>
        {/* mobile-first içerik */}
      </main>
      <Footer />
    </>
  );
}
```

---

## Dil

UI Türkçe. `<html lang="tr">`. Tarih `Intl.DateTimeFormat("tr-TR")`. Para `Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" })`.

---

## Çelişki Önceliği

1. Yöneticinin direkt talebi
2. CLAUDE.md
3. design.md
4. MODULE.md
5. Bileşenin orijinal kodu

---

## Hızlı Referans

| İhtiyacın | Yer |
|---|---|
| Tasarım kuralları | `design.md` |
| Mobile-first kuralları | `design.md` Bölüm 9 |
| Renk/radius/glass/chart tokenları | `app/shared/styles/_tokens.scss` |
| Glass primitive sınıfları | `app/shared/styles/_glass.scss` |
| `cn()` utility | `app/shared/lib/utils.ts` |
| Layout bileşenleri | `app/shared/components/Header.tsx`, `Footer.tsx` |
| UI bileşenleri | `app/shared/components/ui/` |
| Modüller | `app/modules/<modül>/` |
| Modül spec'i | `app/modules/<modül>/MODULE.md` |
| Backend modül spec'leri | `../arsam-module-catalog/docs/M*-*.html` |
| Global sayfalar | `app/routes/<slug>.tsx` |
| Ana route map | `app/routes.ts` |
| Workshop (atölye, kanonik bileşen kaynağı) | `../workshop/` |
| sahibinden-v2 (görsel referans) | `../sahibinden-v2-main-panel/` |
