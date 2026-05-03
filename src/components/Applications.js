export default function Applications() {
  const apps = [
    {
      title: 'Cam Balkonlar',
      desc: 'Katlamalı ya da sürgülü cam balkon sistemleriyle doğrudan uyumlu. Her iki montaj yöntemi de uygulanabilir.',
      tag: 'En Yaygın Alan',
      cols: 'lg:col-span-2',
      bg: '#eef6ed',
      accent: '#83bd81',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      title: 'Çift Cam Pencereler',
      desc: 'Isıcamlı sistem sayesinde cam arası boşluğa entegre edilebilir.',
      tag: 'Premium Uygulama',
      cols: '',
      bg: '#f0f4f8',
      accent: '#5a7a9e',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
    },
    {
      title: 'Ofis & İş Merkezi',
      desc: 'Toplantı odaları, açık ofis alanları ve cephe sistemleri için ideal.',
      tag: 'Kurumsal',
      cols: '',
      bg: '#f4f0f8',
      accent: '#8a7ac0',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: 'Otel & Tatil Köyü',
      desc: 'Standart oda ile suite seçeneklerine uyum sağlayan koleksiyon.',
      tag: 'Hospitality',
      cols: '',
      bg: '#f8f4e8',
      accent: '#c0944a',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
      ),
    },
    {
      title: 'Restoran & Kafe',
      desc: 'Teras alanları ve cam bölücüler için özel ölçü geniş format.',
      tag: 'F&B Sektörü',
      cols: '',
      bg: '#f8eaee',
      accent: '#c0606a',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
    },
    {
      title: 'Sera & Kış Bahçesi',
      desc: 'Nem ve ısı değişkenliğine dayanıklı özel kumaş alternatifleri.',
      tag: 'Özel Uygulama',
      cols: '',
      bg: '#eaf4f0',
      accent: '#5aad8a',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      title: 'Villa & Yazlık',
      desc: 'Geniş panoramik pencerelerde 400 cm x 320 cm\'e kadar tek parça üretim.',
      tag: 'Büyük Format',
      cols: 'lg:col-span-2',
      bg: '#e8f0f8',
      accent: '#4a7aac',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="uygulamalar" className="section-py bg-brand-bg" aria-labelledby="apps-heading">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="section-label mx-auto w-fit">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Uygulama Alanları
          </div>
          <h2 id="apps-heading" className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">
            Her Mekân Bir Çözüm Bekler
          </h2>
          <p className="text-brand-text2 max-w-2xl mx-auto">
            Konuttan ticari mekâna, küçük pencereden devasa panoramik cepheye — her boyut ve kullanım için <a href="/" className="internal-link">plise perde</a> alternatifi mevcuttur.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {apps.map((app, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${app.cols || ''}`}
              style={{ backgroundColor: app.bg, borderColor: `${app.accent}40` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${app.accent}20`, color: app.accent }}
                >
                  {app.icon}
                </div>
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: `${app.accent}15`, color: app.accent }}
                >
                  {app.tag}
                </span>
              </div>
              <h3 className="font-bold text-brand-text text-base mb-2">{app.title}</h3>
              <p className="text-sm text-brand-text2 leading-relaxed">{app.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 bg-white rounded-2xl p-6 border border-brand-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-brand-text mb-1">Listelenmemiş bir alanınız mı var?</h3>
            <p className="text-sm text-brand-text2">Standart dışı her uygulama değerlendirilir. Fotoğraf ve ölçü gönderin; 24 saat içinde dönüş yapılır.</p>
          </div>
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20özel%20uygulama%20alanım%20için%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-shrink-0 text-sm"
          >
            WhatsApp&apos;tan Gönderin
          </a>
        </div>

      </div>
    </section>
  )
}
