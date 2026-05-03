export default function Products() {
  const products = [
    {
      id: 'plise-perde',
      name: 'Plise Perde',
      tag: 'En Çok Tercih Edilen',
      desc: 'Cam balkon uygulamalarının merkezinde yer alan akordeon katlama mekanizmalı sistem. Tül, güneşlik ve karartma kumaş seçenekleri.',
      features: ['Vidalı & yapıştırmalı montaj', 'Özel ölçü üretim', '50+ kumaş rengi'],
      accent: '#83bd81',
      icon: (
        <svg viewBox="0 0 60 60" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="52" height="5" rx="2.5" fill="#404e5e"/>
          {[0,1,2,3,4,5,6,7].map(i => (
            <g key={i}>
              <rect x="4" y={12 + i*5.5} width="52" height="3" rx="0.5" fill="#83bd81" opacity={1-i*0.08}/>
              <rect x="4" y={15 + i*5.5} width="52" height="2.5" rx="0.5" fill="#6aab68" opacity={1-i*0.08}/>
            </g>
          ))}
          <rect x="4" y="56" width="52" height="4" rx="2" fill="#404e5e"/>
          <line x1="22" y1="56" x2="22" y2="60" stroke="#404e5e" strokeWidth="2"/>
          <line x1="38" y1="56" x2="38" y2="60" stroke="#404e5e" strokeWidth="2"/>
        </svg>
      ),
    },
    {
      id: 'sineklik',
      name: 'Sineklik',
      tag: 'Pratik Çözüm',
      desc: 'Pencere ve kapı boyutuna özel üretilen sabit çerçeveli sineklik sistemleri. Yüksek geçirgenlikli polyester file.',
      features: ['Alüminyum çerçeve', 'Çift katman seçeneği', 'Özel renk profil'],
      accent: '#5a8f8e',
      icon: (
        <svg viewBox="0 0 60 60" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="52" height="52" rx="3" stroke="#404e5e" strokeWidth="3" fill="none"/>
          {[0,1,2,3,4,5,6,7,8,9].map(i => (
            <line key={`h${i}`} x1="4" y1={9+i*5} x2="56" y2={9+i*5} stroke="#83bd81" strokeWidth="1" opacity="0.6"/>
          ))}
          {[0,1,2,3,4,5,6,7,8,9].map(i => (
            <line key={`v${i}`} x1={9+i*5} y1="4" x2={9+i*5} y2="56" stroke="#83bd81" strokeWidth="1" opacity="0.6"/>
          ))}
          <rect x="4" y="4" width="52" height="4" rx="2 2 0 0" fill="#404e5e"/>
          <rect x="4" y="52" width="52" height="4" rx="0 0 2 2" fill="#404e5e"/>
          <rect x="4" y="4" width="4" height="52" rx="2 0 0 2" fill="#404e5e"/>
          <rect x="52" y="4" width="4" height="52" rx="0 2 2 0" fill="#404e5e"/>
        </svg>
      ),
    },
    {
      id: 'plise-sineklik',
      name: 'Plise Sineklik',
      tag: 'Çok Yönlü',
      desc: 'Plise mekanizma ile açılıp kapanan, kullanılmadığında tamamen katlanarak görüşü açık bırakan modern sineklik.',
      features: ['Akordeon açılım', 'Yatay & dikey seçenek', 'Çerçevesiz montaj'],
      accent: '#7a9fd4',
      icon: (
        <svg viewBox="0 0 60 60" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="52" height="52" rx="3" stroke="#404e5e" strokeWidth="3" fill="none"/>
          {[0,1,2,3,4].map(i => (
            <g key={i}>
              <rect x="4" y={4+i*11} width="52" height="5.5" rx="0" fill="#a8d4a6" opacity={0.7+i*0.04}/>
              <rect x="4" y={9.5+i*11} width="52" height="5.5" rx="0" fill="none" stroke="#83bd81" strokeWidth="0.5" opacity="0.4"/>
            </g>
          ))}
          <rect x="4" y="4" width="52" height="4" rx="2 2 0 0" fill="#404e5e"/>
          <rect x="4" y="52" width="52" height="4" rx="0 0 2 2" fill="#404e5e"/>
        </svg>
      ),
    },
    {
      id: 'jaluzi-perde',
      name: 'Jaluzi Perde',
      tag: 'Klasik & Dayanıklı',
      desc: 'Alüminyum lamel jaluzi sistemleri. Işık açısını hassas şekilde ayarlayan, uzun ömürlü ve kolay temizlenebilir yapı.',
      features: ['25mm / 50mm lamel', 'Motorlu seçenek', '30+ renk paleti'],
      accent: '#c9a85a',
      icon: (
        <svg viewBox="0 0 60 60" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="4" width="48" height="5" rx="2.5" fill="#404e5e"/>
          {[0,1,2,3,4,5,6,7,8].map(i => (
            <rect key={i} x="6" y={12+i*5.5} width="48" height="3.5" rx="1" fill={i%2===0?'#c9a85a':'#b8904a'} opacity={0.85}/>
          ))}
          <rect x="6" y="56" width="48" height="3" rx="1.5" fill="#404e5e"/>
          <line x1="20" y1="10" x2="20" y2="58" stroke="#404e5e" strokeWidth="1.5"/>
          <line x1="40" y1="10" x2="40" y2="58" stroke="#404e5e" strokeWidth="1.5"/>
        </svg>
      ),
    },
    {
      id: 'honeycomb-perde',
      name: 'Honeycomb Perde',
      tag: 'Isı Yalıtım Şampiyonu',
      desc: 'Petek hücre yapısıyla üstün ısı ve ses yalıtımı sağlayan hücresel perde. Enerji verimliliğini doğrudan artırır.',
      features: ['Çift & tek katman', 'CE sertifikalı', '%40 ısı tasarrufu'],
      accent: '#e8a04a',
      icon: (
        <svg viewBox="0 0 60 60" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="4" width="50" height="5" rx="2.5" fill="#404e5e"/>
          {[0,1,2,3,4,5,6,7].map(i => (
            <g key={i}>
              <path d={`M8 ${12+i*6} h44 a0 0 0 0 1 0 3 h-44 a0 0 0 0 1 0-3z`} fill={i%2===0?'#f0c060':'#e8a04a'} opacity="0.85"/>
              <path d={`M8 ${15+i*6} h44 a0 0 0 0 1 0 3 h-44 a0 0 0 0 1 0-3z`} fill={i%2===0?'#d49038':'#c8802a'} opacity="0.85"/>
            </g>
          ))}
          <rect x="5" y="56" width="50" height="3" rx="1.5" fill="#404e5e"/>
        </svg>
      ),
    },
    {
      id: 'duet-perde',
      name: 'Düet Perde',
      tag: 'Gündüz-Gece',
      desc: 'Aynı kasette iki farklı kumaş barındıran çift fonksiyonlu sistem. Tek rayda hem tül hem karartma imkânı.',
      features: ['Tek ray çift kumaş', 'Zincir kumandalı', 'Motorlu seçenek'],
      accent: '#9b7fd4',
      icon: (
        <svg viewBox="0 0 60 60" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="4" width="50" height="6" rx="3" fill="#404e5e"/>
          {[0,1,2,3,4,5,6].map(i => (
            <rect key={i} x="5" y={13+i*6} width="50" height="4" rx="0.5" fill={i<4?'rgba(155,127,212,0.4)':'#9b7fd4'} opacity={i<4?1:0.9}/>
          ))}
          {[0,1,2,3,4].map(i => (
            <rect key={i} x="5" y={13+i*6+4} width="50" height="2" rx="0.5" fill="#7a5fc4" opacity="0.6"/>
          ))}
          <rect x="5" y="55" width="50" height="4" rx="2" fill="#404e5e"/>
        </svg>
      ),
    },
    {
      id: 'zip-perde',
      name: 'Zip Perde',
      tag: 'Dış Cephe & Teras',
      desc: 'Kenar kanallarına sıkıca kilitlenip rüzgar ve ışığa karşı tam bariyer oluşturan zip sistemi. Dış mekân ve teras kullanımı için ideal.',
      features: ['Rüzgar direnci 120 km/s', 'Motorlu & akıllı sistem', 'Çerçevesiz görünüm'],
      accent: '#5aad8a',
      icon: (
        <svg viewBox="0 0 60 60" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="4" width="50" height="5" rx="2.5" fill="#404e5e"/>
          <rect x="5" y="4" width="4" height="52" rx="2 0 0 2" fill="#404e5e"/>
          <rect x="51" y="4" width="4" height="52" rx="0 2 2 0" fill="#404e5e"/>
          {[0,1,2,3,4,5,6,7].map(i => (
            <rect key={i} x="9" y={12+i*5.5} width="42" height="3" rx="0.5" fill="#5aad8a" opacity={0.8+i*0.02}/>
          ))}
          <rect x="5" y="53" width="50" height="4" rx="0 0 2 2" fill="#404e5e"/>
          <rect x="25" y="35" width="10" height="14" rx="2" fill="#404e5e"/>
          <circle cx="30" cy="42" r="3" fill="white"/>
        </svg>
      ),
    },
  ]

  return (
    <section id="urunler" className="section-py bg-white relative overflow-hidden" aria-labelledby="products-heading">
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-green via-brand-dark to-brand-green" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="section-label mx-auto w-fit">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
            </svg>
            Ürün Koleksiyonu
          </div>
          <h2 id="products-heading" className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">
            Fenetre Systems Perde Sistemleri
          </h2>
          <p className="text-brand-text2 max-w-2xl mx-auto">
            Her mekânın kendine özgü ihtiyaçları var. Yedi farklı sistem içinden yaşam alanınıza en uygun olanı seçin; biz gerisi için buradayız.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((p) => (
            <a
              key={p.id}
              href={`/${p.id}`}
              className="product-card bg-white border border-brand-border rounded-2xl p-6 flex flex-col group cursor-pointer shadow-sm hover:shadow-md"
              aria-label={`${p.name} ürün detayları`}
            >
              {/* Tag */}
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-text2 bg-brand-bg px-2 py-0.5 rounded-full w-fit mb-4">
                {p.tag}
              </span>

              {/* Icon */}
              <div className="mb-4 group-hover:scale-105 transition-transform duration-300">
                {p.icon}
              </div>

              {/* Name */}
              <h3 className="text-lg font-bold text-brand-text mb-2 group-hover:text-brand-green transition-colors">
                {p.name}
              </h3>

              {/* Desc */}
              <p className="text-sm text-brand-text2 leading-relaxed mb-4 flex-1">
                {p.desc}
              </p>

              {/* Features */}
              <ul className="space-y-1.5">
                {p.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-1.5 text-xs text-brand-text">
                    <svg className="w-3.5 h-3.5 text-brand-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA arrow */}
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-brand-green opacity-0 group-hover:opacity-100 transition-opacity">
                Detaylı İncele
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Internal links section */}
        <div className="mt-14 pt-10 border-t border-brand-border">
          <p className="text-center text-sm text-brand-text2 leading-relaxed max-w-3xl mx-auto">
            Tüm ürünlerimiz özel ölçüde üretilir. &nbsp;
            <a href="/" className="internal-link">cam balkon plise perde</a>,&nbsp;
            <a href="/" className="internal-link">plise perde</a>,&nbsp;
            <a href="/" className="internal-link">pliseli perde</a>,&nbsp;
            <a href="/" className="internal-link">cam balkon perdesi</a>,&nbsp;
            <a href="/" className="internal-link">özel ölçü plise perde</a>,&nbsp;
            <a href="/" className="internal-link">güneşlik cam balkon perdesi</a>&nbsp;
            ve daha fazlası için Fenetre Systems farkını keşfedin.
          </p>
        </div>
      </div>
    </section>
  )
}
