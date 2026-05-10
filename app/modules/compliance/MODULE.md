# Compliance Modülü

**Domain:** Arsam'da hukuki uyum ve audit — public yasal sayfalar (Gizlilik, Kullanım Koşulları, KVKK Aydınlatma, Veri Silme/DSAR), Yardım/SSS.

**Spec referansları (arsam-module-catalog'tan):**
- ../../../../arsam-module-catalog/docs/M20-compliance-audit-log.html

**Sahip squad:**
- Trust Squad + DPO (Veri Sorumlusu Temsilcisi)

**Route'lar:**
| Path | Dosya | Açıklama |
|---|---|---|
| `/privacy` | `routes/privacy.tsx` | Gizlilik Politikası (KVKK uyumlu) |
| `/terms` | `routes/terms.tsx` | Kullanım Koşulları (üyelik sözleşmesi) |
| `/aydinlatma` | `routes/aydinlatma.tsx` | KVKK Madde 10 Aydınlatma Metni |
| `/iz-sil` | `routes/iz-sil.tsx` | Veri Silme Talebi (DSAR formu) |
| `/sss` | `routes/sss.tsx` | Sıkça Sorulan Sorular / Yardım Merkezi |

**Public API:**
- types.ts ve mock.ts İSTEĞE BAĞLI; `routes/sss.tsx` içinde inline soru-cevap dizisi taşınır.
- DSAR formu inline state (mock submit) — backend yok.

**Bağımlılıklar:**
- `~/shared/components/Header`, `~/shared/components/Footer`
- `~/shared/components/ui/{button,badge,card}`
- `~/shared/lib/utils` → `cn()`
- `@phosphor-icons/react/dist/ssr`

**İçerik kuralları:**
- Türkçe, profesyonel hukuki ton; Lorem ipsum yasak.
- Son güncelleme tarihi: **2026-05-10**.
- DSAR talepleri için 30 gün yasal süreye atıf; KVKK Madde 7 ve 11 referansları.
- Mobile-first: TOC mobilde üstte collapsible (`<details>`), `lg+` ekranda sol sticky panel.
- Maksimum okuma genişliği `max-w-3xl`; gövde `text-base`, başlıklar `font-serif`.

**Uyum referansları:**
- 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK)
- 5651 sayılı İnternet Kanunu — yer sağlayıcı yükümlülükleri
- 6502 sayılı Tüketicinin Korunması Hakkında Kanun — mesafeli sözleşme/cayma
- Mesafeli Sözleşmeler Yönetmeliği

**İş kuralları:**
- DSAR formu mock submit: alert + console.log; takip numarası `ARSAM-DSAR-2026-XXXXXX` formatında.
- "İlanlarım da silinsin" işaretliyse uyarı: pasif ilanlar geri yüklenemez.
- TC kimlik alanı opsiyonel, doğrulama amaçlı; client-side maskelenebilir.
