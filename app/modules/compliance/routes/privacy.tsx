/**
 * /privacy — Gizlilik Politikası (M20).
 *
 * - KVKK uyumlu, profesyonel hukuki ton.
 * - Mobile-first: TOC mobilde üstte collapsible `<details>`, `lg+` sol sticky panel.
 * - Max okuma genişliği `max-w-3xl`; başlıklar `font-serif`, gövde Inter.
 */
import type { MetaFunction } from "react-router";
import {
  CaretDown,
  ShieldCheck,
  FileText,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Gizlilik Politikası — Arsam" },
  {
    name: "description",
    content:
      "Arsam Gizlilik Politikası: kişisel verilerin toplanması, kullanımı, paylaşımı, saklanma süreleri ve KVKK kapsamındaki haklarınız.",
  },
];

const SECTIONS = [
  { id: "toplanan-veriler", title: "1. Toplanan Veriler" },
  { id: "kullanim-amaci", title: "2. Verilerin Kullanım Amacı" },
  { id: "ucuncu-taraflar", title: "3. Üçüncü Taraflarla Paylaşım" },
  { id: "saklama", title: "4. Veri Saklama Süreleri" },
  { id: "haklariniz", title: "5. Haklarınız (KVKK Madde 11)" },
  { id: "iletisim", title: "6. İletişim" },
] as const;

export default function PrivacyRoute() {
  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Sayfa başlığı */}
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Compliance · M20
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Gizlilik Politikası
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Son güncelleme: 10 Mayıs 2026 · Yürürlük: 10 Mayıs 2026
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <ShieldCheck size={14} aria-hidden="true" />
              KVKK uyumlu
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <FileText size={14} aria-hidden="true" />
              v3.2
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

          {/* Desktop sticky TOC */}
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

          {/* İçerik */}
          <article className="max-w-3xl text-foreground">
            <p className="text-base leading-relaxed text-muted-foreground">
              İşbu Gizlilik Politikası, Arsam markası altında faaliyet gösteren
              Arsam Teknoloji A.Ş. (&ldquo;Arsam&rdquo; veya &ldquo;Şirket&rdquo;)
              tarafından, 6698 sayılı Kişisel Verilerin Korunması Kanunu
              (&ldquo;KVKK&rdquo;) ve ilgili ikincil mevzuat çerçevesinde, sahibinden
              tarzı emlak platformumuzu (&ldquo;Platform&rdquo;) ziyaret eden ve
              kullanan tüm gerçek kişilerin (&ldquo;Kullanıcı&rdquo;) kişisel
              verilerinin nasıl işlendiğini açıklamak amacıyla hazırlanmıştır.
              Platforma erişim sağlamanız ve hizmetlerimizi kullanmanız bu
              politikanın güncel halini okuduğunuz ve veri işleme faaliyetleri
              hakkında bilgilendirildiğiniz anlamına gelir.
            </p>

            <section id="toplanan-veriler" className="mt-10 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                1. Toplanan Veriler
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Platformun sunulması, üyelik tesisi, ilan yayınlanması, mesajlaşma,
                ödeme, doğrulama, müşteri desteği ve yasal yükümlülüklerin yerine
                getirilmesi süreçlerinde aşağıda kategorize edilen kişisel veriler
                işlenmektedir:
              </p>
              <ul className="mt-4 flex flex-col gap-3 text-base leading-relaxed text-foreground/90">
                <li>
                  <strong className="font-semibold text-foreground">
                    Kimlik bilgileri:
                  </strong>{" "}
                  ad, soyad, T.C. kimlik numarası (yalnızca bireysel KYC
                  doğrulamasında, ücretli üyelikte veya yasa gereği),
                  doğum tarihi, vergi kimlik numarası (kurumsal üyeler).
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    İletişim bilgileri:
                  </strong>{" "}
                  e-posta adresi, cep telefonu numarası, açık adres ve ilan
                  konumuna ilişkin il/ilçe/mahalle bilgisi.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    İlan ve içerik verileri:
                  </strong>{" "}
                  yayınladığınız ilanların içeriği, yüklediğiniz fotoğraflar, kroki
                  ve videolar, fiyat, m², oda sayısı gibi öznitelikler ile ilan
                  görüntüleme, favori ve mesaj geçmişi.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    İşlem ve ödeme verileri:
                  </strong>{" "}
                  vitrin, doping, premium üyelik gibi ücretli hizmetlere ilişkin
                  fatura bilgileri, ödeme yöntemi (maskelenmiş kart bilgisi),
                  fatura adresi ve ödeme tarihçesi. Tam kart bilgisi yalnızca PCI-DSS
                  sertifikalı ödeme kuruluşları nezdinde saklanır.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Davranışsal ve teknik veriler:
                  </strong>{" "}
                  IP adresi, cihaz tipi, işletim sistemi, tarayıcı bilgisi, oturum
                  süresi, ziyaret edilen sayfalar, arama sorguları ve filtreler,
                  tıklama akışı.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Çerez ve benzeri teknolojiler:
                  </strong>{" "}
                  zorunlu, fonksiyonel, analitik ve pazarlama çerezleri.
                  Detay için Çerez Aydınlatma Metni&apos;ne bakınız.
                </li>
              </ul>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                On sekiz yaşından küçüklerin Platform&apos;u kullanması yasaktır;
                bu yaş grubuna ilişkin veri toplandığı tespit edilirse, ilgili
                veriler gecikmeksizin imha edilir.
              </p>
            </section>

            <section id="kullanim-amaci" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                2. Verilerin Kullanım Amacı
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Topladığımız kişisel verileri, KVKK m.5 ve m.6 kapsamındaki hukuki
                sebeplere dayanarak; sözleşmenin kurulması ve ifası, hukuki
                yükümlülüğün yerine getirilmesi, meşru menfaat ile açık rızanın
                alındığı durumlarda işlemekteyiz.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Başlıca işleme amaçlarımız: üyelik ve ilan hizmetlerinin
                sunulması; kimlik ve telefon doğrulaması; ücretli ürün satışları
                için faturalandırma; sahte ilan, dolandırıcılık ve kötüye
                kullanım tespiti; arama, öneri ve reklam alaka düzeyinin
                artırılması; ürün analitiği ve A/B test; müşteri desteği ve
                anlaşmazlık çözümü; pazarlama izni vermiş kullanıcılara ticari
                elektronik ileti gönderimi; ve mevzuattan doğan saklama,
                bildirim ve raporlama yükümlülükleri.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Profilleme niteliği taşıyan otomatik karar verme süreçleri (örn.
                kişiye özel ilan önerileri) yalnızca sözleşmenin ifası veya açık
                rıza temelinde gerçekleştirilir; her durumda bu sürece itiraz
                etme ve insan müdahalesi talep etme hakkınız saklıdır.
              </p>
            </section>

            <section id="ucuncu-taraflar" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                3. Üçüncü Taraflarla Paylaşım
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Kişisel verileriniz, hizmetin gereği ve yasal yükümlülükler
                ölçüsünde aşağıdaki alıcı gruplarıyla paylaşılabilir: ödeme
                kuruluşları ve bankalar; KYC/AML hizmet sağlayıcıları; bulut
                altyapı ve barındırma sağlayıcıları; e-posta, SMS ve push
                bildirim altyapısı; analitik ve pazarlama platformları (yalnızca
                rıza varsa); harita ve coğrafi bilgi sistemleri; bağımsız
                denetçiler; hukuk ve mali müşavirler; ve yetkili kamu kurum ve
                kuruluşları.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Yurt dışına aktarım, KVKK m.9 hükümleri çerçevesinde, açık rıza
                veya Kurul tarafından öngörülen yeterli koruma önlemlerinin
                (taahhütname, bağlayıcı şirket kuralları) varlığı halinde
                gerçekleştirilir. Pazarlama amaçlı veri aktarımları hiçbir
                koşulda açık rıza olmaksızın yapılmaz.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Platform üzerinde yayınladığınız ilanların içeriği, fotoğrafları
                ve görünür hale getirdiğiniz iletişim bilgileri, ilanı
                görüntüleyen tüm Kullanıcılar tarafından görülebilir;
                bu kapsamda kamuya açık paylaşımdan doğan sonuçların
                sorumluluğu Kullanıcı&apos;ya aittir.
              </p>
            </section>

            <section id="saklama" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                4. Veri Saklama Süreleri
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Kişisel veriler, ilgili mevzuatta öngörülen veya işleme
                amacının gerektirdiği süre boyunca, Kişisel Veri Saklama ve
                İmha Politikamıza uygun olarak muhafaza edilir.
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-base leading-relaxed text-foreground/90">
                <li>
                  <strong className="font-semibold text-foreground">
                    Üyelik bilgileri:
                  </strong>{" "}
                  üyelik aktif olduğu sürece + sona ermesinden itibaren 10 yıl
                  (Türk Borçlar Kanunu zamanaşımı).
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    İlan içerikleri:
                  </strong>{" "}
                  yayından kalktıktan sonra 3 yıl (uyuşmazlık ve denetim
                  amaçlı).
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Fatura ve mali kayıtlar:
                  </strong>{" "}
                  Vergi Usul Kanunu uyarınca 5 yıl, Türk Ticaret Kanunu
                  uyarınca 10 yıl.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Trafik ve log kayıtları:
                  </strong>{" "}
                  5651 sayılı Kanun uyarınca 2 yıl.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Pazarlama izinleri:
                  </strong>{" "}
                  rıza geri alınana veya 3 yıl etkileşim olmamasına kadar.
                </li>
              </ul>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Saklama süresi sona eren veriler altı aylık periyodik imha
                döngülerinde silinir, yok edilir veya anonim hale getirilir.
              </p>
            </section>

            <section id="haklariniz" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                5. Haklarınız (KVKK Madde 11)
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                İlgili kişi sıfatıyla, KVKK m.11 uyarınca şu haklara sahipsiniz:
                kişisel verilerinizin işlenip işlenmediğini öğrenme; işlenmişse
                buna ilişkin bilgi talep etme; işleme amacını ve verilerin amaca
                uygun kullanılıp kullanılmadığını öğrenme; yurt içinde veya
                yurt dışında verilerinizin aktarıldığı üçüncü kişileri bilme;
                verilerinizin eksik veya yanlış işlenmiş olması halinde
                düzeltilmesini talep etme; KVKK m.7&apos;de öngörülen şartlar
                çerçevesinde silinmesini veya yok edilmesini isteme; düzeltme,
                silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü
                kişilere bildirilmesini isteme; otomatik sistemler aracılığıyla
                analiz edilmek suretiyle aleyhinize bir sonucun ortaya
                çıkmasına itiraz etme; ve hukuka aykırı işleme nedeniyle
                zarara uğramanız halinde tazminat talep etme.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground/90">
                Bu haklarınızı kullanmak için{" "}
                <a
                  href="/iz-sil"
                  className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Veri Silme &amp; DSAR formumuzu
                </a>{" "}
                kullanabilir; alternatif olarak Veri Sorumlusuna Başvuru Usul ve
                Esasları Hakkında Tebliğ uyarınca yazılı olarak veya
                kvkk@arsam.com.tr e-posta adresine güvenli elektronik imza ile
                başvurabilirsiniz. Talepleriniz, başvurunun Şirket&apos;e
                ulaştığı tarihten itibaren en geç 30 gün içerisinde
                sonuçlandırılır.
              </p>
            </section>

            <section id="iletisim" className="mt-12 mb-4 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                6. İletişim
              </h2>
              <div className="mt-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Veri Sorumlusu
                </p>
                <p className="mt-2 text-base font-medium text-foreground">
                  Arsam Teknoloji Anonim Şirketi
                </p>
                <dl className="mt-3 grid gap-3 text-sm text-foreground/90 sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground">MERSİS</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      0123-4567-8901-2345
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">VKN</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      1234567890
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Adres</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      Maslak Mah. Büyükdere Cad. No:255, Sarıyer / İstanbul
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">DPO e-posta</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      kvkk@arsam.com.tr
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Destek</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      destek@arsam.com.tr
                    </dd>
                  </div>
                </dl>
              </div>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
