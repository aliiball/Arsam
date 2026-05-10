/**
 * Listings modülü tip tanımları.
 * Sahibinden tarzı emlak portalı için ilan, filtre ve sıralama tipleri.
 */

/** Üst kategori — emlak türü */
export type ListingKategori =
  | 'Konut'
  | 'İşyeri'
  | 'Arsa'
  | 'Devre Mülk'
  | 'Bina'
  | 'Turistik Tesis';

/** İşlem tipi — satış / kira ayrımı */
export type TransactionType =
  | 'Satılık'
  | 'Kiralık'
  | 'Devren Satılık'
  | 'Devren Kiralık';

/** Yapı tipi — bina malzemesi */
export type YapiTipi = 'Betonarme' | 'Çelik' | 'Ahşap' | 'Kargir' | 'Yığma';

/** Para birimi — Türkiye'de yaygın 5 birim */
export type ParaBirimi = 'TRY' | 'USD' | 'EUR' | 'GBP' | 'AED';

/** Oda sayısı — TR konvansiyonu */
export type OdaSayisi =
  | '1+0'
  | '1+1'
  | '2+1'
  | '3+1'
  | '4+1'
  | '5+1'
  | '6+';

/** Bulunduğu kat — sayı veya özel değer */
export type BulunduguKat = 'Bodrum' | 'Zemin' | 'Çatı' | string;

/** Isıtma tipi */
export type IsitmaTipi =
  | 'Kombi (Doğalgaz)'
  | 'Merkezi'
  | 'Klima'
  | 'Soba'
  | 'Yerden Isıtma'
  | 'Yok';

/** Tapu durumu */
export type TapuDurumu =
  | 'Kat Mülkiyetli'
  | 'Kat İrtifakı'
  | 'Hisseli Tapu'
  | 'Müstakil'
  | 'Arsa Tapulu';

/** Yayın durumu */
export type ListingDurum = 'Taslak' | 'Yayında' | 'Pasif' | 'Süresi Doldu';

/** İlan sahibi tipi */
export type SahipTipi = 'Bireysel' | 'Emlak Ofisi' | 'Danışman';

/** Filtrelenebilir amenity (özellik) anahtarları */
export type AmenityKey =
  | 'balkon'
  | 'asansor'
  | 'otopark'
  | 'bahce'
  | 'havuz'
  | 'guvenlik'
  | 'esyali';

/**
 * Tek ilan kaydı. M01 modülünün ana tipi.
 * UAVT mock — il/ilçe/mahalle string olarak tutulur.
 */
export interface Listing {
  /** UUID v4 */
  ilan_id: string;
  baslik: string;
  aciklama: string;

  // Kategori
  kategori: ListingKategori;
  /** Konut için: 'Daire' | 'Villa' | 'Müstakil' | 'Yazlık' | 'Residence' */
  alt_kategori: string;
  transaction_type: TransactionType;
  yapi_tipi: YapiTipi;

  // Konum
  il: string;
  ilce: string;
  mahalle: string;
  latitude: number;
  longitude: number;
  /** true ise sokak/bina_no gizlenir, mahalle gösterilir */
  konum_gizle: boolean;

  // Fiyat
  fiyat: number;
  para_birimi: ParaBirimi;

  // Mülk özellikleri
  m2_brut: number;
  m2_net: number;
  oda_sayisi: OdaSayisi;
  banyo_sayisi: number;
  bina_yasi: number;
  bulundugu_kat: BulunduguKat;
  toplam_kat: number;

  // Mühendislik
  isitma_tipi: IsitmaTipi;

  // Amenities
  balkon: boolean;
  asansor: boolean;
  otopark: boolean;
  bahce: boolean;
  havuz: boolean;
  guvenlik: boolean;
  esyali: boolean;

  // Yasal
  tapu_durumu: TapuDurumu;
  krediye_uygun: boolean;

  // Yayın
  durum: ListingDurum;
  /** ISO 8601 */
  yayin_tarihi: string;
  /** ISO 8601 */
  son_gecerlilik: string;

  // İstatistikler
  goruntulenme: number;
  favori_sayisi: number;

  // Sahip
  sahip_tipi: SahipTipi;
  sahip_ad: string;

  /** Placeholder URL'ler — frontend mock */
  fotograflar: string[];

  // Vurgu (premium)
  vitrin: boolean;
  acil: boolean;
}

/**
 * Listing arama/filtreleme parametreleri.
 * Tüm alanlar opsiyonel; AND ile birleştirilir.
 */
export interface ListingFilter {
  kategori?: ListingKategori;
  alt_kategori?: string;
  transaction_type?: TransactionType;
  il?: string;
  ilce?: string;
  fiyat_min?: number;
  fiyat_max?: number;
  oda_sayisi?: OdaSayisi[];
  m2_min?: number;
  m2_max?: number;
  bina_yasi_max?: number;
  isitma_tipi?: IsitmaTipi[];
  /** Listede yer alan tüm amenity'ler true olmalı */
  amenities?: AmenityKey[];
  para_birimi?: ParaBirimi;
  /** Başlık + açıklama içinde metin arama */
  search?: string;
}

/** Sıralama seçenekleri */
export type ListingSortBy =
  | 'tarih_yeni'
  | 'tarih_eski'
  | 'fiyat_artan'
  | 'fiyat_azalan'
  | 'm2_artan'
  | 'm2_azalan';
