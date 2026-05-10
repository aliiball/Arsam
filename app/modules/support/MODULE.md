# Support Modülü

**Domain:** Sahibinden tarzı emlak portalında müşteri destek (yardım merkezi + ticket sistemi) ve uyuşmazlık çözümü (itiraz/dispute) akışları.

**Spec referansları (arsam-module-catalog'tan):**
- ../../../../arsam-module-catalog/docs/M10-musteri-destek.html
- ../../../../arsam-module-catalog/docs/M11-dispute-resolution.html

**Sahip squad:**
- ../../../../arsam-module-catalog/docs/squad-trust-squad.html

**Route'lar:**
| Path | Dosya | Açıklama |
|---|---|---|
| `/destek` | `routes/destek.tsx` | Public destek merkezi: arama + 6 kategori + popüler sorular |
| `/uye/destek/biletler` | `routes/uye.destek.biletler.tsx` | Üyenin ticket listesi (Açık / Yanıtlandı / Kapandı) |
| `/uye/destek/biletler/:id` | `routes/uye.destek.biletler.$id.tsx` | Tek ticket sohbet ekranı (kullanıcı vs ajan) |
| `/itiraz` | `routes/itiraz.tsx` | Public itiraz/şikayet formu |
| `/uye/anlasmazliklar` | `routes/uye.anlasmazliklar.tsx` | Üyenin uyuşmazlık dosyaları (Aktif / Sonuçlanmış) |

**Public API:**
- `Ticket`, `TicketMessage`, `TicketStatus`, `TicketCategory`,
  `Dispute`, `DisputeStatus` (`lib/types.ts`)
- `MOCK_TICKETS`, `MOCK_DISPUTES`, `getTicketById`,
  `ticketStatusVariant`, `disputeStatusVariant` (`lib/mock.ts`)

**Bağımlılıklar:**
- `~/shared/components/{Header,Footer}`
- `~/shared/components/ui/{button,badge,card}`
- `~/shared/lib/utils` → `cn()`
- `@phosphor-icons/react/dist/ssr`

**Mock veri:**
- 6 ticket (3 Açık, 2 Yanıtlandı, 1 Kapandı; toplam ~22 mesaj)
- 4 anlaşmazlık (1 Açık, 1 Arabuluculuk, 1 Karar Bekleniyor, 1 Kapandı)

**İş kuralları:**
- Form submit'leri mock: `e.preventDefault()` + `console.log` + `alert`.
- İtiraz numarası formatı: `ARSAM-2026-XYZ-####`.
- Ticket numarası formatı: `TKT-2026-####`.
- Anlaşmazlık numarası formatı: `DSP-2026-####`.
- Kategori arama "kategori" query param ile `/sss?kategori=...` linkler.
- Public ticket aç CTA → giriş yapmadıysa `/giris`, yapmışsa `/uye/destek/biletler`
  (mock olarak link `/uye/destek/biletler`'a gider).
- Mobile-first: ticket sohbeti mesajlaşma'ya benzer chat UX, sticky alt input.
