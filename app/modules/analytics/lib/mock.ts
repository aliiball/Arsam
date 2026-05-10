/**
 * Analytics modülü mock verisi.
 * 1 UserAnalytics snapshot + 5 SavedSearch.
 */

import { MOCK_LISTINGS } from '~/modules/listings/lib/mock';
import type { SavedSearch, UserAnalytics } from './types';

// ---------------------------------------------------------------------------
// Top listings — MOCK_LISTINGS'ten en yüksek görüntülenme 5 tanesi
// ---------------------------------------------------------------------------

const TOP_LISTINGS_RAW = [...MOCK_LISTINGS]
  .sort((a, b) => b.goruntulenme - a.goruntulenme)
  .slice(0, 5);

// ---------------------------------------------------------------------------
// UserAnalytics
// ---------------------------------------------------------------------------

export const MOCK_USER_ANALYTICS: UserAnalytics = {
  total_views: 12450,
  total_views_delta_pct: 8,
  total_favorites: 340,
  total_favorites_delta_pct: 12,
  total_messages: 28,
  total_messages_delta_pct: -3,
  doping_effectiveness_pct: 67,
  doping_effectiveness_delta_pct: 5,
  daily_views: [
    { day: 'Pzt', count: 1620 },
    { day: 'Sal', count: 1840 },
    { day: 'Çar', count: 1980 },
    { day: 'Per', count: 1720 },
    { day: 'Cum', count: 2160 },
    { day: 'Cmt', count: 1480 },
    { day: 'Paz', count: 1650 },
  ],
  daily_messages: [
    { day: 'Pzt', count: 4 },
    { day: 'Sal', count: 6 },
    { day: 'Çar', count: 3 },
    { day: 'Per', count: 5 },
    { day: 'Cum', count: 7 },
    { day: 'Cmt', count: 2 },
    { day: 'Paz', count: 1 },
  ],
  top_listings: TOP_LISTINGS_RAW.map((l) => ({
    listing_id: l.ilan_id,
    title: l.baslik,
    views: l.goruntulenme,
    favorites: l.favori_sayisi,
  })),
  view_sources: [
    { source: 'Arama', pct: 45 },
    { source: 'Harita', pct: 20 },
    { source: 'Direkt link', pct: 18 },
    { source: 'Sosyal medya', pct: 12 },
    { source: 'Diğer', pct: 5 },
  ],
  cohort: {
    yeni_pct: 62,
    tekrar_pct: 38,
  },
};

// ---------------------------------------------------------------------------
// SavedSearch
// ---------------------------------------------------------------------------

export const MOCK_SAVED_SEARCHES: SavedSearch[] = [
  {
    search_id: 'srch-001',
    name: 'İstanbul aile konutu',
    filter_summary: 'İstanbul · Satılık · 3+1 · 2-5M TL · Asansör',
    notification_freq: 'Anlık',
    new_results_count: 4,
    url: '/ilan?il=İstanbul&transaction_type=Satılık&oda=3%2B1&min=2000000&max=5000000',
    created_at: '2026-04-12T09:00:00Z',
  },
  {
    search_id: 'srch-002',
    name: 'Antalya yazlık',
    filter_summary: 'Antalya · Satılık · Yazlık · 3-7M TL',
    notification_freq: 'Günlük',
    new_results_count: 2,
    url: '/ilan?il=Antalya&alt_kategori=Yazlık&transaction_type=Satılık',
    created_at: '2026-03-28T14:30:00Z',
  },
  {
    search_id: 'srch-003',
    name: 'Kadıköy kiralık 2+1',
    filter_summary: 'İstanbul Kadıköy · Kiralık · 2+1 · 25-45K TL/ay',
    notification_freq: 'Anlık',
    new_results_count: 7,
    url: '/ilan?il=İstanbul&ilce=Kadıköy&transaction_type=Kiralık&oda=2%2B1',
    created_at: '2026-05-01T11:15:00Z',
  },
  {
    search_id: 'srch-004',
    name: 'İzmir Karşıyaka sahil',
    filter_summary: 'İzmir Karşıyaka · Satılık · 4+1 · Deniz manzaralı',
    notification_freq: 'Haftalık',
    new_results_count: 1,
    url: '/ilan?il=İzmir&ilce=Karşıyaka&transaction_type=Satılık&oda=4%2B1',
    created_at: '2026-02-15T08:00:00Z',
  },
  {
    search_id: 'srch-005',
    name: 'Bursa yatırımlık daire',
    filter_summary: 'Bursa Nilüfer · Satılık · 2+1 / 3+1 · Krediye uygun',
    notification_freq: 'Kapalı',
    new_results_count: 0,
    url: '/ilan?il=Bursa&ilce=Nilüfer&transaction_type=Satılık',
    created_at: '2026-01-20T16:45:00Z',
  },
];

// ---------------------------------------------------------------------------
// Helper'lar
// ---------------------------------------------------------------------------

export function getCurrentUserAnalytics(): UserAnalytics {
  return MOCK_USER_ANALYTICS;
}

export function getSavedSearches(): SavedSearch[] {
  return MOCK_SAVED_SEARCHES;
}

export function getSavedSearchById(id: string): SavedSearch | undefined {
  return MOCK_SAVED_SEARCHES.find((s) => s.search_id === id);
}
