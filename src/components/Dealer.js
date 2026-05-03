export default function Dealer() {
  const advantages = [
    'Fabrikadan direkt tedarik — aracı komisyonu yok',
    'Teknik eğitim ve sertifika programı',
    'Bölgesel satış desteği ve reklam materyali',
    'Öncelikli üretim ve hızlı teslimat garantisi',
    'Bayilik panosu ve marka lisansı',
    'Montaj ekibi yönlendirme ve destek',
  ]

  return (
    <section id="bayilik" className="section-py bg-brand-bg" aria-labelledby="dealer-heading">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-brand-dark rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">

            {/* Left content */}
            <div className="p-5 sm:p-8 lg:p-12">
              <div className="inline-flex items-center gap-2 bg-brand-green/20 text-brand-green text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Bayilik Programı
              </div>

              <h2 id="dealer-heading" className="text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-5">
                Kendi Şehrinizde <br />
                <span className="text-brand-green">Fenetre Bayisi</span> Olun
              </h2>

              <p className="text-white/70 leading-relaxed mb-8">
                Fabrikadan direkt tedarik avantajıyla; perde sektöründe güçlü, tanınan bir markayı kendi bölgenizde taşıyın. Teknik eğitimden satış desteğine kadar tüm altyapı Fenetre Systems tarafından karşılanır.
              </p>

              <ul className="space-y-3 mb-8">
                {advantages.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                    <div className="w-5 h-5 rounded-full bg-brand-green/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/905403363873?text=Merhaba,%20bayilik%20başvurusu%20yapmak%20istiyorum.%20Bilgi%20alabilir%20miyim?"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp&apos;tan Başvur
              </a>
            </div>

            {/* Right decorative */}
            <div className="relative hidden lg:flex items-center justify-center p-12 bg-brand-dark/50">
              {/* Decorative pleat pattern */}
              <div className="absolute inset-0 opacity-10">
                {Array.from({ length: 20 }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-full"
                    style={{
                      height: '3px',
                      top: `${i * 24}px`,
                      background: `rgba(131,189,129,${0.3 + i * 0.02})`,
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 text-center">
                <div className="text-7xl font-black text-brand-green opacity-20 leading-none mb-4">BAYİ</div>
                <div className="w-32 h-32 rounded-full border-4 border-brand-green/30 flex items-center justify-center mx-auto mb-6">
                  <div className="w-24 h-24 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <svg className="w-12 h-12 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
                <div className="text-white font-bold text-lg mb-2">Türkiye Geneli</div>
                <div className="text-white/60 text-sm">Bayilik ağı genişliyor</div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {['İstanbul', 'Ankara', 'İzmir', 'Bursa'].map(c => (
                    <div key={c} className="bg-white/10 rounded-lg px-3 py-2 text-xs text-white/80 text-center">{c}</div>
                  ))}
                </div>
                <div className="mt-2 text-xs text-brand-green">+ 77 il daha mevcut</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
