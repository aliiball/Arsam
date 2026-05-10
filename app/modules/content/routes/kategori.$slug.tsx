/**
 * /kategori/:slug — SEO landing sayfası (M16).
 *
 * Slug format: `<transaction>-<altKategori>-<il>` örn. `satilik-daire-istanbul`.
 * Hero (h1 + 2-3 paragraf SEO metin) → filtreli ilan listesi → SEO content
 * blokları (bölge linkleri, fiyat aralığı, SSS) → footer SEO chips.
 */
import { useMemo } from "react";
import { Link, useParams, type MetaFunction } from "react-router";
import {
  ArrowRight,
  Buildings,
  CaretDown,
  CaretRight,
  House,
  MagnifyingGlass,
  MapPin,
  Question,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { cn } from "~/shared/lib/utils";

import { parseCategorySlug } from "~/modules/content/lib/mock";

import { ListingCard } from "~/modules/listings/components/ListingCard";
import { MOCK_LISTINGS } from "~/modules/listings/lib/mock";
import type { Listing } from "~/modules/listings/lib/types";

export const meta: MetaFunction = ({ params }) => {
  const slug = (params.slug as string) ?? "";
  const parsed = parseCategorySlug(slug);
  return [
    { title: `${parsed.title} İlanları — Arsam` },
    {
      name: "description",
      content: `${parsed.title} ilanları, fiyatları ve bölge analizleri. ${parsed.il}'da güvenilir emlak ilanları Arsam'da.`,
    },
  ];
};

interface PopularDistrict {
  name: string;
  description: string;
}

const ISTANBUL_DISTRICTS: PopularDistrict[] = [
  { name: "Beşiktaş", description: "Boğaz manzaralı premium konutlar" },
  { name: "Şişli", description: "İş merkezi yakın yüksek katlı" },
  { name: "Kadıköy", description: "Sosyal yaşam ve metro hattı" },
  { name: "Üsküdar", description: "Sahil ve tarihi doku" },
  { name: "Bakırköy", description: "Geleneksel orta-üst segment" },
  { name: "Beylikdüzü", description: "Yeni site projeleri" },
];

const ANTALYA_DISTRICTS: PopularDistrict[] = [
  { name: "Konyaaltı", description: "Sahile yakın yerel piyasa" },
  { name: "Muratpaşa", description: "Şehir merkezi ve Lara" },
  { name: "Alanya", description: "Mahmutlar ve yabancı talep" },
  { name: "Kemer", description: "Doğa içinde yazlık" },
  { name: "Serik", description: "Belek golf turizmi" },
];

const ANKARA_DISTRICTS: PopularDistrict[] = [
  { name: "Çankaya", description: "Diplomatik bölge, merkezi" },
  { name: "Yenimahalle", description: "Aile yapısı, orta segment" },
  { name: "Etimesgut", description: "Yeni yapılaşma" },
  { name: "Mamak", description: "Uygun fiyat bandı" },
];

const IZMIR_DISTRICTS: PopularDistrict[] = [
  { name: "Konak", description: "Şehir merkezi, ulaşım" },
  { name: "Karşıyaka", description: "Sahil hattı, tramvay" },
  { name: "Bornova", description: "Üniversite ve genç nüfus" },
  { name: "Bayraklı", description: "Yeni iş kuleleri" },
];

const BURSA_DISTRICTS: PopularDistrict[] = [
  { name: "Nilüfer", description: "Modern site projeleri" },
  { name: "Osmangazi", description: "Tarihi merkez" },
  { name: "Yıldırım", description: "Uygun fiyat bandı" },
  { name: "Mudanya", description: "Sahil ve deniz manzarası" },
];

const DISTRICT_MAP: Record<string, PopularDistrict[]> = {
  İstanbul: ISTANBUL_DISTRICTS,
  Antalya: ANTALYA_DISTRICTS,
  Ankara: ANKARA_DISTRICTS,
  İzmir: IZMIR_DISTRICTS,
  Bursa: BURSA_DISTRICTS,
};

interface FaqItem {
  q: string;
  a: string;
}

function buildFaq(
  il: string,
  altKategori: string,
  tx: "Satılık" | "Kiralık",
): FaqItem[] {
  const txWord = tx === "Satılık" ? "satılık" : "kiralık";
  return [
    {
      q: `${il}'da ${altKategori.toLocaleLowerCase("tr")} fiyatları ne kadar?`,
      a: `${il}'da ${txWord} ${altKategori.toLocaleLowerCase("tr")} fiyatları bölgeye, metrekareye, bina yaşına ve ulaşım imkânlarına göre değişir. Merkez ilçelerde fiyatlar genellikle ortalamanın üzerindeyken, dış ilçelerde daha uygun seçenekler bulabilirsiniz. Arsam'da ${il} bölgesindeki güncel ilanların tamamına göz atarak gerçek piyasa fiyatlarını karşılaştırabilirsiniz.`,
    },
    {
      q: `${il}'da ${txWord} ${altKategori.toLocaleLowerCase("tr")} ararken nelere dikkat etmeliyim?`,
      a: `Konum (toplu taşıma, eğitim ve sağlık erişimi), bina yaşı, yapı denetim raporu, tapu durumu ve aidat tutarı en önemli kalemlerdir. Krediyle alım yapacaksanız ekspertize uygun olup olmadığını da kontrol edin. Mahalleyi gece ve gündüz ayrı ayrı gezerek gerçek yaşam koşullarını gözlemleyin.`,
    },
    {
      q: `Tapu işlemleri için ne kadar masraf öngörülmeli?`,
      a: `Tapu harcı toplamı satış değerinin %4'üdür (alıcı %2, satıcı %2). Bunun yanına döner sermaye ücreti, ipotek harcı (kredili ise), DASK ve yan sigortalar eklenir. 5 milyon TL'lik bir alımda toplam tapu masrafları yaklaşık 250.000-280.000 TL bandına ulaşır.`,
    },
    {
      q: `Arsam'da ${il} ilanlarını nasıl filtrelerim?`,
      a: `Arsam ilan sayfasında il, ilçe, mahalle, oda sayısı, fiyat aralığı, metrekare, ısıtma tipi ve özellikler gibi filtreleri kombine kullanabilirsiniz. Aramayı kaydedip yeni ilanlardan anlık bildirim alabilirsiniz.`,
    },
  ];
}

function filterListingsForCategory(
  listings: Listing[],
  tx: "Satılık" | "Kiralık",
  altKategori: string,
  il: string,
): Listing[] {
  return listings.filter(
    (l) =>
      l.durum === "Yayında" &&
      l.transaction_type === tx &&
      l.alt_kategori === altKategori &&
      l.il === il,
  );
}

export default function KategoriRoute() {
  const params = useParams();
  const slug = params.slug ?? "";
  const parsed = parseCategorySlug(slug);

  const filtered = useMemo(() => {
    if (parsed.invalid) return [];
    return filterListingsForCategory(
      MOCK_LISTINGS,
      parsed.transactionType,
      parsed.altKategori,
      parsed.il,
    );
  }, [parsed.invalid, parsed.transactionType, parsed.altKategori, parsed.il]);

  const districts = DISTRICT_MAP[parsed.il] ?? ISTANBUL_DISTRICTS;
  const faq = useMemo(
    () => buildFaq(parsed.il, parsed.altKategori, parsed.transactionType),
    [parsed.il, parsed.altKategori, parsed.transactionType],
  );

  const txWord =
    parsed.transactionType === "Satılık" ? "satılık" : "kiralık";
  const altKatLower = parsed.altKategori.toLocaleLowerCase("tr");

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Sayfa konumu"
          className="flex items-center flex-wrap gap-1 text-xs sm:text-sm text-muted-foreground mb-6"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-foreground"
          >
            <House size={14} aria-hidden="true" /> Ana sayfa
          </Link>
          <CaretRight size={12} aria-hidden="true" />
          <Link to="/ilan" className="hover:text-foreground">
            İlanlar
          </Link>
          <CaretRight size={12} aria-hidden="true" />
          <span className="text-foreground">{parsed.title}</span>
        </nav>

        {/* Hero */}
        <header className="mb-10 sm:mb-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {parsed.invalid ? "Genel" : `${parsed.il} · SEO Landing`}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-foreground">
            {parsed.title}
            {!parsed.invalid && " İlanları"}
          </h1>
          {parsed.invalid ? (
            <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Geçersiz kategori bağlantısı. Lütfen{" "}
              <Link to="/ilan" className="text-foreground underline">
                ilan listesinden
              </Link>{" "}
              filtreleri seçerek arama yapın.
            </p>
          ) : (
            <div className="mt-4 max-w-3xl space-y-3 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                {parsed.il}'da {txWord} {altKatLower} arıyorsanız, Arsam'da güncel
                ilanların tamamına tek noktadan ulaşabilirsiniz. Şehrin merkezi
                ilçelerinden çevre semtlere uzanan geniş bir yelpazede, farklı
                bütçelere uygun seçenekleri yan yana görmek, doğru kararı verme
                sürecinizi kısaltır.
              </p>
              <p>
                Arsam'ın filtreleme altyapısı sayesinde oda sayısı, metrekare,
                bina yaşı, ısıtma tipi ve özellikler (asansör, otopark, balkon,
                havuz) gibi kriterleri kombine ederek size en uygun{" "}
                {altKatLower} ilanını saniyeler içinde bulabilirsiniz. Tüm
                ilanlar yayında olup tapu, krediye uygunluk ve güncellik
                kontrolünden geçer.
              </p>
              <p>
                Aşağıda {parsed.il}'da öne çıkan {txWord} {altKatLower}{" "}
                ilanlarımızı sıraladık. Sayfanın altında bölge analizleri ve
                sıkça sorulan sorular bölümlerinden detaylı bilgi alabilirsiniz.
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/ilan"
              className="inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 min-h-[44px]"
            >
              <MagnifyingGlass size={16} aria-hidden="true" />
              Tüm ilanları filtrele
            </Link>
            <Link
              to="/harita"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted/60 min-h-[44px]"
            >
              <MapPin size={16} aria-hidden="true" />
              Haritada göster
            </Link>
          </div>
        </header>

        {/* İlan listesi */}
        <section aria-labelledby="listings-heading" className="mb-14 sm:mb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h2
              id="listings-heading"
              className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
            >
              {parsed.invalid
                ? "Öne çıkan ilanlar"
                : `${parsed.il}'da ${parsed.altKategori} ilanları`}
            </h2>
            <p className="text-sm text-muted-foreground">
              {filtered.length > 0
                ? `${filtered.length} ilan listeleniyor`
                : "Bu kriterle eşleşen ilan bulunamadı"}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-muted/20 p-10 text-center">
              <Buildings
                size={36}
                weight="thin"
                className="mx-auto text-muted-foreground"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm text-muted-foreground">
                Şu anda bu kriterlere uyan ilan yok. Genel ilan listesinden
                başka aramalar deneyebilirsiniz.
              </p>
              <div className="mt-5">
                <Link
                  to="/ilan"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 min-h-[44px]"
                >
                  Tüm ilanlara git
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((l) => (
                <ListingCard key={l.ilan_id} listing={l} />
              ))}
            </div>
          )}
        </section>

        {!parsed.invalid && (
          <>
            {/* Bölgeler */}
            <section
              aria-labelledby="districts-heading"
              className="mb-12 sm:mb-16"
            >
              <h2
                id="districts-heading"
                className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
              >
                {parsed.il}'da popüler bölgeler
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                Aşağıdaki ilçeler, son aramalara göre {parsed.il}'da en çok
                tercih edilen bölgelerdir. Bölgenize tıklayarak ilanları
                filtreleyebilirsiniz.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {districts.map((d) => (
                  <Link
                    key={d.name}
                    to={`/ilan?il=${encodeURIComponent(parsed.il)}&ilce=${encodeURIComponent(d.name)}`}
                    className="group rounded-2xl border border-border bg-card p-4 sm:p-5 hover:border-foreground/30 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-lg font-medium text-foreground">
                        {d.name}
                      </h3>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="text-muted-foreground transition-transform group-hover:translate-x-0.5"
                      />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {d.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* SEO açıklama bloğu */}
            <section
              aria-labelledby="seo-content-heading"
              className="mb-12 sm:mb-16 p-6 sm:p-8 rounded-2xl border border-border bg-muted/30"
            >
              <h2
                id="seo-content-heading"
                className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
              >
                {parsed.il}'da {txWord} {altKatLower} fiyatları
              </h2>
              <div className="mt-4 space-y-4 text-base text-foreground/90 leading-relaxed">
                <p>
                  {parsed.il} emlak piyasası, Türkiye genelinin yansıması olarak
                  son yıllarda dinamik bir seyir izliyor. {parsed.altKategori}{" "}
                  segmenti özellikle merkezi ilçelerde değer kazanmaya devam
                  ederken, dış ilçelerde daha uygun fiyatlı seçenekler hâlâ
                  mevcut. Yeni metro hatları, kentsel dönüşüm projeleri ve iş
                  merkezlerine yakınlık fiyatı belirleyen en güçlü üç faktör
                  olarak öne çıkıyor.
                </p>
                <p>
                  Krediyle alım yapıyorsanız ekspertiz değerinin satış değerinin
                  altına düşmemesi için ilan başlığını dikkatle inceleyin; yapı
                  yaşı, kat irtifakı durumu ve binanın deprem yönetmeliğine
                  uygunluğu kredi onayını doğrudan etkiler. Bütçenize göre uygun
                  bir bölge belirlemek için Arsam'ın bölge bazlı filtre ve
                  haritada arama özelliklerinden faydalanın.
                </p>
                <p>
                  Aramayı tamamladıktan sonra ilgilendiğiniz ilanların yanındaki
                  "Aramayı kaydet" butonuyla bildirim açabilir, yeni ilanlardan
                  anlık veya günlük olarak haberdar olabilirsiniz. Böylece
                  pazara giren her yeni {altKatLower} sizin radarınızda olur.
                </p>
              </div>
            </section>

            {/* SSS */}
            <section
              aria-labelledby="faq-heading"
              className="mb-12 sm:mb-16"
            >
              <h2
                id="faq-heading"
                className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-6 inline-flex items-center gap-2"
              >
                <Question size={24} weight="duotone" aria-hidden="true" />
                Sıkça sorulan sorular
              </h2>
              <div className="space-y-3">
                {faq.map((item, idx) => (
                  <details
                    key={idx}
                    className="group rounded-2xl border border-border bg-card overflow-hidden"
                  >
                    <summary
                      className={cn(
                        "list-none cursor-pointer select-none px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3",
                        "text-sm sm:text-base font-medium text-foreground min-h-[44px]",
                      )}
                    >
                      <span className="flex-1">{item.q}</span>
                      <CaretDown
                        size={18}
                        aria-hidden="true"
                        className="flex-shrink-0 transition-transform group-open:rotate-180 text-muted-foreground"
                      />
                    </summary>
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-foreground/80 leading-relaxed">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Footer SEO chips */}
            <section
              aria-labelledby="seo-chips-heading"
              className="mb-6 pt-8 border-t border-border"
            >
              <h2
                id="seo-chips-heading"
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
              >
                İlgili aramalar
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { label: `${parsed.il} satılık daire`, slug: `satilik-daire-${parsed.il.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s")}` },
                  { label: `${parsed.il} kiralık daire`, slug: `kiralik-daire-${parsed.il.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s")}` },
                  { label: `${parsed.il} villa`, slug: `satilik-villa-${parsed.il.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s")}` },
                  { label: `${parsed.il} müstakil ev`, slug: `satilik-mustakil-${parsed.il.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s")}` },
                ].map((chip) => (
                  <Link
                    key={chip.slug}
                    to={`/kategori/${chip.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3 py-2 text-xs sm:text-sm text-foreground hover:bg-muted/60 transition min-h-[36px]"
                  >
                    <MagnifyingGlass size={12} aria-hidden="true" />
                    {chip.label}
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
