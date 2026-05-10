/**
 * Identity modülü mock verisi.
 *
 * 8 kullanıcı: 3 Bireysel, 3 Kurumsal, 2 Emlak Danışmanı.
 * KYC durum dağılımı: 4 Onaylandı, 2 İnceleme, 1 Bekleniyor, 1 Reddedildi.
 * `goruntu_adi` / `sirket_adi` / `ofis_adi` alanları, listings mock'undaki
 * `sahip_ad` değerleriyle senkron tutuldu — profil sayfası kullanıcı
 * ilanlarını filtreleyebilsin diye.
 */
import type { Account, AuthSession, KYCStatus, User } from './types';

export const MOCK_USERS: User[] = [
  // 1) Bireysel — KYC Onaylandı, listings'te 'Mehmet Aydın' karşılığı
  {
    user_id: 'usr_01HV9X2A0MEHMETAYDIN',
    username: 'mehmet-aydin',
    ad: 'Mehmet',
    soyad: 'Aydın',
    email: 'mehmet.aydin@example.com',
    telefon: '+90 532 555 12 34',
    hesap_tipi: 'Bireysel',
    uyelik_tarihi: '2022-03-14T10:22:00.000Z',
    avatar: 'https://i.pravatar.cc/200?img=12',
    biyografi:
      'İstanbul Kadıköy bölgesinde yatırım amaçlı daireler değerlendiriyorum.',
    kyc_durumu: 'Onaylandı',
    kyc_tarihi: '2022-03-20T14:05:00.000Z',
    uyelik_puani: 4.7,
    aktif_ilan_sayisi: 1,
    toplam_goruntulenme: 1840,
  },

  // 2) Bireysel — KYC İnceleme, listings 'Ayşe Kara'
  {
    user_id: 'usr_02HV9X2B0AYSEKARA0',
    username: 'ayse-kara',
    ad: 'Ayşe',
    soyad: 'Kara',
    email: 'ayse.kara@example.com',
    telefon: '+90 533 444 22 11',
    hesap_tipi: 'Bireysel',
    uyelik_tarihi: '2024-08-02T09:14:00.000Z',
    avatar: 'https://i.pravatar.cc/200?img=47',
    biyografi: 'Beşiktaş\'ta evimi kiralıyorum.',
    kyc_durumu: 'İnceleme',
    kyc_tarihi: '2025-04-28T08:30:00.000Z',
    uyelik_puani: 4.3,
    aktif_ilan_sayisi: 1,
    toplam_goruntulenme: 612,
  },

  // 3) Bireysel — KYC Bekleniyor (yeni kayıt), listings 'Cem Özkan'
  {
    user_id: 'usr_03HV9X2C0CEMOZKAN0',
    username: 'cem-ozkan',
    ad: 'Cem',
    soyad: 'Özkan',
    email: 'cem.ozkan@example.com',
    telefon: '+90 534 333 11 99',
    hesap_tipi: 'Bireysel',
    uyelik_tarihi: '2026-04-22T18:45:00.000Z',
    avatar: 'https://i.pravatar.cc/200?img=33',
    biyografi: 'Ev arayan birey, henüz ilan yok.',
    kyc_durumu: 'Bekleniyor',
    uyelik_puani: 0,
    aktif_ilan_sayisi: 1,
    toplam_goruntulenme: 245,
  },

  // 4) Kurumsal — KYC Onaylandı, listings 'Boğaziçi Emlak'
  {
    user_id: 'usr_04HV9X2D0BOGAZICIEM',
    username: 'bogazici-emlak',
    ad: 'Boğaziçi',
    soyad: 'Emlak',
    email: 'iletisim@bogaziciemlak.com.tr',
    telefon: '+90 212 555 88 00',
    hesap_tipi: 'Kurumsal',
    uyelik_tarihi: '2019-06-11T07:00:00.000Z',
    avatar: 'https://i.pravatar.cc/200?img=68',
    biyografi:
      'Boğaz hattında 20 yılı aşkın deneyimle premium konut portföyü.',
    sirket_adi: 'Boğaziçi Emlak',
    vergi_no: '1234567890',
    kyc_durumu: 'Onaylandı',
    kyc_tarihi: '2019-06-25T11:00:00.000Z',
    uyelik_puani: 4.9,
    aktif_ilan_sayisi: 1,
    toplam_goruntulenme: 18420,
  },

  // 5) Kurumsal — KYC Onaylandı, listings 'Marina Real Estate'
  {
    user_id: 'usr_05HV9X2E0MARINARE0',
    username: 'marina-real-estate',
    ad: 'Marina',
    soyad: 'Real Estate',
    email: 'info@marinarealestate.com',
    telefon: '+90 242 555 77 33',
    hesap_tipi: 'Kurumsal',
    uyelik_tarihi: '2021-01-09T12:30:00.000Z',
    avatar: 'https://i.pravatar.cc/200?img=15',
    biyografi:
      'Antalya sahil şeridinde lüks villa ve yazlık portföyü. EN/RU/AR destek.',
    sirket_adi: 'Marina Real Estate',
    vergi_no: '9876543210',
    kyc_durumu: 'Onaylandı',
    kyc_tarihi: '2021-02-01T09:00:00.000Z',
    uyelik_puani: 4.8,
    aktif_ilan_sayisi: 1,
    toplam_goruntulenme: 9120,
  },

  // 6) Kurumsal — KYC Reddedildi (vergi no uyumsuz), listings 'Plaza Properties'
  {
    user_id: 'usr_06HV9X2F0PLAZAPROP',
    username: 'plaza-properties',
    ad: 'Plaza',
    soyad: 'Properties',
    email: 'office@plazaproperties.com.tr',
    telefon: '+90 216 555 44 22',
    hesap_tipi: 'Kurumsal',
    uyelik_tarihi: '2025-11-03T15:20:00.000Z',
    sirket_adi: 'Plaza Properties',
    vergi_no: '5555555555',
    kyc_durumu: 'Reddedildi',
    kyc_tarihi: '2025-11-18T10:10:00.000Z',
    uyelik_puani: 3.2,
    aktif_ilan_sayisi: 1,
    toplam_goruntulenme: 380,
  },

  // 7) Emlak Danışmanı — KYC Onaylandı, listings 'Hasan Demir'
  {
    user_id: 'usr_07HV9X2G0HASANDEMIR',
    username: 'hasan-demir',
    ad: 'Hasan',
    soyad: 'Demir',
    email: 'hasan.demir@oranemlak.com',
    telefon: '+90 535 222 99 88',
    hesap_tipi: 'Emlak Danışmanı',
    uyelik_tarihi: '2020-09-17T08:45:00.000Z',
    avatar: 'https://i.pravatar.cc/200?img=52',
    biyografi:
      'Ankara Çankaya bölgesinde 12 yıllık deneyim. Konut + işyeri uzmanı.',
    lisans_no: 'TR-DAN-2020-4421',
    ofis_adi: 'Oran Konut',
    kyc_durumu: 'Onaylandı',
    kyc_tarihi: '2020-10-02T13:00:00.000Z',
    uyelik_puani: 4.6,
    aktif_ilan_sayisi: 1,
    toplam_goruntulenme: 4870,
  },

  // 8) Emlak Danışmanı — KYC İnceleme, listings 'Selma Yıldız'
  {
    user_id: 'usr_08HV9X2H0SELMAYILDIZ',
    username: 'selma-yildiz',
    ad: 'Selma',
    soyad: 'Yıldız',
    email: 'selma.yildiz@baskentemlak.com',
    telefon: '+90 536 111 88 77',
    hesap_tipi: 'Emlak Danışmanı',
    uyelik_tarihi: '2026-01-30T11:00:00.000Z',
    avatar: 'https://i.pravatar.cc/200?img=49',
    biyografi: 'Ankara Çayyolu hattında yeni nesil danışmanlık.',
    lisans_no: 'TR-DAN-2026-0091',
    ofis_adi: 'Başkent Emlak',
    kyc_durumu: 'İnceleme',
    kyc_tarihi: '2026-04-15T16:20:00.000Z',
    uyelik_puani: 4.1,
    aktif_ilan_sayisi: 1,
    toplam_goruntulenme: 720,
  },
];

/**
 * Mock current user — uygulama her zaman ilk kullanıcı olarak oturum açmış
 * varsayar. Backend yok; oturum yönetimi placeholder.
 */
const CURRENT_USER_ID = MOCK_USERS[0].user_id;

/** username'e göre kullanıcıyı döner; yoksa undefined. */
export function getUserByUsername(username: string): User | undefined {
  return MOCK_USERS.find((u) => u.username === username);
}

/** user_id'ye göre kullanıcıyı döner; yoksa undefined. */
export function getUserById(user_id: string): User | undefined {
  return MOCK_USERS.find((u) => u.user_id === user_id);
}

/** Mock current user — `Mehmet Aydın` (Bireysel, KYC Onaylandı). */
export function getCurrentUser(): User {
  const u = MOCK_USERS.find((x) => x.user_id === CURRENT_USER_ID);
  if (!u) {
    throw new Error('Mock current user bulunamadı.');
  }
  return u;
}

/** Mock oturum bilgisi. */
export function getCurrentSession(): AuthSession {
  const u = getCurrentUser();
  return {
    user_id: u.user_id,
    username: u.username,
    hesap_tipi: u.hesap_tipi,
    giris_tarihi: '2026-05-10T07:30:00.000Z',
  };
}

/**
 * Listings modülündeki `sahip_ad` ile eşleşmek için kullanıcının
 * "görüntü adı"nı üretir. Kurumsal → şirket_adi, Danışman → ofis_adi,
 * Bireysel → ad + soyad.
 */
export function userDisplayName(user: User): string {
  if (user.hesap_tipi === 'Kurumsal' && user.sirket_adi) {
    return user.sirket_adi;
  }
  if (user.hesap_tipi === 'Emlak Danışmanı' && user.ofis_adi) {
    // Bireysel danışman ad+soyad olarak görünür ama listings'te ofis adı
    // veya ad+soyad geçebilir. Önce ad+soyad döndür; tüketici override eder.
    return `${user.ad} ${user.soyad}`;
  }
  return `${user.ad} ${user.soyad}`;
}

/**
 * Profil sayfasının ilanları filtrelerken denemesi için olası tüm
 * `sahip_ad` varyasyonlarını üretir.
 */
export function userListingNames(user: User): string[] {
  const out: string[] = [];
  out.push(`${user.ad} ${user.soyad}`);
  if (user.sirket_adi) out.push(user.sirket_adi);
  if (user.ofis_adi) out.push(user.ofis_adi);
  return Array.from(new Set(out));
}

/** User → Account indirgemesi (liste/grid render için). */
export function toAccount(user: User): Account {
  return {
    user_id: user.user_id,
    username: user.username,
    goruntu_adi: userDisplayName(user),
    hesap_tipi: user.hesap_tipi,
    kyc_durumu: user.kyc_durumu,
    uyelik_puani: user.uyelik_puani,
    avatar: user.avatar,
  };
}

/** KYC durumu için renk varyantı + Türkçe açıklama. */
export function kycStatusMeta(status: KYCStatus): {
  variant: 'default' | 'secondary' | 'outline' | 'ghost';
  aciklama: string;
} {
  switch (status) {
    case 'Onaylandı':
      return {
        variant: 'default',
        aciklama:
          'Kimliğin doğrulandı. İlanların ve mesajların "Onaylı" rozeti ile gösterilir.',
      };
    case 'İnceleme':
      return {
        variant: 'secondary',
        aciklama:
          'Belgelerin inceleniyor. Genellikle 1-2 iş günü sürer; sonuç e-posta ile bildirilir.',
      };
    case 'Bekleniyor':
      return {
        variant: 'outline',
        aciklama: 'Henüz başvuru yapmadın. İlan yayınlamak için doğrulama gerekir.',
      };
    case 'Reddedildi':
      return {
        variant: 'ghost',
        aciklama:
          'Başvurun onaylanmadı. Belgelerini yenileyerek tekrar başvurabilirsin.',
      };
  }
}
