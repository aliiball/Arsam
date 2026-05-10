# Messaging Modülü

**Domain:** Sahibinden tarzı emlak portalında alıcı-satıcı-danışman arası mesajlaşma + bildirim merkezi.

**Spec referansları (arsam-module-catalog'tan):**
- ../../../../arsam-module-catalog/docs/M12-iletisim-mesajlasma.html
- ../../../../arsam-module-catalog/docs/M19-notification-center.html

**Sahip squad:**
- ../../../../arsam-module-catalog/docs/squad-engagement-squad.html

**Route'lar:**
| Path | Dosya | Açıklama |
|---|---|---|
| `/uye/gelen-kutusu` | `routes/uye.gelen-kutusu.tsx` | Sohbet listesi (Tümü / Okunmamış / Arşiv) |
| `/uye/mesaj/:id` | `routes/uye.mesaj.$id.tsx` | Tek sohbet ekranı (chat balon, sticky input) |
| `/uye/bildirimler` | `routes/uye.bildirimler.tsx` | Bildirim merkezi + tür filtre chip'leri |
| `/uye/bildirim-tercihleri` | `routes/uye.bildirim-tercihleri.tsx` | E-posta / SMS / Push / Tarayıcı kanal matrisi |

**Public API:**
- `Conversation`, `Message`, `Notification`, `NotificationType` (`lib/types.ts`)
- `MOCK_CONVERSATIONS`, `MOCK_MESSAGES`, `MOCK_NOTIFICATIONS`, `getConversation`, `getMessagesByConversation`, `getUnreadCount` (`lib/mock.ts`)

**Bağımlılıklar:**
- `~/shared/components/{Header,Footer}`
- `~/shared/components/ui/{button,badge,card}`
- `~/shared/lib/utils` → `cn()`
- `@phosphor-icons/react/dist/ssr`

**Mock veri:**
- 8 sohbet (3 okunmamış, 1 arşivli)
- 25 mesaj (sohbetler arasında dağıtılmış; en yoğun 1. sohbet 7 mesaj)
- 15 bildirim (5 mesaj, 3 ilan, 2 ödeme, 2 fiyat değişimi, 1 doping, 2 sistem)

**İş kuralları:**
- Mesajlaşma SPA içi (backend yok) — gönderim mock state ile balon eklemek üzerine.
- Sohbette "kendi" mesajları sağda `bg-accent`, karşı taraf solda `bg-card border-border`.
- Bildirim tıklandığında `link_to`'ya navigate.
- "Tümünü okundu işaretle" mock — local state üzerinden.
- Bildirim tercihleri "Kaydet" CTA mock — `console.log` + `alert`.
- Tarih format: `Intl.DateTimeFormat("tr-TR")`; bugünse saat, dün ise "Dün", aksi takdirde gün/ay.
- Mobile-first: Sohbet ekranı full-screen + sticky alt input + sticky üst bar; gelen kutusu mobil tek kolon liste.
