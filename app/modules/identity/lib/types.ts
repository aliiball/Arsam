/**
 * Identity modülü tip tanımları.
 * M03 (Kullanıcı Yönetimi) + M04 (KYC/KYB / Kimlik Doğrulama) için
 * User, Account, KYCStatus ve AuthSession tiplerini içerir.
 */

/** Hesap türü — bireysel, kurumsal veya emlak danışmanı */
export type AccountType = 'Bireysel' | 'Kurumsal' | 'Emlak Danışmanı';

/** KYC süreç durumu — sahibinden tarzı kademeli onay */
export type KYCStatus = 'Bekleniyor' | 'İnceleme' | 'Onaylandı' | 'Reddedildi';

/**
 * Tek kullanıcı kaydı. Tüm hesap türleri (Bireysel/Kurumsal/Danışman)
 * aynı yapıda; tipe özel alanlar opsiyonel.
 */
export interface User {
  /** UUID v4 */
  user_id: string;
  /** URL-safe handle, profil URL'sinde kullanılır */
  username: string;
  ad: string;
  soyad: string;
  email: string;
  telefon: string;
  hesap_tipi: AccountType;
  /** ISO 8601 — kayıt tarihi */
  uyelik_tarihi: string;

  avatar?: string;
  biyografi?: string;

  /** Yalnızca Kurumsal */
  sirket_adi?: string;
  vergi_no?: string;

  /** Yalnızca Emlak Danışmanı */
  lisans_no?: string;
  ofis_adi?: string;

  kyc_durumu: KYCStatus;
  /** ISO 8601 — son KYC durum güncelleme tarihi */
  kyc_tarihi?: string;

  /** 0-5 arası ortalama değerlendirme puanı */
  uyelik_puani: number;
  aktif_ilan_sayisi: number;
  toplam_goruntulenme: number;
}

/**
 * Eşzamanlı oturum bilgisi. Mock olarak `getCurrentUser()` ile birlikte
 * `current` user'ı temsil eder.
 */
export interface AuthSession {
  user_id: string;
  username: string;
  hesap_tipi: AccountType;
  /** ISO 8601 — oturum açılış zamanı */
  giris_tarihi: string;
}

/**
 * Hesap özet kartı için indirgenmiş tip. Liste/grid'de hızlı render
 * gerektiğinde User yerine kullanılabilir.
 */
export interface Account {
  user_id: string;
  username: string;
  goruntu_adi: string;
  hesap_tipi: AccountType;
  kyc_durumu: KYCStatus;
  uyelik_puani: number;
  avatar?: string;
}
