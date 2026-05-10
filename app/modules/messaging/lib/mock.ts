/**
 * Messaging modülü mock verisi.
 *
 * - 8 sohbet (3 okunmamış, 1 arşivli)
 * - 25 mesaj (sohbetler arası dağıtılmış)
 * - 15 bildirim (5 mesaj, 3 ilan, 2 ödeme, 2 fiyat, 1 doping, 2 sistem)
 *
 * Karşı taraf isimleri identity modülünün kullanıcılarıyla hizalı.
 */
import type { Conversation, Message, Notification } from './types';

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    conversation_id: 'conv_01_bogazici',
    participant_name: 'Boğaziçi Emlak',
    listing_id: 'ilan_01',
    listing_title: 'Bebek 3+1 Boğaz Manzaralı Daire',
    last_message_preview: 'Yarın saat 14:00 uygun mu?',
    last_message_at: '2026-05-10T08:42:00.000Z',
    unread_count: 2,
    archived: false,
  },
  {
    conversation_id: 'conv_02_marina',
    participant_name: 'Marina Real Estate',
    listing_id: 'ilan_02',
    listing_title: 'Lara Sahil 4+2 Lüks Villa',
    last_message_preview: 'Sözleşme şartlarını paylaşıyorum.',
    last_message_at: '2026-05-09T19:15:00.000Z',
    unread_count: 0,
    archived: false,
  },
  {
    conversation_id: 'conv_03_hasan',
    participant_name: 'Hasan Demir',
    listing_id: 'ilan_03',
    listing_title: 'Çankaya 2+1 Yatırımlık Daire',
    last_message_preview: 'Tapu süreci ortalama 5 iş günü.',
    last_message_at: '2026-05-09T11:30:00.000Z',
    unread_count: 0,
    archived: false,
  },
  {
    conversation_id: 'conv_04_ayse',
    participant_name: 'Ayşe Kara',
    listing_id: 'ilan_05',
    listing_title: 'Beşiktaş 1+1 Eşyalı Kiralık',
    last_message_preview: 'Ev hayvanı kabul ediliyor mu?',
    last_message_at: '2026-05-08T16:00:00.000Z',
    unread_count: 1,
    archived: false,
  },
  {
    conversation_id: 'conv_05_selma',
    participant_name: 'Selma Yıldız',
    listing_id: 'ilan_06',
    listing_title: 'Çayyolu 3+1 Site İçi Daire',
    last_message_preview: 'Ekspertiz raporunu ekledim.',
    last_message_at: '2026-05-08T09:20:00.000Z',
    unread_count: 0,
    archived: false,
  },
  {
    conversation_id: 'conv_06_cem',
    participant_name: 'Cem Özkan',
    listing_id: 'ilan_07',
    listing_title: 'Maslak Plaza Ofis Kiralık',
    last_message_preview: 'Pazartesi gezebilir miyiz?',
    last_message_at: '2026-05-07T20:45:00.000Z',
    unread_count: 0,
    archived: false,
  },
  {
    conversation_id: 'conv_07_plaza',
    participant_name: 'Plaza Properties',
    listing_id: 'ilan_08',
    listing_title: 'Kadıköy Bostancı Stüdyo',
    last_message_preview: 'Fiyatta esneklik mümkün.',
    last_message_at: '2026-05-05T13:10:00.000Z',
    unread_count: 0,
    archived: false,
  },
  {
    conversation_id: 'conv_08_arsiv',
    participant_name: 'Murat Şen',
    listing_id: 'ilan_09',
    listing_title: 'Ataşehir 2+1 Site',
    last_message_preview: 'Teşekkürler, başka bir ilan buldum.',
    last_message_at: '2026-04-22T12:00:00.000Z',
    unread_count: 0,
    archived: true,
  },
];

export const MOCK_MESSAGES: Message[] = [
  // ─── conv_01_bogazici (7 mesaj) ────────────────────────────────────────
  {
    message_id: 'msg_01_01',
    conversation_id: 'conv_01_bogazici',
    sender: 'me',
    content:
      'Merhaba, Bebek’teki ilanınız hâlâ müsait mi? Önümüzdeki hafta görmek isterim.',
    sent_at: '2026-05-09T17:05:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_01_02',
    conversation_id: 'conv_01_bogazici',
    sender: 'other',
    sender_name: 'Boğaziçi Emlak',
    content:
      'Merhaba, evet müsait. Çarşamba veya perşembe gün içi randevu verebiliriz.',
    sent_at: '2026-05-09T17:14:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_01_03',
    conversation_id: 'conv_01_bogazici',
    sender: 'me',
    content: 'Çarşamba 14:00 uygun olur. Adres tam olarak nedir?',
    sent_at: '2026-05-09T17:18:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_01_04',
    conversation_id: 'conv_01_bogazici',
    sender: 'other',
    sender_name: 'Boğaziçi Emlak',
    content:
      'Bebek Cevdetpaşa Cad. No:84/3. Site girişinde danışmanımız Selim Bey karşılayacak.',
    sent_at: '2026-05-09T17:25:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_01_05',
    conversation_id: 'conv_01_bogazici',
    sender: 'me',
    content: 'Süper. Site içinde otopark var mı?',
    sent_at: '2026-05-10T08:30:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_01_06',
    conversation_id: 'conv_01_bogazici',
    sender: 'other',
    sender_name: 'Boğaziçi Emlak',
    content: 'Misafir otoparkı mevcut, dilediğiniz gibi park edebilirsiniz.',
    sent_at: '2026-05-10T08:38:00.000Z',
    read: false,
  },
  {
    message_id: 'msg_01_07',
    conversation_id: 'conv_01_bogazici',
    sender: 'other',
    sender_name: 'Boğaziçi Emlak',
    content: 'Yarın saat 14:00 uygun mu? Teyit alabilir miyim?',
    sent_at: '2026-05-10T08:42:00.000Z',
    read: false,
  },

  // ─── conv_02_marina (4 mesaj) ──────────────────────────────────────────
  {
    message_id: 'msg_02_01',
    conversation_id: 'conv_02_marina',
    sender: 'me',
    content: 'Lara’daki villayı incelemek isterim, hafta sonu uygun musunuz?',
    sent_at: '2026-05-09T18:30:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_02_02',
    conversation_id: 'conv_02_marina',
    sender: 'other',
    sender_name: 'Marina Real Estate',
    content: 'Cumartesi 11:00 uygun. EN/RU desteğimiz mevcut.',
    sent_at: '2026-05-09T18:55:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_02_03',
    conversation_id: 'conv_02_marina',
    sender: 'me',
    content: 'Sözleşme detaylarını ve aidat tutarını paylaşabilir misiniz?',
    sent_at: '2026-05-09T19:08:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_02_04',
    conversation_id: 'conv_02_marina',
    sender: 'other',
    sender_name: 'Marina Real Estate',
    content: 'Sözleşme şartlarını paylaşıyorum.',
    attachments: [
      { type: 'file', name: 'sozlesme-2026.pdf', url: '#' },
    ],
    sent_at: '2026-05-09T19:15:00.000Z',
    read: true,
  },

  // ─── conv_03_hasan (3 mesaj) ───────────────────────────────────────────
  {
    message_id: 'msg_03_01',
    conversation_id: 'conv_03_hasan',
    sender: 'me',
    content: 'Tapu süreci ne kadar sürer?',
    sent_at: '2026-05-09T11:05:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_03_02',
    conversation_id: 'conv_03_hasan',
    sender: 'other',
    sender_name: 'Hasan Demir',
    content: 'Belgeler tamamsa randevu sonrası 3 gün içinde tamamlanır.',
    sent_at: '2026-05-09T11:18:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_03_03',
    conversation_id: 'conv_03_hasan',
    sender: 'other',
    sender_name: 'Hasan Demir',
    content: 'Tapu süreci ortalama 5 iş günü.',
    sent_at: '2026-05-09T11:30:00.000Z',
    read: true,
  },

  // ─── conv_04_ayse (3 mesaj) ────────────────────────────────────────────
  {
    message_id: 'msg_04_01',
    conversation_id: 'conv_04_ayse',
    sender: 'me',
    content: 'Daireye eşya dahil mi acaba?',
    sent_at: '2026-05-08T15:30:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_04_02',
    conversation_id: 'conv_04_ayse',
    sender: 'other',
    sender_name: 'Ayşe Kara',
    content: 'Evet, beyaz eşyalar dahil. Mobilyalar opsiyonel.',
    sent_at: '2026-05-08T15:50:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_04_03',
    conversation_id: 'conv_04_ayse',
    sender: 'other',
    sender_name: 'Ayşe Kara',
    content: 'Ev hayvanı kabul ediliyor mu?',
    sent_at: '2026-05-08T16:00:00.000Z',
    read: false,
  },

  // ─── conv_05_selma (3 mesaj) ───────────────────────────────────────────
  {
    message_id: 'msg_05_01',
    conversation_id: 'conv_05_selma',
    sender: 'me',
    content: 'Ekspertiz raporunu görebilir miyim?',
    sent_at: '2026-05-08T08:50:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_05_02',
    conversation_id: 'conv_05_selma',
    sender: 'other',
    sender_name: 'Selma Yıldız',
    content: 'Tabii, ekledim.',
    attachments: [{ type: 'file', name: 'ekspertiz-rapor.pdf', url: '#' }],
    sent_at: '2026-05-08T09:10:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_05_03',
    conversation_id: 'conv_05_selma',
    sender: 'other',
    sender_name: 'Selma Yıldız',
    content: 'Ekspertiz raporunu ekledim.',
    sent_at: '2026-05-08T09:20:00.000Z',
    read: true,
  },

  // ─── conv_06_cem (2 mesaj) ─────────────────────────────────────────────
  {
    message_id: 'msg_06_01',
    conversation_id: 'conv_06_cem',
    sender: 'other',
    sender_name: 'Cem Özkan',
    content: 'Maslak ofis için yer keşfi yapmak istiyorum.',
    sent_at: '2026-05-07T20:30:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_06_02',
    conversation_id: 'conv_06_cem',
    sender: 'me',
    content: 'Pazartesi gezebilir miyiz?',
    sent_at: '2026-05-07T20:45:00.000Z',
    read: true,
  },

  // ─── conv_07_plaza (2 mesaj) ───────────────────────────────────────────
  {
    message_id: 'msg_07_01',
    conversation_id: 'conv_07_plaza',
    sender: 'me',
    content: 'Stüdyo için 1.000 TL indirim mümkün mü?',
    sent_at: '2026-05-05T13:00:00.000Z',
    read: true,
  },
  {
    message_id: 'msg_07_02',
    conversation_id: 'conv_07_plaza',
    sender: 'other',
    sender_name: 'Plaza Properties',
    content: 'Fiyatta esneklik mümkün.',
    sent_at: '2026-05-05T13:10:00.000Z',
    read: true,
  },

  // ─── conv_08_arsiv (1 mesaj) ───────────────────────────────────────────
  {
    message_id: 'msg_08_01',
    conversation_id: 'conv_08_arsiv',
    sender: 'other',
    sender_name: 'Murat Şen',
    content: 'Teşekkürler, başka bir ilan buldum.',
    sent_at: '2026-04-22T12:00:00.000Z',
    read: true,
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  // ─── Mesaj bildirimleri (5) ────────────────────────────────────────────
  {
    notification_id: 'ntf_01',
    type: 'message',
    title: 'Boğaziçi Emlak yeni mesaj gönderdi',
    description: '“Yarın saat 14:00 uygun mu? Teyit alabilir miyim?”',
    link_to: '/uye/mesaj/conv_01_bogazici',
    created_at: '2026-05-10T08:42:00.000Z',
    read: false,
  },
  {
    notification_id: 'ntf_02',
    type: 'message',
    title: 'Boğaziçi Emlak yeni mesaj gönderdi',
    description: '“Misafir otoparkı mevcut.”',
    link_to: '/uye/mesaj/conv_01_bogazici',
    created_at: '2026-05-10T08:38:00.000Z',
    read: false,
  },
  {
    notification_id: 'ntf_03',
    type: 'message',
    title: 'Ayşe Kara yeni mesaj gönderdi',
    description: '“Ev hayvanı kabul ediliyor mu?”',
    link_to: '/uye/mesaj/conv_04_ayse',
    created_at: '2026-05-08T16:00:00.000Z',
    read: false,
  },
  {
    notification_id: 'ntf_04',
    type: 'message',
    title: 'Marina Real Estate dosya paylaştı',
    description: 'sozlesme-2026.pdf eklendi.',
    link_to: '/uye/mesaj/conv_02_marina',
    created_at: '2026-05-09T19:15:00.000Z',
    read: true,
  },
  {
    notification_id: 'ntf_05',
    type: 'message',
    title: 'Hasan Demir yanıt verdi',
    description: '“Tapu süreci ortalama 5 iş günü.”',
    link_to: '/uye/mesaj/conv_03_hasan',
    created_at: '2026-05-09T11:30:00.000Z',
    read: true,
  },

  // ─── İlan bildirimleri (3) ─────────────────────────────────────────────
  {
    notification_id: 'ntf_06',
    type: 'listing',
    title: 'Tebrikler! İlanın yayında',
    description: '“Bebek 3+1 Boğaz Manzaralı Daire” yayına alındı.',
    link_to: '/uye/ilanlarim',
    created_at: '2026-05-09T08:00:00.000Z',
    read: true,
  },
  {
    notification_id: 'ntf_07',
    type: 'listing',
    title: 'İlanın 142 kez görüntülendi',
    description: 'Son 24 saatte “Çankaya 2+1 Daire” ilanın ilgi gördü.',
    link_to: '/uye/ilanlarim',
    created_at: '2026-05-09T20:00:00.000Z',
    read: false,
  },
  {
    notification_id: 'ntf_08',
    type: 'listing',
    title: 'İlanın incelemede',
    description: '“Maslak Ofis Kiralık” ilanın editör onayı bekliyor.',
    link_to: '/uye/ilanlarim',
    created_at: '2026-05-08T10:00:00.000Z',
    read: true,
  },

  // ─── Ödeme bildirimleri (2) ────────────────────────────────────────────
  {
    notification_id: 'ntf_09',
    type: 'payment',
    title: 'Ödemen işlendi',
    description: 'Premium üyelik için 199,00 TL tahsil edildi.',
    link_to: '/uye/odemelerim',
    created_at: '2026-05-07T09:00:00.000Z',
    read: true,
  },
  {
    notification_id: 'ntf_10',
    type: 'payment',
    title: 'Faturan hazır',
    description: 'Mayıs 2026 dönemi e-faturasını indirebilirsin.',
    link_to: '/uye/odemelerim',
    created_at: '2026-05-05T07:30:00.000Z',
    read: true,
  },

  // ─── Fiyat değişimi (kayıtlı arama) (2) ────────────────────────────────
  {
    notification_id: 'ntf_11',
    type: 'price',
    title: 'Kayıtlı aramanda fiyat düştü',
    description: '“Beşiktaş 1+1 Kiralık” araması: 3 yeni ilan, 2’si indirimli.',
    link_to: '/ilan?aramaId=arm_03',
    created_at: '2026-05-09T07:00:00.000Z',
    read: false,
  },
  {
    notification_id: 'ntf_12',
    type: 'price',
    title: 'Favori ilanın fiyatı güncellendi',
    description: '“Lara Sahil 4+2 Lüks Villa” fiyatı %3 düştü.',
    link_to: '/uye/favorilerim',
    created_at: '2026-05-06T11:30:00.000Z',
    read: true,
  },

  // ─── Doping (1) ────────────────────────────────────────────────────────
  {
    notification_id: 'ntf_13',
    type: 'doping',
    title: 'Doping süren bitiyor',
    description:
      '“Çankaya 2+1 Daire” ilanının ana sayfa dopingi 2 gün içinde sona eriyor.',
    link_to: '/uye/dopinglerim',
    created_at: '2026-05-08T12:00:00.000Z',
    read: false,
  },

  // ─── Sistem (2) ────────────────────────────────────────────────────────
  {
    notification_id: 'ntf_14',
    type: 'system',
    title: 'Kullanım koşulları güncellendi',
    description: 'Yeni sürüm 10 Mayıs 2026 itibarıyla yürürlükte.',
    link_to: '/terms',
    created_at: '2026-05-04T08:00:00.000Z',
    read: true,
  },
  {
    notification_id: 'ntf_15',
    type: 'system',
    title: 'KYC doğrulaman onaylandı',
    description: 'Hesabın artık “Onaylı” rozeti taşıyor.',
    link_to: '/uye/dogrula/durum',
    created_at: '2026-05-01T15:20:00.000Z',
    read: true,
  },
];

/** Conversation getir (id ile). */
export function getConversation(
  conversation_id: string,
): Conversation | undefined {
  return MOCK_CONVERSATIONS.find(
    (c) => c.conversation_id === conversation_id,
  );
}

/** Bir sohbete ait mesajları sıralı olarak döner. */
export function getMessagesByConversation(
  conversation_id: string,
): Message[] {
  return MOCK_MESSAGES.filter(
    (m) => m.conversation_id === conversation_id,
  ).sort(
    (a, b) =>
      new Date(a.sent_at).getTime() - new Date(b.sent_at).getTime(),
  );
}

/** Toplam okunmamış mesaj sayısı. */
export function getUnreadCount(): number {
  return MOCK_CONVERSATIONS.reduce((acc, c) => acc + c.unread_count, 0);
}

/** Tüm bildirim türleri (filter chip için). */
export const NOTIFICATION_FILTERS: {
  key: 'all' | 'message' | 'listing' | 'payment' | 'system';
  label: string;
}[] = [
  { key: 'all', label: 'Tümü' },
  { key: 'message', label: 'Mesaj' },
  { key: 'listing', label: 'İlan' },
  { key: 'payment', label: 'Ödeme' },
  { key: 'system', label: 'Sistem' },
];
