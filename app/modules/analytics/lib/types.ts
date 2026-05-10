/**
 * Analytics modülü tip tanımları.
 * M15 — Üye analitik panel + kayıtlı aramalar.
 */

/** Bildirim sıklığı seçenekleri. */
export type NotificationFreq = 'Anlık' | 'Günlük' | 'Haftalık' | 'Kapalı';

/** Görüntülenme kaynağı (referrer). */
export interface ViewSource {
  source: 'Arama' | 'Harita' | 'Direkt link' | 'Sosyal medya' | 'Diğer';
  pct: number;
}

/** Tek günlük zaman serisi noktası. */
export interface DailyPoint {
  /** Etiket — Pzt, Sal, vb. */
  day: string;
  count: number;
}

/** Top listings satırı — mock için yeterli alan seti. */
export interface TopListingMetric {
  listing_id: string;
  title: string;
  views: number;
  favorites: number;
}

/** Cohort: yeni ziyaretçi vs tekrar gelen. */
export interface CohortStats {
  yeni_pct: number;
  tekrar_pct: number;
}

/**
 * Üye için kapsamlı analitik snapshot'ı.
 */
export interface UserAnalytics {
  total_views: number;
  total_views_delta_pct: number;
  total_favorites: number;
  total_favorites_delta_pct: number;
  total_messages: number;
  total_messages_delta_pct: number;
  doping_effectiveness_pct: number;
  doping_effectiveness_delta_pct: number;
  daily_views: DailyPoint[];
  daily_messages: DailyPoint[];
  top_listings: TopListingMetric[];
  view_sources: ViewSource[];
  cohort: CohortStats;
}

/**
 * Üyenin kaydettiği arama. URL üzerinden ilan listesine yönlendirilir.
 */
export interface SavedSearch {
  search_id: string;
  name: string;
  /** "İstanbul · Satılık · 3+1 · 2-5M TL" gibi insan okur özet. */
  filter_summary: string;
  notification_freq: NotificationFreq;
  new_results_count: number;
  /** `/ilan?...` form. */
  url: string;
  created_at: string;
}
