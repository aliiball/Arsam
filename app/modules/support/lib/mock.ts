/**
 * Support modülü mock verisi.
 *
 * - 6 ticket (3 Açık, 2 Yanıtlandı, 1 Kapandı; toplam ~22 mesaj).
 * - 4 dispute (1 Açık, 1 Arabuluculuk, 1 Karar Bekleniyor, 1 Kapandı).
 */
import type { Dispute, Ticket, TicketStatus, DisputeStatus } from './types';

export const MOCK_TICKETS: Ticket[] = [
  {
    ticket_id: 'tkt_01',
    ticket_number: 'TKT-2026-1042',
    subject: 'İlanım yayına alınmadı',
    category: 'İlan',
    status: 'Açık',
    created_at: '2026-05-09T07:30:00.000Z',
    updated_at: '2026-05-10T08:10:00.000Z',
    messages: [
      {
        message_id: 'tm_01_01',
        sender: 'user',
        content:
          'Dün gönderdiğim "Bebek 3+1" ilanı hâlâ "İncelemede" statüsünde. Onay süresi nedir?',
        sent_at: '2026-05-09T07:30:00.000Z',
      },
      {
        message_id: 'tm_01_02',
        sender: 'agent',
        agent_name: 'Ekrem · Destek Uzmanı',
        content:
          'Merhaba, ilanlar genellikle 24 saat içinde değerlendirilir. Sizin için kontrol ediyorum.',
        sent_at: '2026-05-09T09:12:00.000Z',
      },
      {
        message_id: 'tm_01_03',
        sender: 'agent',
        agent_name: 'Ekrem · Destek Uzmanı',
        content:
          'Görsel kalitesi düşük göründüğü için inceleme uzadı. 3 görseli yenilemenizi rica edeceğim.',
        sent_at: '2026-05-10T08:10:00.000Z',
      },
    ],
  },
  {
    ticket_id: 'tkt_02',
    ticket_number: 'TKT-2026-1058',
    subject: 'Premium iadem yapılmadı',
    category: 'Ödeme',
    status: 'Açık',
    created_at: '2026-05-08T18:00:00.000Z',
    updated_at: '2026-05-09T14:25:00.000Z',
    messages: [
      {
        message_id: 'tm_02_01',
        sender: 'user',
        content:
          'Premium üyeliği iptal ettim ancak ödeme henüz iade edilmedi. Sözleşme gereği 7 gün içinde iadenin yapılması gerekiyor.',
        sent_at: '2026-05-08T18:00:00.000Z',
      },
      {
        message_id: 'tm_02_02',
        sender: 'agent',
        agent_name: 'Burcu · Finans Destek',
        content:
          'Merhaba, finans ekibimizle birlikte kontrol ediyorum. İade banka süreçlerine bağlı olarak 5-10 iş gününe uzayabiliyor.',
        sent_at: '2026-05-09T14:25:00.000Z',
      },
    ],
  },
  {
    ticket_id: 'tkt_03',
    ticket_number: 'TKT-2026-1062',
    subject: 'Hesabıma giriş yapamıyorum',
    category: 'Hesap',
    status: 'Açık',
    created_at: '2026-05-10T05:45:00.000Z',
    updated_at: '2026-05-10T05:45:00.000Z',
    messages: [
      {
        message_id: 'tm_03_01',
        sender: 'user',
        content:
          'Şifre sıfırlama maili gelmiyor. Spam kutusunu da kontrol ettim. E-posta adresim: kullanici@example.com',
        sent_at: '2026-05-10T05:45:00.000Z',
      },
    ],
  },
  {
    ticket_id: 'tkt_04',
    ticket_number: 'TKT-2026-0998',
    subject: 'KYC belgelerim reddedildi',
    category: 'KYC',
    status: 'Yanıtlandı',
    created_at: '2026-05-04T10:00:00.000Z',
    updated_at: '2026-05-06T16:40:00.000Z',
    messages: [
      {
        message_id: 'tm_04_01',
        sender: 'user',
        content:
          'KYC başvurum reddedildi ancak gerekçe net değil. Hangi belgede sorun var öğrenebilir miyim?',
        sent_at: '2026-05-04T10:00:00.000Z',
      },
      {
        message_id: 'tm_04_02',
        sender: 'agent',
        agent_name: 'Mert · KYC Uzmanı',
        content:
          'Merhaba, kimlik fotoğrafınız ile selfie\'nizdeki ışık koşulları uyuşmuyor. Daha aydınlık bir ortamda tekrar yükleyebilir misiniz?',
        sent_at: '2026-05-05T11:30:00.000Z',
      },
      {
        message_id: 'tm_04_03',
        sender: 'agent',
        agent_name: 'Mert · KYC Uzmanı',
        content:
          'Yeni belgeleriniz alındı; inceleme 1-2 iş günü içinde tamamlanır. Geri dönüş yapacağım.',
        sent_at: '2026-05-06T16:40:00.000Z',
      },
    ],
  },
  {
    ticket_id: 'tkt_05',
    ticket_number: 'TKT-2026-0975',
    subject: 'Aynı kullanıcıdan rahatsız edici mesaj',
    category: 'Mesaj',
    status: 'Yanıtlandı',
    created_at: '2026-05-02T20:00:00.000Z',
    updated_at: '2026-05-03T09:20:00.000Z',
    messages: [
      {
        message_id: 'tm_05_01',
        sender: 'user',
        content:
          'Bir kullanıcı sürekli alakasız ve rahatsız edici mesaj gönderiyor. Engelledim ama yeni hesap açıyor.',
        sent_at: '2026-05-02T20:00:00.000Z',
      },
      {
        message_id: 'tm_05_02',
        sender: 'agent',
        agent_name: 'Selin · Güven Ekibi',
        content:
          'Şikayetiniz için teşekkürler. İlgili hesapları inceledik, IP bazlı kısıtlama uygulandı. Yeni mesaj gelirse bu ticket\'a yazabilirsiniz.',
        sent_at: '2026-05-03T09:20:00.000Z',
      },
    ],
  },
  {
    ticket_id: 'tkt_06',
    ticket_number: 'TKT-2026-0921',
    subject: 'Kurumsal hesaba geçiş',
    category: 'Hesap',
    status: 'Kapandı',
    created_at: '2026-04-25T14:15:00.000Z',
    updated_at: '2026-04-29T10:00:00.000Z',
    messages: [
      {
        message_id: 'tm_06_01',
        sender: 'user',
        content:
          'Şirketim adına kurumsal hesaba geçmek istiyorum. Vergi levhası elimde mevcut.',
        sent_at: '2026-04-25T14:15:00.000Z',
      },
      {
        message_id: 'tm_06_02',
        sender: 'agent',
        agent_name: 'Deniz · Hesap Yöneticisi',
        content:
          'Vergi levhanızı /uye/hesabim ekranındaki "Kurumsala dönüştür" linkinden yükleyebilirsiniz. Süreç 1-2 iş günü.',
        sent_at: '2026-04-26T08:45:00.000Z',
      },
      {
        message_id: 'tm_06_03',
        sender: 'user',
        content: 'Yükledim, teşekkürler.',
        sent_at: '2026-04-26T11:00:00.000Z',
      },
      {
        message_id: 'tm_06_04',
        sender: 'agent',
        agent_name: 'Deniz · Hesap Yöneticisi',
        content:
          'Hesabınız kurumsala dönüştürüldü. İlanlarınız "Kurumsal" rozeti ile gösterilecek. İyi günler!',
        sent_at: '2026-04-29T10:00:00.000Z',
      },
    ],
  },
];

export const MOCK_DISPUTES: Dispute[] = [
  {
    dispute_id: 'dsp_01',
    dispute_number: 'DSP-2026-0017',
    listing_title: 'Bebek 3+1 Boğaz Manzaralı Daire',
    counterparty_name: 'Boğaziçi Emlak',
    description:
      'İlan görsellerinde gösterilen mobilyalar daire teslimi sırasında bulunmuyordu. Açıklama eksik.',
    status: 'Açık',
    created_at: '2026-05-08T13:30:00.000Z',
  },
  {
    dispute_id: 'dsp_02',
    dispute_number: 'DSP-2026-0014',
    listing_title: 'Lara Sahil 4+2 Lüks Villa',
    counterparty_name: 'Marina Real Estate',
    description:
      'Aidat tutarı sözlü olarak 1.500 TL bildirilmişti, sözleşmede 2.250 TL olarak yer alıyor. Arabuluculuk talep ediyorum.',
    status: 'Arabuluculuk',
    created_at: '2026-04-30T09:00:00.000Z',
  },
  {
    dispute_id: 'dsp_03',
    dispute_number: 'DSP-2026-0009',
    listing_title: 'Çankaya 2+1 Yatırımlık Daire',
    counterparty_name: 'Hasan Demir',
    description:
      'Tapu masraflarının paylaşımı konusunda anlaşmazlık var. Hakem kararı bekliyorum.',
    status: 'Karar Bekleniyor',
    created_at: '2026-04-18T15:45:00.000Z',
  },
  {
    dispute_id: 'dsp_04',
    dispute_number: 'DSP-2026-0003',
    listing_title: 'Kadıköy Bostancı Stüdyo',
    counterparty_name: 'Plaza Properties',
    description:
      'Depozito iadesi geç yapıldı. Çözüldü.',
    status: 'Kapandı',
    created_at: '2026-03-22T11:00:00.000Z',
    resolved_at: '2026-04-05T16:20:00.000Z',
    outcome:
      'Karşı taraf depozitonun tamamını iade etti. Anlaşmazlık kullanıcı lehine sonuçlandı.',
  },
];

/** Ticket id ile getir. */
export function getTicketById(ticket_id: string): Ticket | undefined {
  return MOCK_TICKETS.find((t) => t.ticket_id === ticket_id);
}

/** Ticket durumu için badge variant + kısa açıklama. */
export function ticketStatusVariant(
  status: TicketStatus,
): 'default' | 'secondary' | 'outline' | 'ghost' {
  switch (status) {
    case 'Açık':
      return 'default';
    case 'Yanıtlandı':
      return 'secondary';
    case 'Kapandı':
      return 'ghost';
  }
}

/** Dispute durumu için badge variant. */
export function disputeStatusVariant(
  status: DisputeStatus,
): 'default' | 'secondary' | 'outline' | 'ghost' {
  switch (status) {
    case 'Açık':
      return 'default';
    case 'Arabuluculuk':
      return 'secondary';
    case 'Karar Bekleniyor':
      return 'outline';
    case 'Kapandı':
      return 'ghost';
  }
}
