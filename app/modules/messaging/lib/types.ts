/**
 * Messaging modülü tip tanımları.
 *
 * M12 (İletişim/Mesajlaşma) + M19 (Notification Center) için:
 * - Conversation: Karşılıklı sohbet özeti (gelen kutusu kartları için).
 * - Message: Tek mesaj baloncuğu.
 * - Notification: Bildirim merkezi öğesi (mesaj/ilan/ödeme/fiyat/doping/sistem).
 */

export interface Conversation {
  /** Stable conversation id — URL slug olarak kullanılır */
  conversation_id: string;
  /** Karşı tarafın görünen adı */
  participant_name: string;
  /** Avatar URL — yoksa initial harfler */
  participant_avatar?: string;
  /** Sohbetin bağlı olduğu ilan id'si (varsa) */
  listing_id?: string;
  /** İlan başlığı (mini chip için) */
  listing_title?: string;
  /** Son mesajın kısa özeti */
  last_message_preview: string;
  /** Son mesaj tarihi (ISO 8601) */
  last_message_at: string;
  /** Okunmamış mesaj sayısı */
  unread_count: number;
  /** Arşive alınmış mı */
  archived: boolean;
}

export interface Message {
  message_id: string;
  conversation_id: string;
  /** 'me' = mock current user, 'other' = karşı taraf */
  sender: 'me' | 'other';
  /** İsmi göstermek için (özellikle 'other' tarafı) */
  sender_name?: string;
  content: string;
  /** Foto/dosya ekleri (mock placeholder) */
  attachments?: { type: 'image' | 'file'; name: string; url: string }[];
  /** Gönderim zamanı (ISO 8601) */
  sent_at: string;
  /** Okundu mu (yalnızca alıcı tarafından) */
  read: boolean;
}

export type NotificationType =
  | 'message'
  | 'listing'
  | 'payment'
  | 'price'
  | 'doping'
  | 'system';

export interface Notification {
  notification_id: string;
  type: NotificationType;
  title: string;
  description: string;
  /** Tıklayınca gidilecek route */
  link_to?: string;
  /** Oluşturulma tarihi (ISO 8601) */
  created_at: string;
  read: boolean;
}
