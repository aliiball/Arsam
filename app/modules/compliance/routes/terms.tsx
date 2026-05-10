/**
 * /terms — Kullanım Koşulları (M20).
 *
 * - Üyelik sözleşmesi niteliğinde, hukuki ton.
 * - Mobile-first: TOC mobilde collapsible, `lg+` sticky sol panel.
 */
import type { MetaFunction } from "react-router";
import {
  CaretDown,
  Scales,
  FileText,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Kullanım Koşulları — Arsam" },
  {
    name: "description",
    content:
      "Arsam Kullanım Koşulları ve Üyelik Sözleşmesi: hizmet tanımı, kullanıcı yükümlülükleri, ilan kuralları, ödeme ve cayma hakkı, sorumluluk sınırlamaları.",
  },
];

const SECTIONS = [
  { id: "hizmet", title: "1. Hizmet Tanımı" },
  { id: "yukumlulukler", title: "2. Kullanıcı Yükümlülükleri" },
  { id: "ilan-kurallari", title: "3. İlan Kuralları" },
  { id: "odeme-cayma", title: "4. Ödeme ve Cayma Hakkı" },
  { id: "sorumluluk", title: "5. Sorumluluk Sınırlamaları" },
  { id: "hesap-sonlandirma", title: "6. Hesap Sonlandırma" },
  { id: "yururluk", title: "7. Yürürlük ve Değişiklikler" },
] as const;

export default function TermsRoute() {
  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Compliance · M20
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Kullanım Koşulları
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Son güncelleme: 10 Mayıs 2026 · Yürürlük: 10 Mayıs 2026
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <Scales size={14} aria-hidden="true" />
              Üyelik sözleşmesi
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <FileText size={14} aria-hidden="true" />
              v4.1
            </span>
          </div>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Mobile collapsible TOC */}
          <details className="lg:hidden group rounded-2xl border border-border bg-card overflow-hidden">
            <summary
              className={cn(
                "list-none cursor-pointer min-h-[44px] flex items-center justify-between gap-3 px-4 py-3",
                "text-sm font-medium text-foreground select-none",
              )}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                İçindekiler
              </span>
              <CaretDown
                size={16}
                aria-hidden="true"
                className="transition-transform group-open:rotate-180"
              />
            </summary>
            <nav className="px-2 pb-3" aria-label="İçindekiler">
              <ul className="flex flex-col">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block min-h-[44px] flex items-center px-3 py-2 rounded-xl text-sm text-foreground hover:bg-muted/60"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>

          <aside className="hidden lg:block">
            <nav
              aria-label="İçindekiler"
              className="sticky top-24 self-start rounded-2xl border border-border bg-card p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                İçindekiler
              </p>
              <ul className="mt-3 flex flex-col gap-1">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block px-3 py-2 rounded-xl text-sm text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-3xl text-foreground">
            <p className="text-base leading-relaxed text-muted-foreground">
              İşbu Kullanım Koşulları (&ldquo;Sözleşme&rdquo;), Maslak Mah.
              Büyükdere Cad. No:255 Sarıyer / İstanbul adresinde mukim Arsam
              Teknoloji A.Ş. (&ldquo;Arsam&rdquo;) ile arsam.com.tr alan
              adından ve mobil uygulamalardan erişilen platforma
              (&ldquo;Platform&rdquo;) üye olan ya da Platform&apos;u
              ziyaret eden gerçek veya tüzel kişi (&ldquo;Kullanıcı&rdquo;)
              arasında akdedilmiştir. Platform&apos;a erişiminiz ve
              hizmetlerimizden yararlanmanız bu Sözleşme&apos;yi okuduğunuz,
              anladığınız ve hükümlerini kabul ettiğiniz anlamına gelir.
            </p>

            <section id="hizmet" className="mt-10 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                1. Hizmet Tanımı
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Arsam, gayrimenkul alım, satım ve kiralama amacıyla ilan
                yayınlanmasına imkân tanıyan; ilan arama, filtreleme, harita
                üzerinden inceleme, ilan sahibi ile mesajlaşma, ücretli
                vitrin ve doping ürünleri ile premium üyelik gibi katma
                değerli hizmetler sunan bir çevrim içi pazar yeridir. Arsam,
                ilanların yer aldığı içerik bakımından 5651 sayılı Kanun
                anlamında yer sağlayıcı sıfatına haizdir; ilanların gerçek,
                doğru ve mevzuata uygun olduğunu garanti etmez.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Arsam taraflar arasında doğrudan emlak komisyonculuğu
                yapmamakta, taraf olunan satış veya kira sözleşmelerinin
                kurulması ve ifasından sorumlu tutulmamaktadır. Platform,
                ilanların görünürlüğünü artırmaya yönelik ücretli ek
                hizmetler sunabilir; bu hizmetlerin nitelikleri ve fiyatları
                Platform&apos;da güncel olarak yayınlanır.
              </p>
            </section>

            <section id="yukumlulukler" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                2. Kullanıcı Yükümlülükleri
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Kullanıcı, Platform&apos;a ilettiği tüm bilgilerin doğru,
                güncel ve eksiksiz olduğunu; on sekiz yaşını doldurduğunu;
                hesabını yalnızca kendisi adına kullanacağını; şifresini
                üçüncü kişilerle paylaşmayacağını; başka bir kişinin kimlik,
                iletişim veya finansal bilgilerini izinsiz kullanmayacağını
                kabul ve taahhüt eder. Hesap güvenliği Kullanıcı&apos;nın
                sorumluluğundadır; şüpheli erişimi derhâl Arsam&apos;a
                bildirmek zorundadır.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Kullanıcı, Platform&apos;u 5237 sayılı Türk Ceza Kanunu,
                5651 sayılı Kanun, 6502 sayılı Tüketicinin Korunması
                Hakkında Kanun ve sair mevzuata aykırı amaçlarla
                kullanmayacağını; Arsam&apos;ın ya da üçüncü kişilerin fikrî
                ve sınai mülkiyet haklarını ihlal etmeyeceğini;
                otomatik araçlarla (bot, scraper, headless tarayıcı) toplu
                veri kazıma yapmayacağını; Platform&apos;un işleyişini
                bozacak girişimlerde bulunmayacağını kabul eder.
              </p>
            </section>

            <section id="ilan-kurallari" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                3. İlan Kuralları
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                İlan veren Kullanıcı; ilan konusu gayrimenkulün maliki, vekili
                veya yetkili acentesi olduğunu; ilan içeriğinin gerçeğe uygun,
                fiyat ve özellik bilgilerinin doğru olduğunu; fotoğraf ve
                görsellerin ilanın gerçekte ait olduğu taşınmaza ilişkin
                bulunduğunu beyan eder. Aynı taşınmaz için birden fazla aktif
                ilan açılması, yanıltıcı fiyat verilmesi, alakasız kategoride
                yayın yapılması ve aşırı tekrar yasaktır.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Aşağıdaki içerikler kesinlikle yasaktır ve Arsam tarafından
                önceden bildirimde bulunulmaksızın kaldırılır: yasa dışı
                ürün/hizmet teklifi, ayrımcı veya nefret içerikli ifadeler,
                tüketiciyi yanıltan reklam, üçüncü kişilere ait fotoğraf veya
                metinlerin izinsiz kullanımı, kişisel verilerin rızasız ifşası,
                iletişim bilgilerinin ilan görseline gömülmesi, döviz/kripto
                varlık karşılığı satış, çalıntı veya hukuki çekişmeli mülkler.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Telif ve fikrî haklara saygı esastır. Yüklediğiniz görsellerin
                ve metinlerin telif hakkına sahip olduğunuzu ve Arsam&apos;a
                bunları yayınlamak için münhasır olmayan kullanım hakkı
                tanıdığınızı kabul edersiniz. İhlal bildiriminiz hâlinde Arsam
                Notice &amp; Takedown prosedürünü işletir.
              </p>
            </section>

            <section id="odeme-cayma" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                4. Ödeme ve Cayma Hakkı
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Vitrin, doping, premium üyelik gibi ücretli hizmetler için
                ödemeler, PCI-DSS sertifikalı ödeme kuruluşları aracılığıyla
                tahsil edilir. Fiyatlara KDV dahildir; faturalar elektronik
                olarak düzenlenip Kullanıcı&apos;nın hesabına iletilir.
                Otomatik yenilemeli abonelikler, sona ermeden 7 gün önce
                e-posta ile hatırlatılır.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Mesafeli Sözleşmeler Yönetmeliği uyarınca, dijital içerik
                kapsamında olan ücretli hizmetlerde Kullanıcı&apos;nın
                ifaya başlanmadan önce vereceği onay ile cayma hakkı sona
                erer. Hizmetin henüz aktive edilmediği durumlarda ödeme
                tarihinden itibaren 14 gün içinde gerekçesiz cayma hakkını
                kullanabilirsiniz; iade ödemesi en geç 14 gün içinde aynı
                yöntemle yapılır. Doping/vitrin ürünleri ilana uygulandığı
                andan itibaren ifa edilmiş kabul edilir.
              </p>
            </section>

            <section id="sorumluluk" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                5. Sorumluluk Sınırlamaları
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Arsam, Platform&apos;u &ldquo;olduğu gibi&rdquo; sunar.
                İlanların doğruluğu, taşınmazların hukuki durumu, tarafların
                iyi niyeti ve sözleşmenin ifa edilip edilmeyeceği konusunda
                garanti vermez. Kullanıcılar arasındaki anlaşmazlıklar,
                Arsam&apos;ın taraf olmadığı bağımsız hukuki ilişkiler
                niteliğindedir. Arsam, sahte veya hukuka aykırı ilanların
                tespiti hâlinde bunları kaldırma ve ilgili Kullanıcı&apos;nın
                hesabını askıya alma hakkını saklı tutar.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Arsam&apos;ın sorumluluğu, hizmetin sunulduğu ay için
                Kullanıcı&apos;nın ödediği bedel ile sınırlıdır. Mücbir
                sebepler (deprem, sel, savaş, salgın, internet altyapı
                kesintileri, kamu otoritesi kararları) süresince Arsam
                hizmet kesintilerinden sorumlu tutulamaz.
              </p>
            </section>

            <section id="hesap-sonlandirma" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                6. Hesap Sonlandırma
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Kullanıcı dilediği zaman hesap ayarlarından üyeliğini
                sonlandırma talebinde bulunabilir; talep yetkili kontroller
                sonrasında en geç 30 gün içinde işleme alınır. Yasa gereği
                saklanması gereken kayıtlar (fatura, log, KYC) ilgili azami
                süreler boyunca anonimleştirilmemiş şekilde saklanmaya devam
                eder.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Sözleşmenin esaslı ihlali, sahte ilan yayınlanması,
                dolandırıcılık girişimi, kötü niyetli kullanım, başka
                kullanıcılara taciz veya yetkili makamların kararı
                hâllerinde Arsam, Kullanıcı&apos;nın hesabını derhâl ve
                tek taraflı askıya alabilir veya sona erdirebilir; ödenmiş
                ücretler iade edilmez ve Arsam&apos;ın tazminat hakları
                saklıdır.
              </p>
            </section>

            <section id="yururluk" className="mt-12 mb-4 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                7. Yürürlük ve Değişiklikler
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                İşbu Sözleşme Kullanıcı&apos;nın elektronik ortamda kabul
                etmesi ile yürürlüğe girer ve süresiz olarak akdedilmiş
                sayılır. Arsam, ihtiyaç duyulması hâlinde Sözleşme
                hükümlerini değiştirme hakkını saklı tutar; esaslı
                değişiklikler en az 14 gün önceden e-posta ve uygulama içi
                bildirim ile duyurulur. Değişikliklerin yürürlüğe girmesinden
                sonra Platform&apos;un kullanımı, güncel metnin kabul
                edildiği anlamına gelir.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Sözleşme&apos;den doğan uyuşmazlıklarda Türk hukuku
                uygulanır; İstanbul Çağlayan Mahkemeleri ve İcra Daireleri
                yetkilidir. Tüketici sıfatını haiz Kullanıcılar bakımından,
                ilgili tüketici hakem heyetlerinin parasal sınırları
                içerisinde başvuru yetkisi saklıdır.
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
