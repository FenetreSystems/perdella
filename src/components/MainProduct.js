export default function MainProduct() {
  return (
    <article
      id="cam-balkon-plise-perde"
      className="section-py bg-brand-bg pleat-pattern-v relative overflow-hidden"
      aria-labelledby="main-product-heading"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-brand-green opacity-30" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4">

        {/* Section header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto w-fit">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            Ana Ürün
          </div>
          <h2 id="main-product-heading" className="text-3xl md:text-5xl font-extrabold text-brand-text leading-tight mb-4">
            <a href="/" className="hover:text-brand-green transition-colors">Cam Balkon Plise Perde</a>
          </h2>
          <p className="text-brand-text2 max-w-3xl mx-auto text-lg">
            Fenetre Systems imzalı{' '}
            <a href="/" className="internal-link">akordeon cam balkon perdesi</a>{' '}
            sistemleri; alüminyum profil hassasiyeti, seçkin kumaş arşivi ve mühendislik odaklı montaj süreciyle öne çıkar.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-5 gap-12 items-start mb-16">

          {/* Left - Main content */}
          <div className="lg:col-span-3 space-y-8">

            {/* What is it */}
            <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-sm border border-brand-border">
              <h2 className="text-2xl font-bold text-brand-text mb-5 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-brand-green flex items-center justify-center text-white text-sm font-bold">?</span>
                <strong>Cam Balkon Plise Perde Nedir?</strong>
              </h2>

              <p className="text-brand-text leading-relaxed mb-4">
                <strong>Cam balkon plise perde</strong>, yatay eksende katlanıp açılan, <em>accordion (akordeon) prensibine</em> dayalı bir örtü sistemidir. Cam balkon profillerine vidalı ya da yapıştırmalı montaj sistemleriyle sabitlenir. Kullanılmadığında kumaş katmanları birbirine sıkışır; o küçücük paket içinde onlarca katlı bir örtü gizlenir.
              </p>

              <p className="text-brand-text leading-relaxed mb-4">
                Açıldığında ise yüzeyin tamamını kaplayan düzgün, düz bir görünüm elde edilir. Perde aşağı çekildiğinde katlar birbirini sıkıştırarak rayın altında birikir; bu, <u>tam açık konumda camın büyük çoğunluğunun göz önünde kalmasını</u> sağlar. Sistem bu bakımdan stor perdeden çok farklıdır.
              </p>

              <p className="text-brand-text leading-relaxed">
                Her kat yaklaşık <strong>8–12 mm genişliğe</strong> sahiptir. Bu katlar üst ray kaseti içinde biriken profil ve kumaş kompozisyonunu oluşturur. Katlanma yönü <em>yatay ve dikey</em> olarak iki farklı şekilde konfigüre edilebilir. Fenetre Systems, her iki yönde de <u>hassas alüminyum profil</u> üretimiyle dikkat çeker.
              </p>
            </div>

            {/* Fabric types table */}
            <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-sm border border-brand-border">
              <h3 className="text-xl font-bold text-brand-text mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-brand-green-pale flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                  </svg>
                </span>
                <strong className="text-base sm:text-xl">Kumaş Seçenekleri ve Işık Geçirgenliği</strong>
              </h3>

              <div className="table-scroll">
                <table className="data-table" aria-label="Kumaş seçenekleri tablosu">
                  <thead>
                    <tr>
                      <th>Kumaş Türü</th>
                      <th>Işık Geçirgenliği</th>
                      <th>Isı Yansıtma</th>
                      <th>Tercih Alanı</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Tül (Translucent)</strong></td>
                      <td>%65–80</td>
                      <td>Orta</td>
                      <td>Oturma odası, salon</td>
                    </tr>
                    <tr>
                      <td><strong>Güneşlik (Sunscreen)</strong></td>
                      <td>%30–50</td>
                      <td>Yüksek</td>
                      <td>Güneye bakan cepheler</td>
                    </tr>
                    <tr>
                      <td><strong>Yarı Karartma</strong></td>
                      <td>%5–15</td>
                      <td>Çok yüksek</td>
                      <td>Yatak odası</td>
                    </tr>
                    <tr>
                      <td><strong>Tam Karartma</strong></td>
                      <td>%0–2</td>
                      <td>En yüksek</td>
                      <td>Home cinema, çocuk odası</td>
                    </tr>
                    <tr>
                      <td><strong>Açık Gözenekli</strong></td>
                      <td>%80–95</td>
                      <td>Düşük</td>
                      <td>Teras, balkon görüş alanı</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mounting systems */}
            <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-sm border border-brand-border">
              <h3 className="text-xl font-bold text-brand-text mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-brand-green-pale flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <strong className="text-base sm:text-xl">Montaj Sistemi Seçenekleri</strong>
              </h3>

              <div className="table-scroll mb-6">
                <table className="data-table" aria-label="Montaj sistemleri tablosu">
                  <thead>
                    <tr>
                      <th>Sistem</th>
                      <th>Uygulandığı Yüzey</th>
                      <th>Sökülebilirlik</th>
                      <th>Avantaj</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Vidalı Sistem</strong></td>
                      <td>Alüminyum & PVC profil</td>
                      <td>Evet</td>
                      <td>Kalıcı, yüksek mukavemet</td>
                    </tr>
                    <tr>
                      <td><strong>Yapıştırmalı Sistem</strong></td>
                      <td>Cam yüzey, pürüzsüz zemin</td>
                      <td>Hayır</td>
                      <td>Deliksiz, iz bırakmaz</td>
                    </tr>
                    <tr>
                      <td><strong>Isıcamlı Sistem</strong></td>
                      <td>Çift cam arası boşluk</td>
                      <td>Hayır</td>
                      <td>Toz tutmaz, ultra temiz</td>
                    </tr>
                    <tr>
                      <td><strong>Kancalı Sistem</strong></td>
                      <td>Yaylı kanca ile rayı tutar</td>
                      <td>Evet</td>
                      <td>Pratik, hızlı kurulum</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-sm text-brand-text2 leading-relaxed">
                Montaj sistemi seçimi büyük ölçüde cam balkon profil türüne bağlıdır. <strong>Fenetre Systems uzmanları</strong>, yerinde ölçüm sırasında doğru sistemi belirler ve uygulama öncesinde müşteriyle paylaşır. Yanlış sistem seçimi uzun vadede hem estetiği hem dayanıklılığı etkiler; bu nedenle <em>keşif aşaması</em> Fenetre Systems sürecinde zorunlu tutulur.
              </p>
            </div>

            {/* Technical specs */}
            <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-sm border border-brand-border">
              <h3 className="text-xl font-bold text-brand-text mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-brand-green-pale flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </span>
                <strong className="text-base sm:text-xl">Teknik Özellikler — Fenetre Systems Standardı</strong>
              </h3>

              <div className="table-scroll">
                <table className="data-table" aria-label="Teknik özellikler tablosu">
                  <thead>
                    <tr>
                      <th>Özellik</th>
                      <th>Değer / Seçenek</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Minimum Ölçü</td><td><strong>20 × 20 cm</strong></td></tr>
                    <tr><td>Maksimum Ölçü</td><td><strong>400 × 320 cm</strong></td></tr>
                    <tr><td>Profil Malzemesi</td><td>Anodize alüminyum, T5 alaşım</td></tr>
                    <tr><td>Profil Renkleri</td><td>Beyaz, Siyah, Altın, Gümüş, Kahverengi</td></tr>
                    <tr><td>Kumaş Renk Paleti</td><td>50+ renk seçeneği</td></tr>
                    <tr><td>Garanti Süresi</td><td><strong>2 yıl</strong> (Avrupa standardı)</td></tr>
                    <tr><td>Üretim Süresi</td><td>7–10 iş günü (özel ölçü)</td></tr>
                    <tr><td>Avrupa Teslimat</td><td><strong>4–10 iş günü</strong></td></tr>
                    <tr><td>Türkiye Teslimat</td><td>1–5 iş günü (demonte + montaj)</td></tr>
                    <tr><td>Ağırlık (m²)</td><td>~1.8–2.4 kg/m² (kumaş cinsine göre)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Advantages */}
            <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-sm border border-brand-border">
              <h3 className="text-xl font-bold text-brand-text mb-6">
                <strong>Cam Balkon Plise Perdenin 9 Kritik Avantajı</strong>
              </h3>

              <ol className="space-y-4">
                {[
                  { title: 'Kompakt Katlanma Geometrisi', body: 'Kullanılmadığında tüm kumaş katmanları üst rayda birikiyor. Camın %95\'i açıkta kalır; görüşü engelleyen hiçbir yapı kalmaz.' },
                  { title: 'Kısmi Açma İmkânı', body: 'Perde istenen yüksekliğe kadar indirilebilir. Alt kısmı kapalı, üst kısmı açık bırakmak; ya da tam tersi, yalnızca alt bölgeyi gizlemek mümkündür.' },
                  { title: 'Mahremiyet ile Aydınlık Dengesi', body: 'Tül kumaş seçenekleri içeriden dışarıya görüşü azaltırken doğal ışığı geçirir. Perde indirildiğinde oda kararmaz, yalnızca dış bakış engellenir.' },
                  { title: 'Güneş Kontrolü ve Isı Tasarrufu', body: 'Güneşlik kumaşlar, doğrudan güneş radyasyonunu %50–70 oranında yansıtır. Bu, yaz aylarında klima kullanımını belirgin biçimde azaltır.' },
                  { title: 'Açılı Yüzeylere Uyum', body: '<em>Akordeon katlama mekanizması</em>, dikey olmayan, eğimli ya da köşeli cam balkon panellerine uyum sağlar. Standart stor perdeler bu yüzeylerde kullanılamaz.' },
                  { title: 'Tül ve Perde Kombinasyonu', body: 'Tek rayda hem tül hem karartma işlevi sunan düet versiyonlar mevcuttur. Bu, <u>iki ayrı perde takmanın yarattığı karmaşıklığı</u> ortadan kaldırır.' },
                  { title: 'Kolay Bakım', body: 'Kumaş kumaşına göre; ıslak bez ya da hafif deterjanla silinebilir. Profil sistemi basit bir kuru bezle temizlenir. Mekanizma yıllık bakım gerektirmez.' },
                  { title: 'Sessiz Çalışma Mekanizması', body: 'Rulolu raylara kıyasla çok daha az ses çıkarır. Sabah erken saatlerde ya da gece geç vakitlerde açılıp kapanabilir.' },
                  { title: 'Uzun Ömür ve Garanti Güvencesi', body: 'Fenetre Systems, tüm cam balkon plise perde ürünlerinde <strong>2 yıl ürün ve mekanizma garantisi</strong> verir. Avrupa\'ya ihraç edilen her ürün bu kapsamın içindedir.' },
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand-green text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <strong className="text-brand-text font-semibold">{item.title}: </strong>
                      <span className="text-brand-text2 text-sm" dangerouslySetInnerHTML={{ __html: item.body }} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Care & Maintenance */}
            <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-sm border border-brand-border">
              <h3 className="text-xl font-bold text-brand-text mb-5">
                <strong>Bakım ve Temizlik Rehberi</strong>
              </h3>

              <p className="text-brand-text2 leading-relaxed mb-5">
                Cam balkon plise perde ömrü büyük ölçüde doğru bakım alışkanlığına bağlıdır. Profil sistemi dayanıklı anodize alüminyumdan yapıldığından <em>yıllara yayılan kullanımda form bozulmaz</em>. Kumaş ise kullanılan iplik türüne ve maruz kaldığı güneş radyasyonuna göre farklı bir temizlik rutini gerektirir.
              </p>

              <ul className="space-y-3 mb-5">
                {[
                  'Tül ve açık gözenekli kumaşlar: Hafif nemli mikrofiber bez, ayda bir kez',
                  'Güneşlik ve yarı karartma kumaşlar: Kuru veya hafif nemli bez, leke anında müdahale',
                  'Tam karartma kumaşlar: Yalnızca kuru bez; ıslak temizlikte leke izleri oluşabilir',
                  'Profil sistemi: Kuru bez ya da hafif alkollü solüsyon; sabun kullanılmamalı',
                  'Ray mekanizması: Altı ayda bir nötr yağlayıcı spreyiyle bakım',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-brand-text2">
                    <svg className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-sm text-brand-text2">
                <strong>Uyarı:</strong> Çamaşır suyu, asit bazlı temizleyici veya sert aşındırıcı bez kullanılmamalıdır. Bu maddelerin kumaş liflerini kalıcı olarak hasar verdiği gözlemlenmiştir.
              </p>
            </div>

          </div>

          {/* Right - Sticky sidebar */}
          <div className="lg:col-span-2 space-y-6 lg:sticky lg:top-28 lg:self-start">

            {/* Quick spec card */}
            <div className="bg-brand-dark text-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-brand-green" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-green">Hızlı Özet</span>
              </div>
              <h3 className="text-lg font-bold mb-4">Cam Balkon Plise Perde</h3>
              <ul className="space-y-3 text-sm">
                {[
                  ['Marka', 'Fenetre Systems'],
                  ['Üretim', 'Gebze, Kocaeli'],
                  ['Garanti', '2 yıl'],
                  ['Min. ölçü', '20×20 cm'],
                  ['Maks. ölçü', '400×320 cm'],
                  ['Profil', 'Anodize alüminyum'],
                  ['Kumaş', '50+ seçenek'],
                  ['Montaj', 'Dahil (Türkiye)'],
                  ['Avrupa teslim', '4–10 iş günü'],
                ].map(([k, v]) => (
                  <li key={k} className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-white/60">{k}</span>
                    <span className="font-semibold text-white">{v}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-border text-center">
              <div className="w-12 h-12 rounded-full bg-brand-green-pale mx-auto flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h4 className="font-bold text-brand-text mb-2">Ücretsiz Ölçüm &amp; Keşif</h4>
              <p className="text-sm text-brand-text2 mb-4">Uzmanımız alanınızı ölçer, size en uygun sistemi önerir. Tamamen ücretsiz.</p>
              <a
                href="https://wa.me/905403363873?text=Merhaba,%20ücretsiz%20ölçüm%20ve%20keşif%20randevusu%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp ile İletişim
              </a>
              <a href="tel:+905403363873" className="btn-secondary w-full justify-center text-sm mt-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                +90 540 336 3873
              </a>
            </div>

            {/* Certificate card */}
            <div className="bg-brand-green-pale rounded-2xl p-5 border border-brand-border">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-green flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-brand-dark text-sm mb-1">Avrupa Standartları</div>
                  <p className="text-xs text-brand-text2">
                    Fenetre Systems ürünleri; <strong>EN 13659</strong> dış mekan perde standardına ve <strong>EN 14501</strong> ısı-ışık geçirgenlik normlarına uygun üretilir.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Internal link paragraph */}
        <div className="bg-white rounded-2xl p-6 border border-brand-border text-center">
          <p className="text-sm text-brand-text2 leading-relaxed">
            Sektörün en geniş renk arşivine sahip{' '}
            <a href="/" className="internal-link">ısı kontrollü balkon perdesi</a>{' '}
            sistemlerimizi keşfedin. Yaşam alanınıza değer katan{' '}
            <a href="/" className="internal-link">katmanlı perde sistemi</a>{' '}
            ve{' '}
            <a href="/" className="internal-link">balkon güneşlik sistemi</a>{' '}
            çözümlerimiz için uzman ekibimizle iletişime geçin.
          </p>
        </div>

      </div>
    </article>
  )
}
