export default function BrandValue() {
  const values = [
    {
      title: 'Avrupa Normu Üretim',
      body: 'Her profil kesiminden kumaş germe gerilimine kadar Avrupa standartları esas alınır. EN 13659 ve EN 14501 normlarına uygunluk, her partide denetlenir.',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Tam Özel Ölçü',
      body: 'Fabrika stoğu kullanılmaz. Sipariş alındıktan sonra üretim başlar; her ürün tek bir alan için biçilmiş kalıbıyla çıkar. Milimetrik hassasiyet garantilidir.',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
    },
    {
      title: '2 Yıl Kapsamlı Garanti',
      body: 'Ürün ve mekanizma garantisi 24 aydır. Garanti kapsamında kumaş solması, profil deformasyonu veya mekanizma arızası için yerinde teknik destek sağlanır.',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: 'Profesyonel Montaj Ekibi',
      body: 'Türkiye genelinde sahada görev yapan montajcılar, yılda iki kez teknik eğitimden geçer. Her montaj ekibinde ürün sertifilalı en az bir uzman bulunur.',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: 'Türkiye Geneli Kurulum',
      body: 'Türkiye\'nin 81 iline adrese teslim ve montaj hizmeti verilir. İstanbul, Ankara, İzmir başta olmak üzere büyükşehirlerde en kısa sürede randevu alınabilir.',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: 'Avrupa Kapıya Teslimat',
      body: 'Almanya, Hollanda, Belçika, Fransa, Avusturya ve İsviçre dahil 30+ ülkeye 4–10 iş gününde kapıya teslim. Demonte paket ve montaj kılavuzu birlikte gönderilir.',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
        </svg>
      ),
    },
    {
      title: 'Danışma ve Renk Rehberliği',
      body: 'Mekanın rengine, cam balkon profiline ve kullanım alışkanlığına göre kumaş ve profil önerisi yapılır. 50+ renk ve 4 kumaş türü arasında birebir danışma hizmeti.',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      title: 'Satış Sonrası Destek',
      body: 'Montaj tamamlandıktan sonra da iletişim kanalları açık kalır. Garanti kapsamı dışındaki konularda da teknik ekip uzaktan rehberlik sunar.',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="marka-degeri" className="section-py bg-white" aria-labelledby="brand-heading">
      <div className="max-w-7xl mx-auto px-4">

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left text */}
          <div>
            <div className="section-label">
              <svg className="w-3.5 h-3.5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Neden Fenetre Systems?
            </div>
            <h2 id="brand-heading" className="text-3xl md:text-4xl font-extrabold text-brand-text mb-6 leading-tight">
              Türkiye Üretiminin <br />
              <span className="text-brand-green">Avrupa&apos;daki</span> Karşılığı
            </h2>
            <p className="text-brand-text2 leading-relaxed mb-5">
              Gebze fabrikasında üretilen her ürün, AB ihracat kriterlerine göre kontrol edilir. Bu standart bir zorunluluk değil; Fenetre Systems&apos;in kuruluştan bu yana benimsediği <strong>üretim felsefesidir.</strong>
            </p>
            <p className="text-brand-text2 leading-relaxed mb-6">
              Yerel üreticilerin büyük çoğunluğu yarı mamul ithal ederken, biz <em>profilden kumaşa kadar tüm bileşenleri kendi tesisimizde</em> üretiyoruz. Bu bütünleşik yapı, hem maliyet avantajı hem de <u>kalite kontrolü üzerinde tam denetim</u> sağlar.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-brand-bg px-4 py-2.5 rounded-xl text-sm font-semibold text-brand-text border border-brand-border">
                <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Yerli Üretim
              </div>
              <div className="flex items-center gap-2 bg-brand-bg px-4 py-2.5 rounded-xl text-sm font-semibold text-brand-text border border-brand-border">
                <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                15+ Yıl Deneyim
              </div>
              <div className="flex items-center gap-2 bg-brand-bg px-4 py-2.5 rounded-xl text-sm font-semibold text-brand-text border border-brand-border">
                <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Avrupa İhracatı
              </div>
            </div>
          </div>

          {/* Right - decorative visual */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '15+', label: 'Yıl', sub: 'sektör deneyimi' },
                { num: '50K+', label: 'Uygulama', sub: 'tamamlandı' },
                { num: '30+', label: 'Ülke', sub: 'teslimat yapıldı' },
                { num: '4.9', label: 'Puan', sub: 'müşteri memnuniyeti' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-brand-bg border border-brand-border rounded-2xl p-5 text-center group hover:bg-brand-dark hover:border-brand-dark transition-all duration-300"
                >
                  <div className="text-3xl font-extrabold text-brand-green mb-1 group-hover:text-brand-green">{item.num}</div>
                  <div className="text-sm font-bold text-brand-text group-hover:text-white">{item.label}</div>
                  <div className="text-xs text-brand-text2 group-hover:text-white/60">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Value grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, i) => (
            <div
              key={i}
              className="group bg-brand-bg border border-brand-border rounded-2xl p-5 hover:bg-brand-dark hover:border-brand-dark transition-all duration-300 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-brand-green text-brand-green group-hover:text-white flex items-center justify-center mb-4 transition-all duration-300 shadow-sm">
                {v.icon}
              </div>
              <h3 className="font-bold text-brand-text group-hover:text-white mb-2 transition-colors">{v.title}</h3>
              <p className="text-sm text-brand-text2 group-hover:text-white/70 leading-relaxed transition-colors">{v.body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
