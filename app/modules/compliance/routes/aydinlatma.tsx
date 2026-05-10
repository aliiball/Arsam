/**
 * /aydinlatma — KVKK Madde 10 Aydınlatma Metni (M20).
 *
 * - Veri Sorumlusu, işleme amaçları, hukuki sebepler, aktarım, yöntem, haklar.
 * - Mobile-first: TOC mobilde collapsible, `lg+` sticky sol panel.
 */
import type { MetaFunction } from "react-router";
import {
  CaretDown,
  ShieldCheck,
  IdentificationCard,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "KVKK Aydınlatma Metni — Arsam" },
  {
    name: "description",
    content:
      "6698 sayılı KVKK madde 10 uyarınca Arsam tarafından sunulan Aydınlatma Metni: veri sorumlusu, işleme amaçları, hukuki sebepler, aktarımlar ve haklarınız.",
  },
];

const SECTIONS = [
  { id: "veri-sorumlusu", title: "1. Veri Sorumlusu" },
  { id: "isleme-amaclari", title: "2. İşleme Amaçları" },
  { id: "hukuki-sebepler", title: "3. Hukuki Sebepler" },
  { id: "veri-kategorileri", title: "4. Veri Kategorileri" },
  { id: "aktarim", title: "5. Aktarımlar" },
  { id: "yontem", title: "6. Toplama Yöntemi" },
  { id: "haklar", title: "7. İlgili Kişinin Hakları" },
  { id: "basvuru", title: "8. Başvuru Yöntemi" },
] as const;

export default function AydinlatmaRoute() {
  return (
    <>
      <Header />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Compliance · M20 · KVKK m.10
          </p>
          <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
            Aydınlatma Metni
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Son güncelleme: 10 Mayıs 2026 · Versiyon: 2.4
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <ShieldCheck size={14} aria-hidden="true" />
              KVKK m.10
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <IdentificationCard size={14} aria-hidden="true" />
              VERBİS kayıtlı
            </span>
          </div>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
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
              İşbu Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması
              Kanunu&apos;nun (&ldquo;KVKK&rdquo;) 10. maddesi ile Aydınlatma
              Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar
              Hakkında Tebliğ kapsamında, kişisel verilerinizin Arsam
              Teknoloji A.Ş. tarafından hangi amaçlarla, hangi hukuki
              sebeplere dayanılarak ve ne şekilde işleneceği konusunda
              ilgili kişileri bilgilendirmek amacıyla hazırlanmıştır.
            </p>

            <section id="veri-sorumlusu" className="mt-10 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                1. Veri Sorumlusu
              </h2>
              <div className="mt-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
                <p className="text-base font-medium text-foreground">
                  Arsam Teknoloji Anonim Şirketi
                </p>
                <dl className="mt-3 grid gap-3 text-sm text-foreground/90 sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground">Ticaret sicil</dt>
                    <dd className="mt-0.5 font-medium">
                      İstanbul Tic. Sic. Md. — 123456-5
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">MERSİS</dt>
                    <dd className="mt-0.5 font-medium">
                      0123-4567-8901-2345
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">VKN</dt>
                    <dd className="mt-0.5 font-medium">1234567890</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">VERBİS sicil</dt>
                    <dd className="mt-0.5 font-medium">VR-2026-00482</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Adres</dt>
                    <dd className="mt-0.5 font-medium">
                      Maslak Mah. Büyükdere Cad. No:255, 34485 Sarıyer / İstanbul
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">DPO</dt>
                    <dd className="mt-0.5 font-medium">kvkk@arsam.com.tr</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">KEP</dt>
                    <dd className="mt-0.5 font-medium">
                      arsam.teknoloji@hs01.kep.tr
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            <section id="isleme-amaclari" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                2. İşleme Amaçları
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Kişisel verileriniz; üyelik tesisi ve ilan yayını süreçlerinin
                yürütülmesi, kimlik ve telefon doğrulaması, sahte ilan ve
                dolandırıcılığın tespiti, müşteri destek taleplerinin
                karşılanması, ücretli hizmetlerin faturalandırılması ve
                muhasebe kaydı, ürün analitiği ve hizmet kalitesinin
                artırılması, açık rıza vermeniz hâlinde pazarlama amaçlı
                ticari elektronik iletilerin gönderilmesi, mevzuattan doğan
                kayıt, raporlama ve bildirim yükümlülüklerinin yerine
                getirilmesi ve hukuki uyuşmazlıkların yönetimi amaçlarıyla
                işlenmektedir.
              </p>
            </section>

            <section id="hukuki-sebepler" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                3. Hukuki Sebepler
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Verileriniz, KVKK m.5/2 ve m.6 kapsamında; sözleşmenin
                kurulması veya ifasıyla doğrudan ilgili olması (üyelik ve
                ücretli hizmet sözleşmeleri), kanunlarda açıkça öngörülmesi
                (5651 sayılı Kanun, Vergi Usul Kanunu, Türk Ticaret Kanunu),
                hukuki yükümlülüğün yerine getirilebilmesi için zorunlu
                olması, bir hakkın tesisi-kullanılması-korunması için
                zorunlu olması ve veri sorumlusunun meşru menfaatleri için
                veri işlenmesinin zorunlu olması (sahtecilik tespiti, ürün
                güvenliği) hukuki sebeplerine dayanılarak işlenir.
                Pazarlama, çerez tabanlı izleme ve özel nitelikli verilerin
                işlenmesi ise münhasıran açık rızanıza dayalıdır.
              </p>
            </section>

            <section id="veri-kategorileri" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                4. Veri Kategorileri
              </h2>
              <ul className="mt-4 flex flex-col gap-2 text-base leading-relaxed text-foreground/90">
                <li>
                  <strong className="font-semibold text-foreground">
                    Kimlik:
                  </strong>{" "}
                  ad, soyad, T.C. kimlik no (yalnızca KYC), doğum tarihi.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    İletişim:
                  </strong>{" "}
                  e-posta, cep telefonu, adres.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Müşteri işlem:
                  </strong>{" "}
                  ilan içerikleri, mesajlar, talep ve şikayetler.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Finansal:
                  </strong>{" "}
                  fatura bilgileri, ödeme yöntemi, IBAN (kurumsal hesap için).
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    İşlem güvenliği:
                  </strong>{" "}
                  IP adresi, oturum logları, çerez kimlikleri.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Pazarlama:
                  </strong>{" "}
                  alışkanlık ve beğeni profilleri (rıza varsa).
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Görsel ve işitsel:
                  </strong>{" "}
                  ilan fotoğrafları, destek aramalarında ses kaydı (rıza
                  vermeniz hâlinde).
                </li>
              </ul>
            </section>

            <section id="aktarim" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                5. Aktarımlar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Kişisel verileriniz; KVKK m.8 ve m.9 hükümleri çerçevesinde,
                amaçla sınırlı ve veri minimizasyonu ilkesine uygun şekilde
                yetkili kamu kurum ve kuruluşlarına, ödeme ve elektronik para
                kuruluşlarına, KYC/AML sağlayıcılarına, bulut altyapı ve
                e-posta/SMS/push iletişim hizmet sağlayıcılarına, harita ve
                coğrafi bilgi sistemlerine, bağımsız denetçilere ve hukuk
                müşavirlerine aktarılabilir. Yurt dışı aktarımlar yalnızca
                Kurul tarafından öngörülen koruma önlemleri (taahhütname,
                BCR) veya açık rıza kapsamında gerçekleştirilir.
              </p>
            </section>

            <section id="yontem" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                6. Toplama Yöntemi
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Veriler; Platform üzerindeki üyelik ve ilan formları, mobil
                uygulamalar, çağrı merkezi, e-posta, sözleşmeler, çerezler,
                log altyapısı ve KYC sağlayıcıları aracılığıyla otomatik veya
                kısmen otomatik yollarla toplanır. Resmî kurumlardan veya
                kamuya açık kaynaklardan elde edilen veriler de işbu metin
                kapsamındadır.
              </p>
            </section>

            <section id="haklar" className="mt-12 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                7. İlgili Kişinin Hakları
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                KVKK m.11 uyarınca; verilerinizin işlenip işlenmediğini,
                işleniyorsa amaç ve aktarım bilgilerini öğrenme; eksik veya
                yanlış işlenmiş verilerin düzeltilmesini, silinmesini ya da
                yok edilmesini talep etme; otomatik sistemler aracılığıyla
                analiz edilmek suretiyle aleyhinize bir sonucun ortaya
                çıkmasına itiraz etme; ve hukuka aykırı işleme nedeniyle
                zarara uğramanız hâlinde tazminat talep etme haklarına
                sahipsiniz.
              </p>
            </section>

            <section id="basvuru" className="mt-12 mb-4 scroll-mt-24">
              <h2 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-foreground">
                8. Başvuru Yöntemi
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">
                Haklarınızı kullanmak için Veri Sorumlusuna Başvuru Usul ve
                Esasları Hakkında Tebliğ&apos;de belirtilen asgari unsurları
                içeren talebinizi; (i) ıslak imzalı dilekçe ile yukarıda
                belirtilen şirket adresine, (ii) güvenli elektronik imza,
                mobil imza veya sistemimizde kayıtlı e-postanız ile{" "}
                <span className="font-medium">kvkk@arsam.com.tr</span>{" "}
                adresine, (iii) KEP ile{" "}
                <span className="font-medium">arsam.teknoloji@hs01.kep.tr</span>{" "}
                adresine, ya da (iv){" "}
                <a
                  href="/iz-sil"
                  className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Veri Silme &amp; DSAR formumuz
                </a>{" "}
                üzerinden iletebilirsiniz. Talebiniz, niteliğine göre en
                geç 30 gün içinde ücretsiz olarak sonuçlandırılır;
                işlemin ayrıca bir maliyet gerektirmesi hâlinde Kurul&apos;ca
                belirlenen tarifedeki ücret talep edilebilir.
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
