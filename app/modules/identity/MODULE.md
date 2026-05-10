# Identity Modülü

**Domain:** Sahibinden tarzı emlak portalında kullanıcı hesabı, oturum, profil ve kimlik doğrulama (KYC/KYB) akışları.

**Spec referansları (arsam-module-catalog'tan):**
- ../../../../arsam-module-catalog/docs/M03-kullanici-yonetimi.html
- ../../../../arsam-module-catalog/docs/M04-kyc-kyb-identity-verification.html

**Sahip squad:**
- ../../../../arsam-module-catalog/docs/squad-identity-squad.html
- ../../../../arsam-module-catalog/docs/squad-identity-trust-squad.html

**Route'lar:**
| Path | Dosya | Açıklama |
|---|---|---|
| `/giris` | `routes/giris.tsx` | Email + şifre giriş, sosyal login placeholder |
| `/kaydol` | `routes/kaydol.tsx` | Bireysel/Kurumsal/Danışman kayıt formu |
| `/sifre-sifirla` | `routes/sifre-sifirla.tsx` | Şifre sıfırlama bağlantısı talebi |
| `/profil/:username` | `routes/profil.$username.tsx` | Public profil + ilanlar |
| `/uye/hesabim` | `routes/uye.hesabim.tsx` | Hesap ayarları (Hesap/Profil/Bildirim/Güvenlik tab'ları) |
| `/dogrula` | `routes/dogrula.tsx` | KYC başlatma — TC kimlik bilgi formu |
| `/uye/dogrula/durum` | `routes/uye.dogrula.durum.tsx` | KYC başvuru durumu |

**Public API:**
- `User`, `Account`, `AuthSession`, `AccountType`, `KYCStatus` (`lib/types.ts`)
- `MOCK_USERS`, `getUserByUsername`, `getUserById`, `getCurrentUser`, `getCurrentSession`, `userDisplayName`, `userListingNames`, `toAccount`, `kycStatusMeta` (`lib/mock.ts`)

**Bağımlılıklar:**
- `~/shared/*` (Header, Footer, ui/{button,badge,card}, utils)
- `~/modules/listings/*` — profil sayfası `ListingCard` ve `MOCK_LISTINGS` kullanır

**Mock veri:**
8 kullanıcı: 3 Bireysel, 3 Kurumsal, 2 Emlak Danışmanı.
KYC dağılımı: 4 Onaylandı, 2 İnceleme, 1 Bekleniyor, 1 Reddedildi.
`username` slugları + display name'ler `listings/lib/mock.ts`'deki `sahip_ad` değerleriyle hizalandı (Boğaziçi Emlak, Marina Real Estate, Mehmet Aydın, Ayşe Kara, Plaza Properties, Cem Özkan, Hasan Demir, Selma Yıldız).

**İş kuralları:**
- KYC `Onaylandı` olmadan ilan yayınlanamaz (UI placeholder, backend yok)
- Kurumsal hesap için `vergi_no`, Danışman için `lisans_no` zorunlu
- `username` URL-safe ve unique
- Şifre min 8 karakter (form-level validation)
- Tüm form submit'ler `e.preventDefault()` + `console.log` + `alert` (mock)
- Tarih `Intl.DateTimeFormat("tr-TR", ...)` ile formatlanır
