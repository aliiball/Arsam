/**
 * Support modülü tip tanımları.
 *
 * M10 (Müşteri Destek) + M11 (Dispute Resolution) için:
 * - Ticket: Üye-ajan destek bileti (sohbet zinciri taşır).
 * - TicketMessage: Tek ticket mesajı.
 * - Dispute: İlan veya kullanıcı bazlı uyuşmazlık dosyası.
 */

export type TicketStatus = 'Açık' | 'Yanıtlandı' | 'Kapandı';
export type TicketCategory =
  | 'İlan'
  | 'Hesap'
  | 'Ödeme'
  | 'KYC'
  | 'Mesaj'
  | 'Diğer';

export type DisputeStatus =
  | 'Açık'
  | 'Arabuluculuk'
  | 'Karar Bekleniyor'
  | 'Kapandı';

export interface TicketMessage {
  message_id: string;
  /** 'user' = mock current user, 'agent' = destek ajanı */
  sender: 'user' | 'agent';
  /** Ajan adı (yalnızca sender === 'agent' için) */
  agent_name?: string;
  content: string;
  /** Gönderim zamanı (ISO 8601) */
  sent_at: string;
}

export interface Ticket {
  ticket_id: string;
  /** Görüntülenen no — örn. TKT-2026-1042 */
  ticket_number: string;
  subject: string;
  category: TicketCategory;
  status: TicketStatus;
  /** ISO 8601 — açılış */
  created_at: string;
  /** ISO 8601 — son güncelleme */
  updated_at: string;
  messages: TicketMessage[];
}

export interface Dispute {
  dispute_id: string;
  /** Görüntülenen no — örn. DSP-2026-0017 */
  dispute_number: string;
  /** İlgili ilan başlığı */
  listing_title: string;
  /** Karşı taraf görünen adı */
  counterparty_name: string;
  description: string;
  status: DisputeStatus;
  /** ISO 8601 — açılış */
  created_at: string;
  /** ISO 8601 — sonuç tarihi (kapandıysa) */
  resolved_at?: string;
  /** Kapanış sonucu özeti (kapandıysa) */
  outcome?: string;
}
