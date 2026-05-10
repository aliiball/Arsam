/**
 * Content modülü mock verisi.
 * 6 blog yazısı + 4 rehber, tamamen Türkçe ve gerçekçi içerikle.
 */

import type {
  BlogCategory,
  BlogPost,
  CategorySlugParsed,
  Guide,
} from './types';

// ---------------------------------------------------------------------------
// Blog yazıları
// ---------------------------------------------------------------------------

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'istanbulda-konut-yatirimi-2026-bolge-analizi',
    title: "İstanbul'da Konut Yatırımı: 2026 Bölge Analizi",
    category: 'Yatırım',
    excerpt:
      'Boğaziçi köprülerinin batısı mı, Anadolu yakası mı? Metro hatları, kentsel dönüşüm planları ve fiyat trendleri ışığında 2026 yılı için bölge bölge yatırım haritası.',
    content: `İstanbul, son on yılda Türkiye konut piyasasının en hareketli sahnelerinden biri oldu. 2026'ya girerken metro hatlarının uzaması, kentsel dönüşümün yeni dalgası ve döviz kurlarındaki dalgalanmalar yatırımcı için tabloyu yeniden çiziyor. Bu yazıda bölge bölge bir analiz sunuyor; sermayenizi nereye yönlendirirseniz hem getiri hem likidite anlamında daha rahat edersiniz, sorusuna pratik cevap arıyoruz.

İlk durağımız Avrupa yakasında klasik yatırım bölgeleri olan Beşiktaş, Şişli ve Sarıyer ekseni. Levent–Maslak hattı kurumsal kiracılar için hâlâ zirvede; m² kira getirisi diğer ilçelere göre yüksek olsa da giriş bedeli çok kişiye uzak. Buna karşın Sarıyer'in Maslak sınırına yakın mahalleleri ile İstinye–Tarabya bandı, son iki yılda yapılan yeni projelerle daha "ulaşılabilir" bir lüks konut hattı oluşturdu.

## Anadolu Yakasında Yükselen Yıldızlar

Anadolu yakasında Kadıköy artık doygunluk noktasına yaklaştı; hâlâ değer kazanıyor ama eski yıllardaki çift haneli reel artışlar geride kaldı. Buna karşılık Ataşehir'in finans merkezi etkisi, Ümraniye'nin metro genişlemesi ve Çekmeköy–Sancaktepe hattının yeni site projeleri yatırımcıyı çekiyor. Özellikle Ataşehir Batı–Finans Merkezi aksında 2+1 daireler hem kira getirisi hem yeniden satılabilirlik açısından dengeli bir profile sahip.

Pendik ve Tuzla bandı ise farklı bir oyun oynuyor: Sabiha Gökçen'e yakınlık, sanayi bölgelerinin dönüşümü ve Marmaray uzantıları sayesinde işçi ve mühendis profiline yönelik 1+1 ve 2+1 stüdyolar yüksek doluluk oranıyla çalışıyor.

## Avrupa Yakasında Dönüşüm Hattı

Bahçelievler, Bağcılar, Esenler üçgeni klasik anlamda lüks değil; ancak kentsel dönüşüm projeleri sayesinde 1990 öncesi binaların yerine yenileri yapıldıkça m² fiyatları rasyonel ölçekte artıyor. Bu hat orta-bütçeli yatırımcıların radarında olmalı.

Başakşehir ve Kayaşehir bölgesi yeni hastane kompleksi ve metro hatlarıyla beraber farklı bir denkleme dönüştü. Burada uzun vadeli bakış açısı kritik; 5 yıllık değer artışı için sabırlı sermaye gerekiyor.

> Yatırımcı için en kritik soru fiyat değil, fiyatın hangi gerekçeyle oluştuğudur. Metro çıkışı 800 metre içinde olan bir konut, 1.500 metredekine kıyasla likidite olarak iki kat avantajlıdır.

## Hangi Tip Yatırım Hangi Bölgeye?

Konut yatırımında her bölge her hedefe uymuyor. Pratik bir kılavuz çıkarmak gerekirse:

- Kira getirisi öncelikli ise: Ataşehir, Maltepe, Pendik, Esenyurt yeni projeler.
- Sermaye değer artışı öncelikli ise: Sarıyer–İstinye, Çekmeköy yeni site projeleri, Başakşehir.
- Hızlı çıkış (likidite) öncelikli ise: Kadıköy, Üsküdar Acıbadem, Beşiktaş Etiler.
- Lüks ve kurumsal kiracı: Levent–Maslak, Bebek, Etiler.

Tüm bunların ortak paydası şu: ulaşım altyapısı, eğitim kurumları yakınlığı ve dönüşüm planları, fiyatın gerekçesini oluşturan üç ana ayak. Bu üçünden ikisi yoksa fiyat artışı kalıcı değil, balon olabilir.

Son olarak, kredi koşullarını da bölge tercihinize katın. Bazı bankalar belirli bölgelerde proje bazlı düşük faizli paketler sunuyor; bu da net getiri hesabınızı doğrudan etkiler. 2026 yılı yüksek faiz dönemi sonrası normalleşme sürecini içereceği için kredi kullanım stratejiniz, bölge tercihiniz kadar önemli olacak.`,
    author: 'Mehmet Aydın',
    author_bio:
      '10 yılı aşkın süredir İstanbul konut piyasasını analiz eden gayrimenkul yazarı. Boğaziçi Üniversitesi mezunu, çeşitli emlak yayınlarında köşe yazarlığı yapıyor.',
    published_at: '2026-04-28T09:00:00Z',
    reading_time_minutes: 9,
    tags: ['İstanbul', 'Yatırım', '2026', 'Bölge Analizi'],
    featured: true,
  },
  {
    slug: 'tapu-harci-nedir-nasil-hesaplanir',
    title: 'Tapu Harcı Nedir, Nasıl Hesaplanır?',
    category: 'Tapu',
    excerpt:
      'Konut alırken karşınıza çıkan en somut maliyet kalemi tapu harcı. Oranı, hesaplama yöntemi, alıcı ve satıcı paylaşımı ve sık yapılan hatalar üzerine net bir rehber.',
    content: `Konut alım-satımında en kafa karıştırıcı kalemlerden biri tapu harcı. Çoğu alıcı, satış bedeli üzerinden ödenmesi gereken bu vergiyi son anda öğreniyor ve bütçesi sarsılıyor. Bu yazıda tapu harcının ne olduğunu, nasıl hesaplandığını ve pratik püf noktalarını adım adım inceleyeceğiz.

Tapu harcı, taşınmazın el değiştirmesi sırasında devletin aldığı vergidir. 2026 itibarıyla genel oran toplam %4'tür: alıcı %2, satıcı %2. Yani 5 milyon TL'lik bir konut için toplam tapu harcı 200.000 TL olur; tarafların her biri 100.000 TL öder.

## Hesaplama Tabanı: Beyan mı, Rayiç mi?

Hesaplamada dikkat edilmesi gereken en kritik nokta hesaplama tabanıdır. Tapu harcı, satış bedelinin altında olamaz ve aynı zamanda taşınmazın belediye tarafından açıklanan rayiç bedelinin altında da olamaz. İkisinden hangisi yüksekse harç onun üzerinden alınır.

Pratikte bu şu anlama gelir: 4 milyon TL'ye anlaştığınız bir daire için belediye rayicinin 4,5 milyon olduğunu öğrenirseniz, tapu harcı 4,5 milyon üzerinden hesaplanır. Düşük beyan kanunen yasaktır ve geriye dönük inceleme açıldığında ciddi cezalar doğurur.

## Kim Ne Kadar Öder?

Yasada hem alıcı hem satıcı eşit oranda harç ödemekle yükümlüdür. Ancak uygulamada bunun sözleşmeyle karşı tarafa yüklendiği durumlar görülür. Bu, taraflar arasındaki anlaşmaya bırakılmıştır; ancak tapu müdürlüğü iki tarafın ödemesini de tek tek kontrol eder.

> Sözleşmede "tüm tapu masrafları alıcıya aittir" gibi bir madde olsa da, kanunen satıcı kendi payını ödemekten kaçınamaz; alıcı sadece ekstradan ödemeyi kabul etmiş sayılır.

## Ek Kalemler: Sadece Harç Yetmez

Tapu işlemine giderken sadece harç hesaplamak yetmez. Yanına şu kalemleri de ekleyin:

- Döner sermaye ücreti (sabit, yaklaşık 1.500-2.000 TL bandında).
- Eğer kredi kullanıyorsanız ipotek tesis harcı (kredi tutarının binde 4,55'i).
- Tapu kaydı çıkarma, vekaletname düzenleme gibi noter masrafları.
- Konut sigortası ve DASK (alıcı için zorunlu).

Tüm bu kalemler toplandığında 5 milyon TL'lik bir alımda tapu masrafları kolaylıkla 250.000-280.000 TL bandına çıkar. Konut bütçesi yaparken bu rakamı fiyatın üzerine koymak şarttır.

## Sık Yapılan 3 Hata

İlki, satış bedelini düşük göstermek. Vergi avantajı sağladığı düşünülse de geriye dönük cezası ağırdır ve yıllar sonra bile karşınıza çıkabilir.

İkincisi, harcı satıcıdan tahsil etmemek. Sözlü anlaşmalar tapu müdürlüğünde geçerli sayılmaz; kim hangi miktarı ödüyor, makbuza işlenmiş olmalıdır.

Üçüncüsü, kredi kullanırken ipotek harcını unutmak. Bu kalem genelde gözden kaçırılır ve son anda alıcının cebinden çıkar; bütçenizde yer ayırmadan tapuya gitmeyin.

Sonuç olarak tapu harcı, konut alımının en görünür maliyetidir ve doğru hesaplandığında sürpriz yapmaz. Belediye rayicini önceden öğrenin, kendi payınız ile satıcının payını ayrı kalemler olarak sözleşmeye yazın ve tüm yan kalemleri toplam bütçeye dahil edin.`,
    author: 'Av. Sinem Korkmaz',
    author_bio:
      'İstanbul Barosu kayıtlı avukat. Gayrimenkul, miras ve tapu hukuku alanlarında uzman. Çeşitli sektör eğitimlerinde eğitmen olarak görev yapıyor.',
    published_at: '2026-05-02T10:30:00Z',
    reading_time_minutes: 7,
    tags: ['Tapu', 'Vergi', 'Hukuk', 'Alım-Satım'],
    featured: false,
  },
  {
    slug: 'kredi-cekerken-bilmen-gereken-7-sey',
    title: 'Konut Kredisi Çekerken Bilmen Gereken 7 Şey',
    category: 'Kredi',
    excerpt:
      'Faiz oranını gördükten sonra "imza ve yola" diyerek krediye atılmadan önce konuşulması gereken 7 maddeyi sıraladık. Hangi banka? Hangi vade? Erken ödeme cezası var mı?',
    content: `Konut kredisi, çoğu insanın hayatı boyunca aldığı en büyük finansal yüktür. 240 ay boyunca taksit ödemek demek, ufak bir faiz farkının bile toplamda yüzbinlerce lira anlamına gelmesi demektir. Bu yüzden krediye girmeden önce kontrol etmeniz gereken 7 madde var; ben de yıllardır bu listenin bir versiyonunu danışanlarıma okuyorum.

İlk madde: gösterilen faiz oranının "aylık nominal" mi yoksa "yıllık efektif" mi olduğunu mutlaka netleştirin. Çünkü %1,89 aylık ile %25,5 yıllık tamamen farklı şeyler değildir aslında, ama pazarlama broşürleri bu rakamlardan birini göstererek diğerini gizler. Toplam ödenecek tutarı isteyin; rakam orada saklanamaz.

## Vade ve Taksit Dengesi

İkinci madde, vadeyi taksite göre değil net maliyete göre seçmek. 120 ay yerine 240 ay seçtiğinizde aylık taksit düşer ama toplam ödenecek tutar neredeyse iki katına çıkar. Bütçeniz uzun vade gerektiriyorsa kabul edilebilir; ama rahat ödeyebileceğiniz bir taksit varsa kısa vade her zaman matematiksel olarak avantajlıdır.

Üçüncüsü, peşinat oranı. Türkiye'de bankalar genellikle ekspertiz değerinin %80'ine kadar kredi veriyor. %20 peşinat asgaridir; mümkünse %30-40 peşinat ile kredi tutarını düşürmek faiz yükünü ciddi azaltır. Peşinatın bir kısmını sigortaya yönlendiren paketlere dikkat edin.

## Gizli Maliyetler ve Erken Ödeme

Dördüncü madde: gizli kalem listesi. Dosya masrafı, ekspertiz ücreti, hayat sigortası ve DASK genelde "küçük" gözüksün diye ayrı ayrı sunulur ama toplamda kredi tutarının %2-3'üne kadar çıkar. Banka tarafından zorunlu sigortalar olabileceği gibi, opsiyonel olarak sunulan ürünleri de dikkatle değerlendirin.

> Bir bankanın faizi %0,2 düşük olsa da masrafı ve sigorta paketi yüksekse, toplam maliyet diğer bankadan pahalı çıkabilir. Karar verirken kâğıt üzerinde "toplam ödenecek tutar"a bakın.

Beşinci madde, erken ödeme cezası. 36 aydan kısa vadeli kredilerde bankalar erken ödemeyi cezalandırabilir; oran genellikle kalan anaparanın %1-2'sidir. Eğer geliriniz dalgalı veya prim ağırlıklıysa, erken ödeme avantajınız varken bu maddeyi sözleşmede mutlaka kontrol edin.

## Kredi Notu ve Stres Testi

Altıncısı, kredi notunuzu önceden öğrenin. Findeks puanınız 1.500'ün altındaysa kredi onayı bile alamayabilirsiniz; 1.700+ ise pazarlık gücünüz yüksek olur. Başvurudan en az 3 ay önce notu kontrol edin ve gerekirse mevcut kredi kartı borçlarını kapatarak puanı yükseltin.

Yedincisi de en sık atlanan madde: kendi stres testinizi yapın. Faiz değişken faizliyse 2-3 puan artış senaryosunda taksit ne olur? Eşinizden biri işten ayrılırsa taksit hâlâ ödenebilir mi? Eğer cevaplar "biraz zorlanırız" ise zaten sınırı aştınız demektir.

Sonuç olarak konut kredisi, evi bugün almak için kullanılan ama yıllar boyu ödenecek bir sözleşmedir. Faiz oranına aldanmadan toplam maliyeti, esneklik koşullarını ve kendi finansal dayanıklılığınızı birlikte değerlendirmek, ileride pişman olmamanın en kestirme yolu.`,
    author: 'Burak Demir',
    author_bio:
      'Eski banka kredi uzmanı, şimdilerde bağımsız finansal danışman. Konut kredisi, kobi kredisi ve emeklilik planlaması üzerine kitap yazarı.',
    published_at: '2026-04-15T08:00:00Z',
    reading_time_minutes: 8,
    tags: ['Kredi', 'Finans', 'Konut', 'Banka'],
    featured: true,
  },
  {
    slug: 'antalya-emlak-piyasasi-yabanci-yatirimci-etkisi',
    title: 'Antalya Emlak Piyasası: Yabancı Yatırımcı Etkisi',
    category: 'Şehir',
    excerpt:
      'Konyaaltı, Lara, Kemer ve Alanya bandında son 3 yılda fiyatları belirleyen ana faktör yabancı talep oldu. 2026 itibarıyla durum nereye gidiyor?',
    content: `Antalya, Türkiye'nin yabancı yatırımcı için en cazip kentlerinden biri. Almanya, Rusya, Ukrayna, İran ve son yıllarda Körfez ülkelerinden gelen alıcılar, kıyı bandındaki konut fiyatlarını yerel gelir seviyesinin çok üzerine taşıdı. 2026 itibarıyla bu trendin nereye gittiğini ve yerel yatırımcı için ne anlama geldiğini bu yazıda inceliyoruz.

İlk gözlem: Antalya artık tek bir piyasa değil, en az dört farklı piyasanın iç içe geçtiği bir bütün. Konyaaltı–Liman aksı yerli orta-üst gelir grubunun, Lara aksı yabancı yatırımcının, Kemer–Beldibi yazlık alıcısının, Alanya–Mahmutlar ise Rus ve İskandinav yerleşik yabancı toplumunun yoğunlaştığı bölgeler.

## Yabancı Talebin Gerçek Etkisi

Lara'da 2023-2025 yıllarında m² fiyatları %180 artarken, gelir endeksi yalnızca %90 oranında arttı. Bu fark açıkça bir döviz/yabancı talep priminin olduğunu gösteriyor. Aynı dönemde Konyaaltı'nda artış %120 seviyesinde kaldı; çünkü Konyaaltı hâlâ büyük ölçüde yerli alıcıyla çalışıyor.

Alanya'da Mahmutlar bölgesi neredeyse bir Rus mahallesine dönüştü. Rusça tabelalar, Rusça okulda eğitim veren özel kurumlar ve Rusça karaoke barlar var. Bu durum yerel kültür ile yatırım ekonomisi arasında bir gerilim yaratıyor; ancak emlak fiyatları açısından son derece istikrarlı bir talep tabanı yaratmış durumda.

> Bir bölgede yabancı talep yoğunsa fiyat istikrarı yüksek, ama hızlı çıkış zor olur. Çünkü alıcı havuzu yerelden değil, döviz cinsi karar veren bir kitleden oluşur.

## Vatandaşlık Programı ve Etkisi

400.000 dolar üzerinde gayrimenkul alımı karşılığı Türk vatandaşlığı verilen program, özellikle İran, Irak ve Mısır kaynaklı talebi son üç yılda ciddi şekilde etkiledi. Antalya'da bu program, "üst segment" piyasayı yapay biçimde yukarı çekti. Programın kriterlerinin sıkılaşmasıyla 2025 ortasından itibaren bu kanaldan gelen talep azaldı; fiyatlar bazı projelerde durağanlaştı.

## 2026 Beklentileri

Yerli yatırımcı için Antalya'da iki strateji öne çıkıyor:

- Kıyıya doğrudan yakın olmasa da sahile 5-10 dakika ulaşılabilir 2+1 daireler — bu segment hem turistik kira hem yerel kullanım için iki yönlü çalışıyor.
- Belek–Kadriye bandında golf turizmine yönelik orta-üst segment villalar; sezonluk kira getirisi yüksek.

Kaçınılması gereken nokta: yalnızca yabancı alıcıya yönelik tasarlanmış, yerli pazarda likiditesi olmayan ultra-lüks projeler. Eğer döviz kuru veya yabancı turist talebi sarsılırsa bu projelerde "alıcı" bulmak zorlaşır.

Sonuç olarak Antalya, yatırımcı için fırsatla risk arasında ince bir çizgide ilerliyor. Yabancı talep avantaj olduğu kadar, kaybedildiğinde piyasayı durdurabilen bir bağımlılık yaratıyor. Akıllı yatırımcı, yerli ve yabancı talebin kesiştiği bölgelere yöneliyor.`,
    author: 'Selin Kara',
    author_bio:
      'Antalya merkezli emlak yatırım danışmanı. 15 yıldır Akdeniz kıyısı emlak piyasasını yakından takip ediyor; özellikle yabancı yatırımcı ile çalışıyor.',
    published_at: '2026-04-08T11:00:00Z',
    reading_time_minutes: 7,
    tags: ['Antalya', 'Şehir', 'Yabancı Yatırımcı', 'Akdeniz'],
    featured: false,
  },
  {
    slug: 'kucuk-dairede-buyuk-his-ic-tasarim-prensipleri',
    title: 'Küçük Dairede Büyük His: 8 İç Tasarım Prensibi',
    category: 'İç Tasarım',
    excerpt:
      '60 m² bir 1+1 daire, doğru renk, ışık ve mobilya seçimleriyle 90 m² gibi yaşanır. Profesyonel iç mimarın deneyimden çıkardığı 8 pratik prensip.',
    content: `Şehir merkezinde küçük metrekarede yaşamak günümüzün gerçeği. Ancak küçük olmak sıkışık olmak demek değil; doğru tasarım kararlarıyla 60 m² bir daire, yaşam kalitesi açısından 90 m² gibi hissettirebilir. Bu yazıda 12 yıllık iç mimarlık pratiğimden damıttığım 8 prensibi paylaşıyorum.

İlk prensip: zemine, duvara ve tavana aynı renk paletini uygulamak. Renk geçişleri gözü "bölünmüş" mekânlara yöneltir; tek tonlu bir taban ise mekânı bütünleştirir. Açık bej, kırık beyaz veya soğuk olmayan açık gri zemin tonları küçük mekânları büyütür.

## Mobilya Seçiminde Yere Yakınlık

İkinci prensip mobilya yüksekliği. Tavana ne kadar uzaktaysa mobilyalar, mekân o kadar büyük hisseder. Düşük profilli kanepe (zemine 35-40 cm), alçak komodin ve yer yatağı tarzı çözümler tavanı görsel olarak yükseltir. Yüksek bir gardırop bir köşede dikey çizgi olarak kalmalı; yatay olarak yayılan mobilya küçük mekâna ağır gelir.

Üçüncü prensip ışıkla oynamak. Tek bir tavan armatürü asla yeterli değildir. En az 3 ışık katmanı kullanın: tavan (genel), masa lambası (görev) ve duvarda gizli LED veya zemin lambası (atmosfer). Üç katman ışık, mekânı çok boyutlu gösterir.

## Ayna ve Şeffaflık

Dördüncü prensip ayna. Ama "her duvara ayna" değil; tek bir büyük ve doğru konumlandırılmış ayna mekânı iki katına çıkarabilir. Pencerenin tam karşısına asılan bir ayna gün ışığını içeri yansıtır ve odayı genişletir.

Beşincisi, şeffaf veya yarı şeffaf elemanlar. Cam masa, pleksiglas sandalye veya beyaz tülle ayrılmış mekânlar görsel boşluk hissi yaratır. Ahşap ve metal elemanları ölçülü kullanmak, mekânı sıkıştırmaktan kaçınmanın temel yoludur.

> Küçük mekânın baş düşmanı dolu yüzeylerdir. Boşluk, küçük dairede en pahalı süs eşyasıdır; ona izin vermek lüks değil zorunluluktur.

## Çok İşlevli Mobilya ve Dikey Depolama

Altıncı prensip çok işlevli mobilya. Yatak altında çekmece, kanepe altında saklama bölümü, açılır masa, modüler raf sistemi — küçük dairede her mobilya en az iki iş yapmalı. Standart yatak yerine sandıklı yatak seçmek, ayrı bir komodin almaktan daha mantıklı.

Yedincisi dikey depolama. Tavanın 2 metre üstünü kullanmayan bir depolama planı eksiktir. Kitaplık tavana kadar yükselsin, gardırop tavana kadar uzasın; göz hizasında yatay rafların yerine dikey çizgiler kullanmak mekânı uzatır.

Sekizinci ve son prensip: az ama doğru aksesuar. Beş küçük süs yerine bir büyük heykel veya bir çift büyük tablo, küçük mekânda daha güçlü etki yapar. "Az ama etkili" mantığı sadece görsel değil, temizlik ve düzenleme açısından da hayatınızı kolaylaştırır.

Sonuç olarak küçük daire bir kısıtlama değil, tasarım disiplini gerektiren bir alan. Yukarıdaki 8 prensibi uyguladığınızda, 60 m²'lik mekânınız en az 80 m² gibi yaşamaya başlar. En önemlisi, hem cep dostu hem ferah bir ev sahibi olursunuz.`,
    author: 'Defne Yıldırım',
    author_bio:
      "İç mimar. Mimar Sinan Üniversitesi mezunu. 12 yıldır İstanbul ve İzmir'de küçük metrekareli konut projelerinde çalışıyor; sosyal medyada minimalizm üzerine içerik üretiyor.",
    published_at: '2026-03-25T14:00:00Z',
    reading_time_minutes: 6,
    tags: ['İç Tasarım', 'Küçük Daire', 'Minimalizm'],
    featured: false,
  },
  {
    slug: 'emlak-vergisi-2026-degisikler-ve-yenilikler',
    title: 'Emlak Vergisi 2026: Değişikler ve Yenilikler',
    category: 'Vergi',
    excerpt:
      '2026 emlak vergisi takvimi, oranlardaki değişiklikler, gecikme zammı ve elektronik beyanname üzerine kapsamlı bir özet.',
    content: `Emlak vergisi, taşınmaz sahibinin her yıl ödemekle yükümlü olduğu yerel vergidir. 2026 itibarıyla hem oranlar hem ödeme yöntemleri konusunda bazı değişiklikler yürürlüğe girdi. Bu yazıda yeni mevzuat çerçevesinde dikkat etmeniz gereken noktaları ele alıyoruz.

İlk değişiklik beyan değeri konusunda. 2026'da yeni rayiç bedelleri açıklandı ve İstanbul'un birçok ilçesinde rayiç değer %40 ile %120 arasında arttı. Bu artış doğrudan ödeyeceğiniz emlak vergisini etkiler; çünkü vergi rayiç bedeli üzerinden hesaplanır.

## Oran Tablosu

Emlak vergisi oranları taşınmazın türüne ve büyükşehir/diğer ayrımına göre değişir. 2026 itibarıyla geçerli olan oranlar:

- Büyükşehir belediyesi sınırları içinde mesken: binde 2.
- Büyükşehir dışında mesken: binde 1.
- Büyükşehir içinde işyeri: binde 4.
- Büyükşehir dışında işyeri: binde 2.
- Arsa (büyükşehir): binde 6, dışı binde 3.

Yani 4 milyon TL rayiç bedelli İstanbul'da bir mesken için yıllık emlak vergisi 8.000 TL olur. Bu rakam, taksit imkânıyla iki eşit taksitte (Mart ve Kasım sonu) ödenebilir.

## Çevre Temizlik Vergisi ve Ek Kalemler

Emlak vergisinin yanına bir de Çevre Temizlik Vergisi (ÇTV) eklenir. ÇTV, kullanım alanına ve binanın grubuna göre değişen sabit bir tutardır; mesken sahipleri kira veya kullanım dolayısıyla bu vergiyi de öderler. 2026 oranları da güncellendi; ortalama mesken için yıllık 380-560 TL bandında.

> Emlak vergisini ödememek ileride satışta veya tapu işleminde sorun çıkarır. Tapuda taşınmazın geçmiş yıllara ait vergi borcu olup olmadığı sorgulanır ve borç varsa işlem yapılmaz.

## Elektronik Ödeme ve Yenilikler

2026 itibarıyla "e-belediye" platformu üzerinden tüm büyükşehir belediyelerine emlak vergisi ödemesi tek noktadan yapılabiliyor. Daha önce her belediyenin kendi sistemi vardı; bu birleştirme özellikle birden fazla ilde taşınmazı olan mülk sahipleri için ciddi bir kolaylık.

Bir diğer yenilik: gecikme zammı oranı 2026 başından itibaren aylık %2,5'a yükseltildi. Yani 8.000 TL'lik vergi 6 ay geciktirilirse %15 zam ile 9.200 TL'ye çıkar. Geç ödeme ciddi bir maliyet kalemi haline geliyor.

## İstisna ve İndirimler

Bazı durumlarda emlak vergisi ödemekten muaf olabilirsiniz veya indirim alabilirsiniz:

- 65 yaş üzeri tek konutu olan emekliler.
- Engelli veya gazi statüsündeki tek mülkiyet sahipleri.
- Kamu kurumu konutları, belirli vakıf taşınmazları.

Bu indirimlerden yararlanmak için her yıl başvurunuzun belediyeye kayıtlı olması gerekir. Otomatik uygulanmaz; ihmal ederseniz fark size kalır.

Sonuç olarak 2026 emlak vergisi yılı, hem yüksek rayiç bedelleri hem ağırlaşan gecikme cezaları nedeniyle özellikle geç ödeme yapanlar için maliyetli olacak. Mart sonu ve Kasım sonu taksitlerini takvime işleyin; e-belediye üzerinden ödeyerek hem zaman hem işlem ücretinden kazanın.`,
    author: 'Y. Mali Müşavir Tolga Çelik',
    author_bio:
      'Yeminli mali müşavir. 20 yılı aşkın süredir gayrimenkul vergileri ve emlak hukuku üzerine danışmanlık yapıyor; YMM odası üyesi.',
    published_at: '2026-04-02T10:00:00Z',
    reading_time_minutes: 7,
    tags: ['Vergi', 'Emlak', 'Mevzuat', '2026'],
    featured: false,
  },
];

// ---------------------------------------------------------------------------
// Rehberler
// ---------------------------------------------------------------------------

export const MOCK_GUIDES: Guide[] = [
  {
    slug: 'konut-kredisi-alma-rehberi',
    title: 'Konut Kredisi Alma Rehberi: Adım Adım Süreç',
    description:
      'Bankaya gitmeden önceki hazırlıktan tapu devrine kadar konut kredisi sürecini 6 adımda anlatıyoruz. Belge listesi, hesap kalemleri ve dikkat edilecek tuzaklar dahil.',
    steps: [
      {
        title: 'Adım 1 — Bütçe ve Peşinat Planı',
        content: `Konut kredisine girmeden önce yapmanız gereken ilk şey, mevcut bütçenizi açıkça oturtmak. Mevcut net gelirinizin %30-35'inden fazlasını kredi taksitine ayırmanız uzun vadede sürdürülebilir değildir. Bankalar zaten bu eşiği aşmanıza izin vermez ama siz kendi sınırınızı 30%'da tutarsanız hayat kalitenizi korursunuz.

Peşinat oranı asgari %20 olmakla birlikte, mümkünse %30-40 hedefleyin. Peşinat ne kadar yüksekse hem aylık taksit, hem toplam faiz, hem de bankanın size sunacağı oran o kadar iyi olur. 5 milyon TL'lik bir konutta %20 peşinat (1 milyon) ile %35 peşinat (1,75 milyon) arasındaki fark, 240 ay vadede toplam yaklaşık 800.000-1.200.000 TL faiz farkına denk gelebilir.

Bütçeyi yaparken sadece taksit değil, yan kalemleri de ekleyin: tapu harcı, ekspertiz, sigortalar, ipotek tesisi, taşınma. Bu kalemler 5 milyon TL'lik bir konutta kolayca 250-300 bin TL'ye ulaşır.`,
      },
      {
        title: 'Adım 2 — Findeks Notunu Kontrol Et',
        content: `Findeks puanı, Türkiye'de bireysel kredi başvurularında belirleyici en önemli skor. 1.500'ün altındaysanız kredi onayı bile zor; 1.700+ ise pazarlık gücünüz artar; 1.900+ tüm bankalardan en iyi koşulları alabilirsiniz.

Findeks puanınızı findeks.com üzerinden veya bankacılık uygulamanızdan kontrol edebilirsiniz. Düşükse onarmak için en az 3 ay süre tanıyın. Mevcut kredi kartı borçlarınızı kapatın, taksitlendirilmiş ödemeleri tek seferde bitirin, gecikmiş hiçbir kalemin kalmadığından emin olun.

Tek bir banka ile değil, en az 3-4 banka ile başvuru yapın; bankalar kendi içinde de farklı puanlama kullanır. Aynı puanla bir bankada %2,1 alırken diğerinde %1,89 alabilirsiniz.`,
      },
      {
        title: 'Adım 3 — Konut Seçimi ve Ekspertiz',
        content: `Krediye uygun konut seçimi düşündüğünüzden daha kritik. Banka her konuta kredi vermez; özellikle hisseli tapulu, kat irtifakı tamamlanmamış, riskli alandaki binalar için kredi reddedilebilir.

Ekspertiz raporu konutun gerçek değerini banka adına belirleyen bağımsız değerleme şirketinin yaptığı incelemedir. Ekspertiz değeri satış fiyatından düşükse banka size satış fiyatının değil ekspertizin %80'ine kadar kredi verir. Yani 5 milyon TL'lik konutta ekspertiz 4,5 milyon çıkarsa kredi tavanınız 3,6 milyon olur, peşinat olarak 1,4 milyon ödemeniz gerekir.

Bu yüzden konut tercihinizi netleştirdikten sonra, satıcıdan ekspertiz değerini önceden öğrenmek veya en azından son 6 ayda yapılan benzer ekspertiz değerlerini araştırmak önemlidir.`,
      },
      {
        title: 'Adım 4 — Belge Hazırlığı',
        content: `Bankaya başvurmadan önce hazırlamanız gereken belge seti şudur:

- Kimlik fotokopisi (TC kimlik kartı veya ehliyet).
- Son 3 aylık maaş bordrosu (bordrolu çalışıyorsanız).
- Vergi levhası ve son yıl gelir vergisi beyannamesi (serbest meslek/şirket sahibi ise).
- Son 6 aylık banka hesap dökümleri.
- İmzalı satış vaadi sözleşmesi (satıcıyla anlaştıysanız).
- Tapu fotokopisi.
- DASK poliçesi (zorunlu).

Eksik belgeyle giderseniz onay süreci uzar ve tapu işleminiz için verilmiş 30-60 günlük süre dolabilir.`,
      },
      {
        title: 'Adım 5 — Banka Karşılaştırma ve Sözleşme',
        content: `Her bankadan teklif aldıktan sonra karşılaştırmayı sadece "aylık taksit" üzerinden yapmayın. Mutlaka istemeniz gereken kalemler:

- Aylık taksit tutarı.
- Toplam ödenecek tutar (240 ay sonu çıkacak).
- Yıllık efektif faiz.
- Dosya masrafı.
- Hayat sigortası ve DASK ücretleri.
- Erken ödeme cezası şartları.
- Faiz türü (sabit / değişken).

Bu kalemler bir tabloya yan yana koyun. En düşük aylık taksit, en düşük toplam maliyet anlamına gelmez. Sözleşmeyi imzalamadan önce mutlaka 24 saat süre alın ve okuyun; standart bir sözleşme bile 20-30 sayfalıktır ve içinde "size ait olmaması gereken" maddeler bulunabilir.`,
      },
      {
        title: 'Adım 6 — Tapu Devri ve Sonrası',
        content: `Banka kredisini onayladıktan sonra tapu devri için randevu alınır. Tapu müdürlüğüne giderken yanınızda olması gerekenler: kimlik, ekspertiz raporu, banka onay yazısı, satıcı ile satıcının kimliği, konutun DASK poliçesi.

İşlem sırasında alıcı ve satıcı tapu harcını ayrı ayrı öder; ipotek tesisi banka adına yapılır. Tapu devri sonrası kredi tutarı banka tarafından satıcının hesabına aktarılır; bu işlem genellikle aynı gün veya en geç ertesi iş günü tamamlanır.

Tapu devri sonrası unutulmaması gerekenler: belediyeye emlak vergisi sicil kaydı, abonelikler (su, elektrik, doğalgaz) için isim değişikliği, DASK ve konut sigortasının güncellenmesi. İlk taksit ödeme tarihinizi takvime işleyin; otomatik ödeme talimatı vererek gecikme riskini ortadan kaldırın.`,
      },
    ],
    author: 'Burak Demir',
    published_at: '2026-04-20T09:00:00Z',
    reading_time_minutes: 14,
  },
  {
    slug: 'tapu-islemleri-ve-harc-rehberi',
    title: 'Tapu İşlemleri ve Harç Rehberi: A\'dan Z\'ye',
    description:
      'Tapu randevusundan devir gününe kadar yapılması gerekenler, hesaplanması gereken vergi-harçlar ve sık yapılan hatalar.',
    steps: [
      {
        title: 'Adım 1 — Randevu ve Belge Hazırlığı',
        content: `Tapu işlemi için "Randevu Sistemi" üzerinden online randevu almak şart. Türkiye genelinde randevusuz tapu işlemi yapılmıyor. randevu.tkgm.gov.tr üzerinden alıcı ve satıcı için ayrı ayrı kullanıcı oluşturmanız gerekiyor.

Randevu için en az 3-5 iş günü önceden başvuru yapın. Bazı yoğun ilçelerde (İstanbul Kadıköy, Beşiktaş gibi) randevular 2-3 hafta sonrasına düşebiliyor.

Belgeler: TC kimlik kartı (alıcı ve satıcı), tapu senedi fotokopisi, DASK poliçesi (zorunlu), ekspertiz raporu (kredili ise), banka kredi onay yazısı (kredili ise).`,
      },
      {
        title: 'Adım 2 — Beyan Değeri ve Rayiç Bedel Kontrolü',
        content: `Tapu işleminde harç hesaplaması beyan edilen değer veya belediye rayicinden hangisi yüksekse onun üzerinden yapılır. Beyan değerini düşük göstermek yasaktır ve geriye dönük inceleme açıldığında ciddi cezalara yol açar.

Belediyeye giderek konutun rayiç bedelini önceden öğrenin; e-Devlet'ten "Emlak Beyanı" sorgulaması da yapabilirsiniz. Eğer satış değeriniz rayiç bedelin altındaysa harç rayiç üzerinden hesaplanır; satış değeriniz üstündeyse satış üzerinden alınır.`,
      },
      {
        title: 'Adım 3 — Harç ve Yan Masrafların Ödenmesi',
        content: `Tapu harcı toplam %4 (alıcı %2, satıcı %2). Harç ödemesi tapu randevusundan önce e-Devlet veya banka şubesi üzerinden yapılır; ödeme makbuzu randevu günü tapu müdürlüğüne sunulur.

Diğer kalemler:

- Döner sermaye ücreti (sabit, ~1.800 TL).
- İpotek tesis harcı (kredili ise, kredi tutarının binde 4,55'i).
- DASK poliçesi (yıllık, konut büyüklüğüne göre).
- Vekaletname noter ücreti (alıcı/satıcı kendisi gelmiyorsa).

Tüm harç ve ödemeleri önceden tamamlamadan tapu müdürlüğü işlem yapmaz; randevuya gelmeden mutlaka kontrol edin.`,
      },
      {
        title: 'Adım 4 — Tapu Devri Günü',
        content: `Tapu devir günü taraflar (veya vekilleri) tapu müdürlüğünde hazır bulunmalıdır. İşlem süresi randevu sonrası 30-90 dakika arasında değişir.

İşlem sırasında müdür alıcı ve satıcıdan ayrı ayrı beyan alır; "Bu taşınmazı X TL'ye satıyorum/satın alıyorum, hür irademle" şeklindeki ifadeyi imza altına almanız gerekir. Bu beyan tamamlandıktan sonra yeni tapu senedi hazırlanır ve alıcıya teslim edilir.

Eğer kredili alımdaysanız, banka temsilcisi de işleme katılabilir veya banka onay belgesi tapu müdürlüğüne önceden iletilir. İpotek tesis işlemi tapu kaydına aynı gün işlenir.`,
      },
      {
        title: 'Adım 5 — Devir Sonrası Yapılması Gerekenler',
        content: `Tapu devri tamamlandığında aşağıdaki adımları en geç 30 gün içinde gerçekleştirin:

- Belediyeye giderek emlak vergisi beyanı yapın (yeni mülkiyet kaydı).
- Su, elektrik, doğalgaz aboneliklerini kendi adınıza geçirin.
- DASK ve konut sigortasını güncelleyin.
- Yönetim planına ek olarak aidat hesabını site/apartman yönetimine bildirin.
- Eğer kiraya verecekseniz vergi dairesi mükellefiyetinizi açtırın.

Tüm bu adımları atlamak ileride hukuki ve vergisel sorunlara yol açar; özellikle emlak vergisi beyanı yapılmazsa geriye dönük cezalı tahakkuk çıkar.`,
      },
    ],
    author: 'Av. Sinem Korkmaz',
    published_at: '2026-04-12T11:00:00Z',
    reading_time_minutes: 12,
  },
  {
    slug: 'ilk-ev-alicisi-icin-10-ipucu',
    title: 'İlk Ev Alıcısı İçin 10 Pratik İpucu',
    description:
      'Hayatınızın ilk evini alırken kafanızda netleşmesi gereken 10 madde. Bütçeden bölge seçimine, sözleşmeden taşınma planına kadar.',
    steps: [
      {
        title: 'Adım 1 — Gerçekçi Bütçe Yapın',
        content: `İlk ev alıcılarının en sık yaptığı hata "olabildiğince büyük ev" mantığıyla bütçeyi sonuna kadar zorlamak. Ancak konut bütçesi sadece fiyat değildir; tapu masrafı, taşınma, mobilya, sigorta ve ilk yıl onarım kalemleri toplamda fiyatın %15-20'sine ulaşır.

Toplam bütçenizin %15'ini bu kalemlere ayırın; kalan %85 ile konut fiyatınızı belirleyin. Eğer kredi kullanacaksanız aylık taksitin gelirinizin %30'unu aşmamasına dikkat edin; %35 üst sınırdır ama uzun vadede yorucudur.`,
      },
      {
        title: 'Adım 2 — İhtiyaç ve İstek Listesini Ayırın',
        content: `Ev seçerken iki ayrı liste yapın: "olmazsa olmaz" ve "iyi olur". Olmazsa olmazlar genellikle 5-7 madde olmalı: oda sayısı, yaklaşık metrekare, bölge sınırı, asansör (üst kat alacaksanız), otopark gibi.

İyi olur listesinde havuz, manzara, lüks zemin döşemesi gibi kalemler yer alır. Bu liste size tabloyu netleştirir; emlakçıya gösterdiğinizde size uygun olmayan ilanlardan kurtarır.`,
      },
      {
        title: 'Adım 3 — Bölge Araştırmasını Atlamayın',
        content: `Konutun kendisi kadar bölge önemlidir. Bölge araştırması yaparken sadece "iş yerime yakın mı" sormak yetmez. Şu maddeleri kontrol edin:

- Toplu taşıma erişimi (metro, otobüs, minibüs).
- Eğitim kurumları (anaokulu, ilkokul, ortaokul, lise).
- Sağlık kurumları (hastane, sağlık ocağı, eczane).
- Pazar, market, AVM gibi günlük ihtiyaçlar.
- Yeşil alan, park, spor sahası.
- Trafik yoğunluğu (sabah-akşam saatlerinde geziniz).
- Kentsel dönüşüm planları (binanız risksiz olsa bile çevre değişebilir).

Aynı bölgede gece ve gündüz ayrı ayrı dolaşın; bazı mahalleler gündüz farklı, gece farklı bir yüze sahip oluyor.`,
      },
      {
        title: 'Adım 4 — Bina ve Daire İncelemesi',
        content: `Daireyi gezerken şu detayları kontrol edin: nem ve küf izleri (özellikle banyo, balkon altları), pencere doğramalarının durumu, elektrik tesisatının yaşı, su tesisatından ses gelip gelmediği, kapı ve pencerelerin yalıtımı.

Binanın deprem yönetmeliğine uygun olup olmadığını sorun. 2000 öncesi binalarda yapı denetimi yoktu; bu binalar mutlaka takviye edilmiş veya raporlu olmalı. Yönetim planı, aidat tutarı, ortak masraflar ve son 2 yıldaki büyük tamiratları yönetimden öğrenin.`,
      },
      {
        title: 'Adım 5 — Tapuyu ve Krediye Uygunluğu Doğrulayın',
        content: `Konutu beğendiniz, fiyatta anlaştınız. Sözleşme imzalamadan önce mutlaka tapu kaydını e-Devlet üzerinden sorgulayın. Şu noktalara bakın:

- Tapu sahibi gerçekten satıcı mı?
- İpotek var mı? Varsa ne tutarda ve hangi banka adına?
- Şerh, haciz veya tedbir kaydı var mı?
- Cins (mesken / işyeri / arsa) sizin almak istediğinizle uyumlu mu?
- Kat irtifakı mı, kat mülkiyeti mi?

Kredili alımdaysanız bankanın bu daireye kredi vereceğini önceden teyit ettirin; bazı eski binalara kredi çıkmaz ve son anda büyük sorun yaratır.`,
      },
      {
        title: 'Adım 6 — Sözleşme ve Kaparo',
        content: `Konuta kaparo verirken mutlaka yazılı bir satış vaadi sözleşmesi imzalayın. Sözleşmede şu maddeler bulunmalı:

- Tarafların kimlik bilgileri.
- Konutun tam adresi ve tapu bilgileri.
- Toplam satış bedeli.
- Kaparo tutarı ve alındığına dair imzalı belge.
- Tapu devir tarihi (kesin tarih).
- Cayma halinde sorumluluk: alıcı caydı ise kaparoyu kaybeder, satıcı caydı ise iki katını öder (klasik kural).
- Daire teslimi ve içindeki demirbaşların listesi.

Bu sözleşme noter tasdikli olmasa da hukuki bağlayıcılığı vardır. Önemli alımlarda noter tasdikli düzenlemek tavsiye edilir.`,
      },
      {
        title: 'Adım 7 — Ekspertiz ve Banka Onayı',
        content: `Kredili alıyorsanız banka ekspertizine hazırlık yapın. Ekspertiz değeri satış değerinden düşükse kredi tavanınız düşer; bu durumda satıcıdan fiyat indirimi isteyebilir veya ek peşinat hazırlayabilirsiniz.

Banka kredi onayı süreci 5-10 iş günü sürer. Bu süreçte tapu randevusunu da paralelde alın; onay gelir gelmez işlem başlasın.`,
      },
      {
        title: 'Adım 8 — Tapu Günü ve Devir',
        content: `Tapu günü randevu saatinden 30 dakika önce gidin. Yanınızda kimlik, banka onay yazısı, ekspertiz raporu, DASK poliçesi ve harç ödeme makbuzları olsun. Satıcıyla birlikte alıcıya geçişi tamamlayın.

Daireyi devir alırken evi son bir kez gezip teslim aldığınız hâliyle uyumlu olduğunu kontrol edin. Eğer satıcı eşyalarını boşaltmadıysa ve sözleşmede tapu günü teslim varsa anahtarı almayın; gecikme cezası işlemeye başlasın.`,
      },
      {
        title: 'Adım 9 — Taşınma ve Yerleşme',
        content: `Taşınma sürecini en az 3 hafta önceden planlayın. Taşımacı seçerken sigorta dahil mi sorun; eşya hasarı durumunda kim sorumlu net olsun. Pahalı veya kırılgan eşyaları kendiniz taşıyın.

Taşındıktan sonra ilk hafta içinde:

- Su, elektrik, doğalgaz aboneliklerinizi kendi adınıza yazdırın.
- İnternet ve TV aboneliği için altyapı kontrolünü yaptırın.
- Adres değişikliğinizi e-Devlet üzerinden bildirin.
- Banka, sigorta ve okul gibi kurumlara yeni adresinizi iletin.`,
      },
      {
        title: 'Adım 10 — İlk Yıl Boyunca Düzenli Kontrol',
        content: `İlk yıl ev sahibi olarak deneyim biriktirme yılınız. Çatı, su tesisatı, doğalgaz ve elektrik gibi sistemleri sezon başlarında kontrol edin. Kış öncesi kombi bakımını yaptırın, yaz öncesi klima bakımını.

Aidat ve emlak vergisi ödemelerinizi takvimleyin; otomatik ödeme talimatı verin. Eğer evde tadilat yapacaksanız ilk yıl yapmayın; en az bir mevsim yaşayın ve gerçek ihtiyaçlarınızı görün, sonra kararlarınızı verin.`,
      },
    ],
    author: 'Mehmet Aydın',
    published_at: '2026-03-30T08:00:00Z',
    reading_time_minutes: 18,
  },
  {
    slug: 'yatirim-amacli-emlak-secerken-nelere-dikkat',
    title: 'Yatırım Amaçlı Emlak Seçerken Nelere Dikkat Etmeli?',
    description:
      'Yatırım için emlak seçimi, oturmak için ev seçiminden bambaşka bir disiplindir. Kira getirisi, sermaye değer artışı ve likidite arasında doğru dengeyi nasıl kurarsınız?',
    steps: [
      {
        title: 'Adım 1 — Yatırım Hedefini Netleştir',
        content: `Yatırım amaçlı emlak alımına başlamadan önce kendinize sormanız gereken ilk soru: "Bu yatırımdan beklediğim ne?" Üç ana hedef var: kira getirisi, sermaye değer artışı, vergi avantajı (yurtdışı vatandaşlık programları için).

Kira getirisi öncelikse yıllık brüt %5-7 hedefleyin. Sermaye değer artışı öncelikse 5-10 yıllık trendi pozitif olan bölgeleri seçin. Eğer ikisini de istiyorsanız, dengeli orta-segment 2+1 daireler tipik olarak ideal seçenek olur.

Hedefiniz net değilse her satıcı her ilanı size yatırımlık olarak sunar; oysa yatırımlık derken bahsettiği belki kira getirisi, belki ileride satılabilirlik. Bu fark size milyonlarca lira maliyet yükleyebilir.`,
      },
      {
        title: 'Adım 2 — Bölge Trendi ve Dönüşüm Planları',
        content: `Yatırımlık emlak seçiminde bölge belki konuttan daha önemli. Aynı bina içinde bile, doğru kata, doğru cepheli bir daire yatırımlık olur; aynı binadaki yanlış cephe bir daire ise yatırımlık değildir.

Bölge analizi yaparken şu kalemleri kontrol edin:

- Son 3-5 yıllık fiyat trendi (büyüme oranı enflasyona kıyasla nerede?).
- Mevcut altyapı yatırımları (metro, hastane, üniversite).
- Kentsel dönüşüm planları (5-10 yıllık projelendirilmiş).
- Çevredeki nüfus profili ve değişim hızı.
- Kira talebinin güçlü veya zayıf olduğu sezonlar.

Belediye web sitesinden imar planlarını ve dönüşüm haritalarını edinin. Bu bilgi ücretsiz; ama çoğu yatırımcı bakmaz.`,
      },
      {
        title: 'Adım 3 — Likidite Faktörü',
        content: `Likidite, "yatırımı satmak istediğinizde ne kadar hızlı satılır?" sorusunun cevabı. Bir ev ne kadar değerlenirse değersin, eğer çıkış zamanı geldiğinde alıcı bulamıyorsanız o değer kâğıt üstünde kalır.

Yüksek likidite işaretleri:

- Standart 2+1 veya 3+1 plan (egzotik plan değil).
- Asansörlü, otoparklı bina.
- Merkezi konum (ana cadde, metro/otobüs hattına yakın).
- Geniş alıcı kitlesi (sadece zenginlere değil orta sınıfa da hitap).

Düşük likidite işaretleri: 200 m² üzeri ultra-lüks, kıyıdan uzak yazlık, sadece yabancı alıcıya yönelik nişe yönelik konut, tek bir profilin (örn. üniversite öğrencisi) talebine bağımlı bölge.`,
      },
      {
        title: 'Adım 4 — Kira Getirisi Hesaplama',
        content: `Yıllık brüt kira getirisi = (yıllık toplam kira / konut alış fiyatı) × 100. Türkiye'de 2026 itibarıyla bu oran %4 ile %8 arasında değişiyor; %5-6 ortalama bir performans.

Net getiri için brüt değerden şu kalemleri düşün: aidat (kiracı öderse düşmez), emlak vergisi, sigorta, gelir vergisi (kira gelirinizden), boş kalma payı (yıllık 1 ay genelde gerçekçi), tamir-tadilat fonu (yıllık brütün %10'u önerilir).

Net getiri çıktığında %3 altıysa yatırımı yeniden düşünün; o paranın daha pasif kanalları (mevduat, devlet tahvili) genelde daha yüksek getiri sağlar. Emlağı seçmenin değer kazanmayı sağlama vaadini de hesaba katın ama yalnızca buna yaslanmayın.`,
      },
      {
        title: 'Adım 5 — Vergi ve Mevzuat Hesabı',
        content: `Kira gelirleri vergiye tabidir. 2026 yılı kira geliri vergi istisnası 33.000 TL'ye yükseltildi; bunun üstündeki tutar yıllık beyan gerektirir. Eğer beyanname vermiyorsanız ileride ciddi cezalarla karşılaşabilirsiniz.

Stopaj kuralı: kiracı gerçek kişi ise kendi gelir vergisi içinde kira gelirini beyan edersiniz. Eğer kiracı tüzel kişi (şirket) ise %20 stopaj kesinti ile size öder; siz ayrıca beyan etmezsiniz.

Mülkiyet süresi 5 yılı geçtikten sonra elden çıkarmada değer artış kazancı vergisinden muafsınız (bireysel için). Bu yüzden yatırımcı çoğu zaman 5 yıl alt sınır olarak hareket eder; daha kısa süreli al-sat planlıyorsanız vergi yükünü hesaba katın.`,
      },
      {
        title: 'Adım 6 — Çıkış Stratejisi',
        content: `Profesyonel yatırımcı satın alırken zaten çıkış stratejisini düşünür. Dört temel çıkış yolu vardır: bireye satış, kuruma satış, kiraya verme + uzun vadeli tutma, miras planlaması.

Çıkış stratejinizin gerektirdiği konut tipi farklıdır:

- Bireye satış: orta segment, geniş alıcı havuzu.
- Kuruma satış (banka, fon): büyük metrekare, ofise dönüştürülebilir.
- Uzun vadeli kiralık: bakım maliyeti düşük, doluluk garantisi yüksek bölge.
- Miras planlaması: sermaye koruma odaklı, lüks segmentte istikrarlı bölge.

Her stratejiye uygun konut farklıdır. Hangi stratejiye girdiğinizi bilmiyorsanız konut alımınız spekülatif sayılır; profesyonel yatırım değil.

Sonuç olarak yatırım amaçlı emlak alımında "kalbim çekti" cümlesi geçerli değildir; her sayı, her gerekçe ve her senaryo kâğıda dökülmelidir.`,
      },
    ],
    author: 'Selin Kara',
    published_at: '2026-04-05T13:00:00Z',
    reading_time_minutes: 16,
  },
];

// ---------------------------------------------------------------------------
// Yardımcı fonksiyonlar
// ---------------------------------------------------------------------------

/** Slug ile blog yazısı bulur. */
export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return MOCK_BLOG_POSTS.find((p) => p.slug === slug);
}

/** Slug ile rehber bulur. */
export function getGuideBySlug(slug: string): Guide | undefined {
  return MOCK_GUIDES.find((g) => g.slug === slug);
}

/** İlgili yazılar: aynı kategoriden, kendisi hariç, en yeni. */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const source = getBlogPostBySlug(slug);
  if (!source) return [];
  return MOCK_BLOG_POSTS.filter(
    (p) => p.slug !== slug && p.category === source.category,
  )
    .slice(0, limit)
    .concat(
      MOCK_BLOG_POSTS.filter(
        (p) => p.slug !== slug && p.category !== source.category,
      ),
    )
    .slice(0, limit);
}

/** Kategoriye göre yazıları filtreler. */
export function getPostsByCategory(category: BlogCategory | 'Tümü'): BlogPost[] {
  if (category === 'Tümü') return MOCK_BLOG_POSTS;
  return MOCK_BLOG_POSTS.filter((p) => p.category === category);
}

/** Featured (öne çıkan) ilk yazıyı döner. */
export function getFeaturedPost(): BlogPost {
  return MOCK_BLOG_POSTS.find((p) => p.featured) ?? MOCK_BLOG_POSTS[0];
}

/** Popüler yazıları döner (mock — okuma süresine göre). */
export function getPopularPosts(limit = 4): BlogPost[] {
  return [...MOCK_BLOG_POSTS]
    .sort((a, b) => b.reading_time_minutes - a.reading_time_minutes)
    .slice(0, limit);
}

/** En yeni rehberler. */
export function getLatestGuides(limit = 3): Guide[] {
  return [...MOCK_GUIDES]
    .sort(
      (a, b) =>
        new Date(b.published_at).getTime() - new Date(a.published_at).getTime(),
    )
    .slice(0, limit);
}

// ---------------------------------------------------------------------------
// Kategori SEO slug parse
// ---------------------------------------------------------------------------

const SLUG_TO_TR: Record<string, string> = {
  istanbul: 'İstanbul',
  ankara: 'Ankara',
  izmir: 'İzmir',
  bursa: 'Bursa',
  antalya: 'Antalya',
};

const ALT_KAT_NORMALIZE: Record<string, string> = {
  daire: 'Daire',
  villa: 'Villa',
  mustakil: 'Müstakil',
  yazlik: 'Yazlık',
  residence: 'Residence',
  dukkan: 'Dükkan',
  ofis: 'Ofis',
  arsa: 'Arsa',
};

const TX_NORMALIZE: Record<string, 'Satılık' | 'Kiralık' | undefined> = {
  satilik: 'Satılık',
  kiralik: 'Kiralık',
};

/**
 * `/kategori/:slug` slug parser.
 * Format: `<transaction>-<altKategori>-<il>` örn. `satilik-daire-istanbul`.
 */
export function parseCategorySlug(slug: string): CategorySlugParsed {
  const parts = slug.toLowerCase().split('-');
  if (parts.length < 3) {
    return {
      transactionType: 'Satılık',
      altKategori: 'Daire',
      il: 'İstanbul',
      title: 'Emlak İlanları',
      invalid: true,
    };
  }
  const tx = TX_NORMALIZE[parts[0]];
  const altKategori = ALT_KAT_NORMALIZE[parts[1]];
  const il = SLUG_TO_TR[parts.slice(2).join('-')];

  if (!tx || !altKategori || !il) {
    return {
      transactionType: 'Satılık',
      altKategori: 'Daire',
      il: 'İstanbul',
      title: 'Emlak İlanları',
      invalid: true,
    };
  }

  return {
    transactionType: tx,
    altKategori,
    il,
    title: `${il}'da ${tx} ${altKategori}`,
    invalid: false,
  };
}
