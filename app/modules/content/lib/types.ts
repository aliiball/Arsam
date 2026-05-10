/**
 * Content modülü tip tanımları.
 * M16 — Blog yazıları, rehberler ve SEO içeriği.
 */

/** Blog yazıları için sabit kategori havuzu. */
export type BlogCategory =
  | 'Tapu'
  | 'Kredi'
  | 'Yatırım'
  | 'Şehir'
  | 'İç Tasarım'
  | 'Vergi';

/**
 * Tek bir blog yazısı.
 * `content` plain-text olup `\n\n` ile paragraflara bölünür.
 * H2 alt başlıklar `## ` prefix'i, alıntılar `> ` prefix'i,
 * liste maddeleri `- ` prefix'i ile işaretlenir.
 */
export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  /** Paragraflar `\n\n` ile ayrılır. Markdown-lite işaretler:
   *  `## Başlık`, `> alıntı`, `- liste` */
  content: string;
  author: string;
  author_bio: string;
  /** ISO 8601 */
  published_at: string;
  reading_time_minutes: number;
  tags: string[];
  featured: boolean;
}

/** Rehber adımı. */
export interface GuideStep {
  title: string;
  /** Çoklu paragraf: `\n\n` ile ayrılır. */
  content: string;
}

/** Uzun-form pratik rehber. */
export interface Guide {
  slug: string;
  title: string;
  description: string;
  steps: GuideStep[];
  author: string;
  /** ISO 8601 */
  published_at: string;
  reading_time_minutes: number;
}

/**
 * `/kategori/:slug` parse sonucu.
 * Örn: `satilik-daire-istanbul` →
 *   { transactionType: 'Satılık', altKategori: 'Daire', il: 'İstanbul' }
 */
export interface CategorySlugParsed {
  transactionType: 'Satılık' | 'Kiralık';
  altKategori: string;
  il: string;
  /** İnsan-okur başlık: "İstanbul'da Satılık Daire" */
  title: string;
  /** Slug parse edilemediyse true. */
  invalid: boolean;
}
