export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Ücretsiz Keşif & Ölçüm',
      body: 'Uzmanımız belirttiğiniz tarihte kapınıza gelir. Cam balkon profil türünü, pencere yönünü ve ışık ihtiyacınızı değerlendirir. Milimetrik hassasiyetle ölçüm yapılır.',
      duration: '30–45 dakika',
      note: 'Türkiye geneli ücretsiz',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      num: '02',
      title: 'Tasarım Danışmanlığı',
      body: 'Ölçüm sonrası kumaş rengi, profil rengi ve sistem tipi seçimi için yüz yüze danışma gerçekleştirilir. Dilerseniz sanal deneme görseli hazırlanır.',
      duration: '15–20 dakika',
      note: 'Renk kataloğu yerinde sunulur',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      num: '03',
      title: 'Özel Sipariş Üretimi',
      body: 'Sipariş onaylandıktan sonra Gebze fabrikasında özel ölçü üretim başlar. Her profil kesilir, kumaş gerilir ve mekanizma test edilir. Seri üretim değil, tamamen özel imalat.',
      duration: '7–10 iş günü',
      note: 'Her ürün QC\'den geçer',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      num: '04',
      title: 'Paketleme & Sevkiyat',
      body: 'Türkiye teslimatları demonte paket + montaj ekibiyle aynı anda planlanır. Avrupa teslimatları koruyucu köpük ve özel kartonlarla paketlenerek kargo şirketine teslim edilir.',
      duration: '1–3 gün (TK) / 4–10 gün (EU)',
      note: 'Takip numarası SMS ile iletilir',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      num: '05',
      title: 'Profesyonel Montaj',
      body: 'Türkiye genelinde sertifikalı montaj ekibi yerinde kurulum yapar. Avrupa teslimatlarında detaylı video montaj kılavuzu ve WhatsApp canlı destek sunulur.',
      duration: '1–3 saat (alana göre)',
      note: 'Türkiye\'de montaj dahil',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      num: '06',
      title: 'Garanti & Sonrası Destek',
      body: '2 yıl garanti belgesi teslim edilir. Garanti kapsamında kumaş, profil ve mekanizma arızaları ücretsiz onarılır. Garanti dışı konularda da teknik hat 5 gün 09:00–18:00 arası hizmet verir.',
      duration: '2 yıl süre',
      note: 'Belge PDF olarak e-posta ile iletilir',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="surec" className="section-py bg-white" aria-labelledby="process-heading">
      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-14">
          <div className="section-label mx-auto w-fit">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            Çalışma Süreci
          </div>
          <h2 id="process-heading" className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">
            Siparişten Montaja <span className="text-brand-green">6 Adım</span>
          </h2>
          <p className="text-brand-text2 max-w-2xl mx-auto">
            Ölçümden teslimata her aşama belgelenmiş, zamanlanmış ve müşteriye bildirimli şekilde yürütülür. Belirsizliğe yer yoktur.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="group relative bg-brand-bg border border-brand-border rounded-2xl p-6 hover:bg-brand-dark hover:border-brand-dark transition-all duration-300">
              {/* Step number */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-brand-green text-brand-green group-hover:text-white flex items-center justify-center shadow-sm transition-all duration-300">
                  {step.icon}
                </div>
                <span className="text-4xl font-black text-brand-border group-hover:text-white/10 leading-none transition-colors">{step.num}</span>
              </div>

              <h3 className="font-bold text-brand-text group-hover:text-white mb-2 text-base transition-colors">{step.title}</h3>
              <p className="text-sm text-brand-text2 group-hover:text-white/70 leading-relaxed mb-4 transition-colors">{step.body}</p>

              {/* Meta */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-brand-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs text-brand-text2 group-hover:text-white/60 transition-colors">{step.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-brand-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs text-brand-text2 group-hover:text-white/60 transition-colors">{step.note}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-brand-text2 mb-6">
            Sürecin herhangi bir adımında sorunuz mu var?{' '}
            <a href="tel:+905403363873" className="internal-link">+90 540 336 3873</a>
            &apos;i arayın ya da WhatsApp&apos;tan mesaj gönderin.
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20sipariş%20süreci%20hakkında%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex"
          >
            Hemen Başlayalım
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  )
}
