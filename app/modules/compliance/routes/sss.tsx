/**
 * /sss — Sıkça Sorulan Sorular / Yardım Merkezi (M20).
 *
 * - Hero + arama bar (görsel/mock — client-side filter).
 * - Kategori chip filtreleri.
 * - Native `<details>` accordion — JS gerekmez, mobil dostu.
 * - 14 soru, gerçekçi Türkçe yanıtlar.
 */
import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import {
  MagnifyingGlass,
  Question,
  CaretDown,
  HeadCircuit,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Yardım Merkezi · Sıkça Sorulan Sorular — Arsam" },
  {
    name: "description",
    content:
      "Arsam ilan, üyelik, ödeme, premium, güvenlik ve hesap yönetimi hakkında en çok sorulan sorular ve cevapları.",
  },
];

type FaqCategory =
  | "tumu"
  | "ilan"
  | "odeme"
  | "premium"
  | "guvenlik"
  | "hesap"
  | "diger";

type Faq = {
  id: string;
  category: Exclude<FaqCategory, "tumu">;
  question: string;
  answer: string[];
};

const CATEGORIES: { value: FaqCategory; label: string }[] = [
  { value: "tumu", label: "Tümü" },
  { value: "ilan", label: "İlan vermek" },
  { value: "odeme", label: "Ödeme" },
  { value: "premium", label: "Premium" },
  { value: "guvenlik", label: "Güvenlik" },
  { value: "hesap", label: "Hesap" },
  { value: "diger", label: "Diğer" },
];

const FAQS: Faq[] = [
  {
    id: "ilan-ucretli-mi",
    category: "ilan",
    question: "İlan yayınlamak ücretli mi?",
    answer: [
      "Bireysel kullanıcılar için temel ilan yayınlama ücretsizdir; aynı anda üç adete kadar aktif konut ilanını ücret ödemeden yayınlayabilirsiniz. Üç ilanı aşan bireysel ilan başına ve kurumsal hesaplarda paket ücretleri uygulanır.",
      "Vitrin, doping, üst sıralama gibi öne çıkarma ürünleri ve premium üyelik dışındaki kategorilerde (arsa, iş yeri, devren satılık) ücretlendirme farklılık gösterir. Güncel paket fiyatları ilan oluşturma adımında ve fiyatlandırma sayfamızda yer alır.",
    ],
  },
  {
    id: "vitrin-nedir",
    category: "premium",
    question: "Vitrin nedir, nasıl satın alınır?",
    answer: [
      "Vitrin; ilanınızın ilgili kategori sayfasının üst kısmında, görsel olarak öne çıkmış bir kart ile yer almasını sağlayan ücretli bir ürünüdür. Vitrindeki ilanlar standart ilanlara göre 4-7 kat daha fazla görüntülenme alır.",
      "Vitrin satın almak için ilanınızın detay sayfasında bulunan 'Öne çıkar' düğmesine tıklayın, süre seçin (3, 7 veya 30 gün) ve ödeme adımını tamamlayın. Vitrin süresi tükendiğinde ilanınız standart sıralamaya geri döner.",
    ],
  },
  {
    id: "doping-nedir",
    category: "premium",
    question: "Doping ne işe yarar?",
    answer: [
      "Doping ürünleri ilanınızın belirli aralıklarla otomatik olarak listenin başına yenilenmesini sağlar. Tek seferlik 'Üst sırada güncelle' işleminden farkı, satın alınan paketin süresi boyunca düzenli yenileme yapmasıdır.",
      "Üç farklı dopingimiz vardır: günlük yenileme (her gün öğleden önce), saatlik yenileme (premium kullanıcılara özel), ve A+ doping (acil rozetli sticky görünüm). Doping ile vitrin birlikte kullanıldığında erişim katlanır.",
    ],
  },
  {
    id: "hesap-nasil-silinir",
    category: "hesap",
    question: "Hesabımı nasıl silerim?",
    answer: [
      "Hesabınızı kalıcı olarak silmek için Hesap Ayarları > Hesabı kapat menüsünü kullanabilir veya KVKK Madde 7 kapsamında Veri Silme talep formumuzu doldurabilirsiniz. Talebiniz en geç 30 gün içinde sonuçlandırılır.",
      "Mevzuat gereği saklanması zorunlu olan kayıtlar (faturalar, trafik logları, KYC kayıtları) ilgili azami süreler boyunca anonimleştirilmemiş hâlde tutulmaya devam eder; bu süre sonunda otomatik olarak imha edilir.",
    ],
  },
  {
    id: "sifre-unuttum",
    category: "hesap",
    question: "Şifremi unuttum, ne yapmalıyım?",
    answer: [
      "Giriş ekranında bulunan 'Şifremi unuttum' bağlantısına tıklayın, hesabınıza tanımlı e-posta adresinizi girin. Birkaç dakika içinde size bağlantılı bir sıfırlama e-postası iletilir; bu bağlantı 60 dakika boyunca geçerlidir.",
      "E-posta gelmiyorsa lütfen spam klasörünü kontrol edin. Eğer hesabınızın e-postasına da erişiminiz yoksa kvkk@arsam.com.tr adresine, kimliğinizi doğrulayan belge ile birlikte yazılı başvuruda bulunabilirsiniz.",
    ],
  },
  {
    id: "kyc-zorunlu-mu",
    category: "guvenlik",
    question: "KYC (kimlik doğrulama) zorunlu mu?",
    answer: [
      "Bireysel hesapların oluşturulması ve standart konut ilanı yayınlanması için KYC zorunlu değildir. Ancak ücretli ürün satın almak, kurumsal hesap açmak, mesajlaşmada üst seviye limitlere erişmek ve para iadesi taleplerini hızlandırmak için T.C. kimliği veya pasaport ile doğrulama yapmanızı tavsiye ederiz.",
      "KYC sürecinde alınan veriler Türkiye'de yerleşik, MASAK&apos;a kayıtlı sertifikalı bir kimlik doğrulama sağlayıcısı tarafından şifreli kanaldan işlenir; ham görseller Arsam sunucularında saklanmaz.",
    ],
  },
  {
    id: "odeme-guvenli-mi",
    category: "odeme",
    question: "Ödeme güvenli mi?",
    answer: [
      "Tüm ödeme işlemleri PCI-DSS Level 1 sertifikalı, BDDK lisanslı bir ödeme kuruluşu üzerinden iframe / 3D Secure akışıyla gerçekleştirilir. Kart numaranız, son kullanma tarihi ve CVV bilgileri Arsam sunucularına asla iletilmez ve saklanmaz.",
      "İşlemleriniz tokenize edilmiş anahtarlarla yürütülür; ek olarak FraudGuard adlı dolandırıcılık tespit motorumuz yüksek riskli ödemeleri ek doğrulama isteyerek otomatik yavaşlatır.",
    ],
  },
  {
    id: "mesajlasma-anonim-mi",
    category: "guvenlik",
    question: "Mesajlaşma anonim mi?",
    answer: [
      "Platform içi mesajlaşmada cep telefonu numaranız ve e-posta adresiniz karşı tarafa otomatik olarak görünmez. Bunun yerine ilana özel bir geçici proxy numara veya rumuz görünür. Bu sayede iletişim güvenliği sağlanır.",
      "Telefon numaranızı yine de paylaşmak isterseniz, mesajlaşma içerisindeki 'Numaramı paylaş' düğmesini kullanabilirsiniz. Numaranızın görsele gömülerek ilana eklenmesi yasaktır ve içerik kontrolünde otomatik tespit edilir.",
    ],
  },
  {
    id: "sahte-ilan",
    category: "guvenlik",
    question: "Sahte ilan gördüm, nasıl bildirim?",
    answer: [
      "Her ilanın sağ üst köşesinde 'Şikayet et' düğmesi vardır. Şikayet kategorisini (sahte ilan, alakasız kategori, telif ihlali, hakaret içeren içerik vb.) seçip kısa bir açıklama yaptığınızda Trust Squad'ımız 24 saat içinde inceleme başlatır.",
      "Doğrulanan sahte ilanlar kaldırılır ve ilan veren kullanıcı hesabı, ihlal şiddetine göre uyarı, askıya alma veya kalıcı kapatma yaptırımıyla karşılaşır. Acil durumlarda doğrudan destek@arsam.com.tr adresine de yazabilirsiniz.",
    ],
  },
  {
    id: "komisyon-orani",
    category: "odeme",
    question: "Komisyon oranı nedir?",
    answer: [
      "Arsam emlakçılık yapmaz; alıcı ile satıcı arasında doğrudan komisyon almaz. Platform ücreti yalnızca ilan görünürlüğünü artıran ürünler (vitrin, doping, premium) için tahsil edilir.",
      "Kurumsal ofislere yönelik abonelik paketlerinde aylık sabit ücret modeli uygulanır; satış başına ek bir komisyon kesilmez. Detaylı fiyat tarifesini arsam.com.tr/fiyatlar adresinde bulabilirsiniz.",
    ],
  },
  {
    id: "anlasmazlik",
    category: "diger",
    question: "Anlaşmazlık çıkarsa ne yapılır?",
    answer: [
      "Arsam, ilan üzerinden tanışan alıcı ve satıcı arasındaki sözleşmenin tarafı değildir; ancak Trust Squad ekibimiz iyi niyet aracılığı yapabilir. Anlaşmazlık durumunda öncelikle iki tarafın e-posta yazışmalarını ve ödeme dekontlarını saklayın, sonra destek@arsam.com.tr üzerinden bize bildirim yapın.",
      "Tüketici sıfatını haiz kullanıcılar 6502 sayılı Kanun çerçevesinde Tüketici Hakem Heyeti veya Tüketici Mahkemesi&apos;ne başvuru hakkına sahiptir. Hukuki uyuşmazlıklarda Türk hukuku uygulanır ve İstanbul Çağlayan Mahkemeleri yetkilidir.",
    ],
  },
  {
    id: "mobil-uygulama",
    category: "diger",
    question: "Mobil uygulama var mı?",
    answer: [
      "Evet. Arsam iOS (App Store) ve Android (Google Play) için yerel uygulamalara sahiptir. Uygulamada web sürümünün tüm özelliklerinin yanı sıra anlık bildirim, fotoğraf çekip yükleme, harita üzerinden çevre keşfi ve biyometrik giriş gibi mobil özel özellikler bulunur.",
      "Uygulamayı indirmek için ana sayfa altındaki QR kodu telefonunuza okutabilir veya doğrudan mağaza üzerinden 'Arsam' aratabilirsiniz. Uygulama Türkçe ve İngilizce arayüz desteği sunar.",
    ],
  },
  {
    id: "ilan-onay-suresi",
    category: "ilan",
    question: "İlanım ne zaman yayına girer?",
    answer: [
      "İlanlar, otomatik içerik kontrolünden geçtikten sonra ortalama 5-15 dakika içinde yayına alınır. Manuel inceleme gerektiren durumlarda (ilk ilan, yüksek riskli kategoriler, daha önce uyarı almış hesap) süre 24 saate kadar uzayabilir.",
      "Yayına alınmayan ilanlar için neden açıklaması e-posta ile bildirilir; düzeltmeyi yaptıktan sonra ilanı 'Onaya gönder' düğmesi ile yeniden iletebilirsiniz.",
    ],
  },
  {
    id: "tapu-bilgisi",
    category: "ilan",
    question: "Tapu bilgilerimi paylaşmam gerekir mi?",
    answer: [
      "Hayır. Tapu fotoğrafının ya da TKGM kaydının ilanda yayınlanması zorunlu değildir ve Arsam bu bilgileri talep etmez. İlan içeriğinde tapu numarası, ada/parsel veya kişisel tapu fotoğrafı paylaşılmamalıdır.",
      "Bu tür bilgileri yalnızca alıcı adayıyla yüz yüze veya noter aracılığıyla, kimlik teyidinin yapıldığı güvenli bir kanalda paylaşmanızı tavsiye ederiz. Yetkisiz tapu paylaşımı kişisel veri ihlaline yol açabilir.",
    ],
  },
];

function normalize(text: string) {
  return text
    .toLocaleLowerCase("tr")
    .replace(/[İ]/g, "i")
    .replace(/[Iı]/g, "i")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export default function SssRoute() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<FaqCategory>("tumu");

  const filtered = useMemo(() => {
    const q = normalize(search.trim());
    return FAQS.filter((f) => {
      if (category !== "tumu" && f.category !== category) return false;
      if (!q) return true;
      const hay = normalize(f.question + " " + f.answer.join(" "));
      return hay.includes(q);
    });
  }, [search, category]);

  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Compliance · M20 · Yardım merkezi
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Sıkça sorulan sorular
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Yayında olan ilanlar, ödeme, premium ürünler, güvenlik ve hesap
            yönetimi hakkında en çok merak edilenlerin cevapları.
          </p>
        </header>

        {/* Arama */}
        <div className="mt-6 max-w-3xl">
          <label htmlFor="faq-search" className="sr-only">
            Sorular içinde ara
          </label>
          <div
            className={cn(
              "flex items-center gap-3 rounded-2xl border border-border bg-card",
              "px-4 min-h-[52px] focus-within:border-foreground/40",
            )}
          >
            <MagnifyingGlass
              size={18}
              aria-hidden="true"
              className="text-muted-foreground"
            />
            <input
              id="faq-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Anahtar kelime ile ara: vitrin, doping, ödeme..."
              className="flex-1 bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="text-xs font-medium text-muted-foreground hover:text-foreground min-h-[44px] px-2"
              >
                Temizle
              </button>
            )}
          </div>
        </div>

        {/* Kategori chip'leri */}
        <div
          role="tablist"
          aria-label="Kategori filtresi"
          className="mt-5 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((c) => {
            const active = category === c.value;
            return (
              <button
                key={c.value}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(c.value)}
                className={cn(
                  "min-h-[44px] inline-flex items-center rounded-full border px-4 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent text-accent-foreground border-transparent"
                    : "bg-card text-foreground border-border hover:bg-muted/60",
                )}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Liste + sağ kolonda CTA */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px]">
          <section aria-label="Soru listesi" className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {filtered.length} sonuç
            </p>

            {filtered.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-border bg-card p-8 text-center">
                <Question
                  size={28}
                  weight="duotone"
                  aria-hidden="true"
                  className="mx-auto text-muted-foreground"
                />
                <h2 className="mt-3 font-serif text-xl font-light tracking-tight text-foreground">
                  Bu sorguda eşleşme bulunamadı
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Filtreyi temizleyerek veya farklı bir anahtar kelime ile
                  yeniden deneyin.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-5"
                  onClick={() => {
                    setSearch("");
                    setCategory("tumu");
                  }}
                >
                  Filtreleri temizle
                </Button>
              </div>
            ) : (
              <ul className="mt-4 flex flex-col gap-3">
                {filtered.map((faq) => (
                  <li key={faq.id}>
                    <details className="group rounded-2xl border border-border bg-card overflow-hidden">
                      <summary
                        className={cn(
                          "list-none cursor-pointer min-h-[44px] flex items-start justify-between gap-4",
                          "px-5 py-4 select-none",
                        )}
                      >
                        <span className="flex-1 font-serif text-lg font-light tracking-tight text-foreground">
                          {faq.question}
                        </span>
                        <CaretDown
                          size={18}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <div className="px-5 pb-5 pt-1 border-t border-border/60">
                        {faq.answer.map((p, i) => (
                          <p
                            key={i}
                            className="mt-3 text-base leading-relaxed text-foreground/90 first:mt-3"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Sağ panel */}
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-3">
            <div className="rounded-2xl border border-border bg-card p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <HeadCircuit
                  size={20}
                  weight="duotone"
                  aria-hidden="true"
                />
              </span>
              <h2 className="mt-3 font-serif text-xl font-light tracking-tight text-foreground">
                Cevabını bulamadın mı?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Destek ekibimiz Pazartesi-Cuma 09:00-18:00 saatleri arasında
                Türkçe yanıt veriyor. Ortalama yanıt süresi 4 saatin altında.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button asChild className="w-full">
                  <a href="/destek">Destek merkezine git</a>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href="/iz-sil">Veri silme talebi</a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Daha fazla
              </p>
              <ul className="mt-3 flex flex-col gap-2 text-sm">
                <li>
                  <a
                    href="/privacy"
                    className="text-foreground hover:underline underline-offset-4"
                  >
                    Gizlilik Politikası
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="text-foreground hover:underline underline-offset-4"
                  >
                    Kullanım Koşulları
                  </a>
                </li>
                <li>
                  <a
                    href="/aydinlatma"
                    className="text-foreground hover:underline underline-offset-4"
                  >
                    KVKK Aydınlatma Metni
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
