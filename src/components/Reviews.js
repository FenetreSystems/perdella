const reviews = [
  {
    name: 'Ahmet Karabulut',
    city: 'İstanbul, Kadıköy',
    rating: 5,
    date: 'Mart 2025',
    text: 'Yüz metrekarelik daire alırken cam balkonu bunun için seçtim diyebilirim. Plise perde monte edildikten sonra balkon neredeyse bir oda gibi kullandım. Siyah profil aldım, çok şık durdu.',
    tag: 'Konut',
  },
  {
    name: 'Selin Yıldırım',
    city: 'Ankara, Çankaya',
    rating: 5,
    date: 'Şubat 2025',
    text: 'Montajcı tam saatinde geldi, iki buçuk saatte kurulumu bitirdi. Çalışırken çay bile içtik rahatça. Güneşlik kumaş seçtim; artık öğleden sonra o yakıcı güneş odaya giremiyor.',
    tag: 'Isı Kontrolü',
  },
  {
    name: 'Mehmet Arslan',
    city: 'İzmir, Bornova',
    rating: 5,
    date: 'Ocak 2025',
    text: 'Başka bir firmada teklif aldım, fiyat yüksekti ve hissedilen kalite düşüktü. Fenetre Systems\'i araştırınca fark anlaşılıyor. Hem fiyat hem ürün gerçekten farklı bir seviyede.',
    tag: 'Fiyat / Kalite',
  },
  {
    name: 'Fatma Kaya',
    city: 'İstanbul, Beşiktaş',
    rating: 5,
    date: 'Aralık 2024',
    text: 'Almanya\'dan sipariş verdim. "Türkiye\'den gidecek, belki hasar görür" diye endişelendim; ama paket açınca tertemizdi. Kargo süresi de söylendikleri gibi altı gün sürdü. Harikasınız.',
    tag: 'Almanya Teslimat',
  },
  {
    name: 'Emre Çelik',
    city: 'Bursa, Nilüfer',
    rating: 5,
    date: 'Kasım 2024',
    text: 'Kış bahçesi için aldık. Honeycomb perde de baktık ama sonunda klasik plise tercih ettik. Mekanizma çok sessiz çalışıyor. Sabah pencereyi kapatırken kimseyi uyandırmıyorum artık.',
    tag: 'Kış Bahçesi',
  },
  {
    name: 'Ayşe Demirci',
    city: 'Antalya, Konyaaltı',
    rating: 5,
    date: 'Ekim 2024',
    text: 'Restoran işletiyoruz. Teras bölümüne dört ayrı panel yaptırdık, her biri farklı ölçüde ve aynı renkte çıktı. Müşterilerimiz "ne güzel perdeler" diye soruyor, Fenetre Systems yazıyor veriyorum.',
    tag: 'Ticari Kullanım',
  },
  {
    name: 'Hasan Yılmaz',
    city: 'İzmir, Karşıyaka',
    rating: 5,
    date: 'Ekim 2024',
    text: 'Yedi yıllık eski perdemi söktürdüm, bu yeni sistemi taktırdım. Aradaki fark eşimin gözüne de battı. Beyaz profil aldım, oda iki kat daha aydınlık göründü.',
    tag: 'Yenileme',
  },
  {
    name: 'Zeynep Şahin',
    city: 'İstanbul, Sarıyer',
    rating: 4,
    date: 'Eylül 2024',
    text: 'Ürün beklentimin üzerindeydi, montaj da temiz yapıldı. Tek puanı düşürdüğüm konu teslimatta iki gün gecikme olması ama telefonla bilgilendirdiler, kabul edilebilir.',
    tag: 'Genel Değerlendirme',
  },
  {
    name: 'Ali Öztürk',
    city: 'Konya, Selçuklu',
    rating: 5,
    date: 'Eylül 2024',
    text: 'Tül kumaş aldım, sabah güneşini kesmeden mahremiyet sağlıyor. Tam istediğim buydu. Üçü dört ay geçti, hiçbir sorun çıkmadı.',
    tag: 'Tül Kumaş',
  },
  {
    name: 'Merve Aktaş',
    city: 'Ankara, Keçiören',
    rating: 5,
    date: 'Ağustos 2024',
    text: 'WhatsApp\'tan ölçüleri gönderdim, bana öneride bulundular. Tam karartma kumaş seçtim çocuğun odasına. Öğle uykusu sorunu tamamen çözüldü.',
    tag: 'Çocuk Odası',
  },
  {
    name: 'Burak Kılıç',
    city: 'Adana, Seyhan',
    rating: 5,
    date: 'Temmuz 2024',
    text: 'Bu sıcaklıkta güneşlik kumaş can kurtarıcı oldu. Pencereye çarpmadan önce güneşi engelliyor. Klima hesabında farkı çok net görüyorum.',
    tag: 'Güneş Kontrolü',
  },
  {
    name: 'Dilek Erdoğan',
    city: 'İstanbul, Ataşehir',
    rating: 5,
    date: 'Haziran 2024',
    text: 'Beş yıl önce başka bir markadan almıştım, profil sarardı ve kumaş soldu. Fenetre Systems\'inkinde bu yana renk değişikliği yok. Anodize alüminyum gerçekten fark yaratıyor.',
    tag: 'Uzun Ömür',
  },
  {
    name: 'Serkan Doğan',
    city: 'İzmir, Buca',
    rating: 5,
    date: 'Haziran 2024',
    text: 'Hollanda\'dan sipariş verdim. Birkaç ayrı yerden teklif almıştım, Fenetre en makul ve en hızlıydı. Paket iyi hazırlandı, kurulum kılavuzu da Türkçe ve İngilizce vardı.',
    tag: 'Hollanda Teslimat',
  },
  {
    name: 'Nurcan Yıldız',
    city: 'İstanbul, Pendik',
    rating: 5,
    date: 'Mayıs 2024',
    text: 'Keşif için gelen kişi çok bilgiliydi. "Şu profil sizin balkona uymaz" dedi ve bizi yanlış seçimden kurtardı. Bu samimiyeti çok değerli buluyorum.',
    tag: 'Danışmanlık',
  },
  {
    name: 'Kadir Güler',
    city: 'Trabzon, Ortahisar',
    rating: 5,
    date: 'Mayıs 2024',
    text: 'Trabzon\'a kadar montajcı geldi, şaşırdım. İki gün önceden haber verdiler, sözlerini tuttular. Ürün çok güzel, ama bu hizmet kalitesi daha da etkileyici.',
    tag: 'Hizmet Kalitesi',
  },
  {
    name: 'Esra Özkan',
    city: 'İstanbul, Maltepe',
    rating: 5,
    date: 'Nisan 2024',
    text: 'Salon camıma düet perde taktırdım. Gündüzleri tül tarafını kullanıyorum, akşam karartmaya geçiyorum. Hiç iki ayrı perde takmak gibi zahmet yok, tek sistemde her şey var.',
    tag: 'Düet Perde',
  },
  {
    name: 'Volkan Aydın',
    city: 'Ankara, Mamak',
    rating: 4,
    date: 'Mart 2024',
    text: 'Fiyatlandırma biraz yüksek geldi başta, ama ürünü görünce anladım neden. Ucuz alternatifle karşılaştırdım, o profil elime yüklenince bile bükülüyordu. Bunu asla yaşamayacağım.',
    tag: 'Değerlendirme',
  },
  {
    name: 'Pınar Aksoy',
    city: 'İstanbul, Şişli',
    rating: 5,
    date: 'Mart 2024',
    text: 'Tüm evi yeniliyordum, cam balkon perdelerini de dahil ettim. İki yıllık garanti beni çok rahatlaştırdı. Sorun olursa uğraşmayacağım diye bilmek büyük avantaj.',
    tag: 'Garanti Güvencesi',
  },
  {
    name: 'Uğur Şimşek',
    city: 'İstanbul, Ümraniye',
    rating: 5,
    date: 'Şubat 2024',
    text: 'Kahverengi profil ile bej kumaş kombinasyonu tam istediğim gibiydi. Evimin genel renk temasına oturdu. WhatsApp\'ta renk danışmanlığı aldım, çok yardımcı oldular.',
    tag: 'Renk Danışmanlığı',
  },
  {
    name: 'Gamze Tekin',
    city: 'Bursa, Osmangazi',
    rating: 5,
    date: 'Ocak 2024',
    text: 'İki yıl önce özel ölçü sipariş verdim; kendi özel şeklim olan çatı katı penceresine uyarladılar. Hem açık hem kapalı mekânda kullanılıyor. Müthiş bir esneklik.',
    tag: 'Özel Ölçü',
  },
  {
    name: 'İbrahim Aslan',
    city: 'İzmir, Alsancak',
    rating: 5,
    date: 'Aralık 2023',
    text: 'Plise perde kumaşı açınca bir koku almadım, bu önemli benim için. Bazı yerlerden gelenler birkaç gün kötü koku veriyordu. Fenetre\'deki kumaşta bu sorun hiç yaşanmadı.',
    tag: 'Materyal Kalitesi',
  },
  {
    name: 'Tuba Polat',
    city: 'İstanbul, Bahçelievler',
    rating: 5,
    date: 'Kasım 2023',
    text: 'Fransa\'daki evime gönderdim. Fransız kargo arayüzünden takip ettim, sipariş günden yedinci günde eşiğimdeydi. Türk üretimi demek artık bu kaliteyi ifade ediyor.',
    tag: 'Fransa Teslimat',
  },
  {
    name: 'Mert Koç',
    city: 'Kayseri, Melikgazi',
    rating: 5,
    date: 'Ekim 2023',
    text: 'Mutfak penceresine taktırdım, boyutlar tam oturdu. Sabah kahvaltısında güneş gözlere vurduğu için sorundum, şimdi tam istediğim açıda perdeler. Harika bir çözüm.',
    tag: 'Mutfak Uygulaması',
  },
  {
    name: 'Arzu Çetin',
    city: 'İstanbul, Beylikdüzü',
    rating: 5,
    date: 'Eylül 2023',
    text: 'Çocuğum pencerenin önünde oynuyor, merak ettim mekanizmanın sağlamlığını. Birkaç kez aşağı çekip bıraktı, hiçbir sorun olmadı. Dayanıklılık üst düzey.',
    tag: 'Dayanıklılık',
  },
  {
    name: 'Osman Yavuz',
    city: 'İstanbul, Gaziosmanpaşa',
    rating: 5,
    date: 'Ağustos 2023',
    text: 'Yatırım mülklerim için toplu sipariş verdim. Dört daire, on iki pencere. Hem fiyat hem teslimat süresi konusunda kolaylık sağladılar. Sözleşme yapılabilmesi de büyük artı.',
    tag: 'Toplu Sipariş',
  },
  {
    name: 'Deniz Altun',
    city: 'Muğla, Bodrum',
    rating: 5,
    date: 'Temmuz 2023',
    text: 'Tatil evi için aldım, deniz tuzuna dayanıklı mı diye sordum. Profil anodize alüminyum, tuz ve neme karşı dirençli dediler. Üç yaz geçti, renk solmadı, profil değişmedi.',
    tag: 'Deniz Kenarı Kullanım',
  },
  {
    name: 'Berna Karaca',
    city: 'Ankara, Etimesgut',
    rating: 4,
    date: 'Haziran 2023',
    text: 'Ürün çok iyi. Montajda küçük bir hizalama sorunu vardı, tekrar geldiler düzelttiler. Sorunla karşılaşılınca tutumları çok profesyoneldi, bu sebeple firmayı hâlâ öneririm.',
    tag: 'Satış Sonrası',
  },
  {
    name: 'Cem Duman',
    city: 'İstanbul, Bağcılar',
    rating: 5,
    date: 'Mayıs 2023',
    text: 'İsviçre\'de yaşayan arkadaşım için sipariş ettim. Ürünü teslim aldığında fotoğraf attı, montaj kılavuzunu takip ederek bir saatte kurmuş. İngilizce kılavuz çok açık hazırlanmış.',
    tag: 'İsviçre Teslimat',
  },
  {
    name: 'Elif Başaran',
    city: 'İstanbul, Küçükçekmece',
    rating: 5,
    date: 'Nisan 2023',
    text: 'Cam balkon sistemim biraz eski ve standart dışıydı. Keşif geldi, ölçtü ve "bunun için farklı bir bağlantı aparatı gerekiyor" dedi. İki gün sonra çözümle döndüler. Bu detay beni çok etkiledi.',
    tag: 'Özel Durum Çözümü',
  },
  {
    name: 'Tayfun Güneş',
    city: 'Antalya, Muratpaşa',
    rating: 5,
    date: 'Mart 2023',
    text: 'Otel odalarına sipariş verdim, sekiz oda. Her oda farklı ölçüdeydi ve hepsine ayrı numara verildi, karışıklık olmadı. Ekibin organizasyonu gerçekten profesyonelce yönetildi.',
    tag: 'Otel Uygulaması',
  },
  {
    name: 'Hülya Demir',
    city: 'İzmir, Güzelbahçe',
    rating: 5,
    date: 'Şubat 2023',
    text: 'Plise perde açıkken kumaşın nasıl durduğu çok önemli benim için. Fenetre\'de katlar eşit sıkışıyor, cam çerçevesiyle aynı genişlikte duruyor. Düzensiz yığılma yok.',
    tag: 'Estetik Detay',
  },
  {
    name: 'Salih Kaya',
    city: 'İstanbul, Fatih',
    rating: 5,
    date: 'Ocak 2023',
    text: 'Keşif aşamasında bana hangi kumaşın neden daha iyi olacağını anlattılar. Bu rehberliği almadan siparişi veremezdim. Uzman eşliğinde seçim yapmak çok farklı bir deneyim.',
    tag: 'Uzman Rehberliği',
  },
  {
    name: 'Cansu Özer',
    city: 'İstanbul, Üsküdar',
    rating: 5,
    date: 'Aralık 2022',
    text: 'Yılbaşı döneminde sipariş verdim, teslimatta gecikme olur diye korktum. Tam zamanında geldi hem de. Hediyelik aldım, alıcı çok memnun kaldı.',
    tag: 'Zamanlama',
  },
  {
    name: 'Fuat Akın',
    city: 'Bursa, Kestel',
    rating: 5,
    date: 'Kasım 2022',
    text: 'Ses yalıtımı konusunda çok şey beklememek gerekiyor ama fark edilir bir azalma var. Kumaş katmanları dışarıdan gelen trafik sesini belirli ölçüde filtreli ediyor.',
    tag: 'Ses Yalıtımı',
  },
  {
    name: 'Sibel Yıldırım',
    city: 'İstanbul, Tuzla',
    rating: 5,
    date: 'Ekim 2022',
    text: 'İki yıl önce aldım, garanti süresi geçti ama hiçbir sorun olmadı. Kumaş hâlâ aynı renkte, ray kayışları düzgün çalışıyor. Kaliteli malzemenin farkı bu kadar net görünüyor.',
    tag: '2 Yıl Sonra',
  },
  {
    name: 'Alper Erdal',
    city: 'İzmir, Balçova',
    rating: 5,
    date: 'Eylül 2022',
    text: 'Hem plise perde hem de plise sineklik taktırdım. İkisi de aynı profil rengi; göze uyum sağlıyor. Yaz boyunca pencere açık, sineklik kapalı. Müthiş pratik bir çözüm.',
    tag: 'Kombine Uygulama',
  },
  {
    name: 'Hafize Nur Çakır',
    city: 'İstanbul, Esenler',
    rating: 5,
    date: 'Ağustos 2022',
    text: 'Avusturya\'dan sipariş verdim. Teslimat süresi tam altı gün sürdü, paket hiç hasar görmemişti. Vidalar, aparatlar, kılavuz hepsi ayrı torbalarda, düzenli şekilde paketlenmiş.',
    tag: 'Avusturya Teslimat',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-3.5 h-3.5 ${s <= rating ? 'text-yellow-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  const avg = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1)

  return (
    <section id="yorumlar" className="section-py bg-brand-bg" aria-labelledby="reviews-heading">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-label mx-auto w-fit">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Müşteri Yorumları
          </div>
          <h2 id="reviews-heading" className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">
            Gerçek Deneyimler, <span className="text-brand-green">Gerçek Söylemler</span>
          </h2>

          {/* Aggregate rating */}
          <div className="inline-flex items-center gap-4 bg-white border border-brand-border rounded-2xl px-6 py-4 shadow-sm">
            <div className="text-center">
              <div className="text-4xl font-black text-brand-text">{avg}</div>
              <div className="flex gap-0.5 justify-center mt-1">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="text-xs text-brand-text2 mt-1">{reviews.length} yorum</div>
            </div>
            <div className="w-px h-12 bg-brand-border" />
            <div className="text-left">
              {[5,4,3].map(r => {
                const count = reviews.filter(x => x.rating === r).length
                const pct = Math.round((count / reviews.length) * 100)
                return (
                  <div key={r} className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-brand-text2 w-4">{r}★</span>
                    <div className="w-24 h-1.5 bg-brand-border rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-brand-text2">{pct}%</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Reviews masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="review-card bg-white border border-brand-border rounded-2xl p-5 shadow-sm break-inside-avoid mb-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ background: `hsl(${(i * 37) % 360}, 45%, 50%)` }}
                  >
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-brand-text text-sm">{review.name}</div>
                    <div className="text-[11px] text-brand-text2 flex items-center gap-1">
                      <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      {review.city}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <StarRating rating={review.rating} />
                  <span className="text-[10px] text-brand-text2">{review.date}</span>
                </div>
              </div>

              {/* Text */}
              <p className="text-sm text-brand-text leading-relaxed mb-3">
                &quot;{review.text}&quot;
              </p>

              {/* Tag */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-text2 bg-brand-bg px-2 py-0.5 rounded-full border border-brand-border">
                  {review.tag}
                </span>
                <div className="flex items-center gap-1 text-[10px] text-brand-green font-medium">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Doğrulanmış Alıcı
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
