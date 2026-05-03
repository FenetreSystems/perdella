export default function Materials() {
  const fabrics = [
    {
      name: 'Tül Kumaş',
      code: 'TL-Series',
      light: '%65–80',
      uv: '%40',
      desc: 'İnce polyester doku, doğal ışığı maksimum geçirir. Mekan ferah kalır, mahremiyet korunur. Oturma odası ve yaşam alanları için birebir.',
      color: '#e8f4e7',
      border: '#a8d4a6',
    },
    {
      name: 'Güneşlik Kumaş',
      code: 'SN-Series',
      light: '%30–50',
      uv: '%78',
      desc: 'Solar screen örgü yapısı sayesinde güneş radyasyonunun büyük bölümünü yansıtır. Isı birikmesini engeller, klima yükünü azaltır.',
      color: '#fff8e7',
      border: '#f5d87a',
    },
    {
      name: 'Yarı Karartma',
      code: 'DM-Series',
      light: '%5–15',
      uv: '%90',
      desc: 'Gün boyunca yeterli mahremiyet, geceleri tam karanlık isteyen yatak odaları için tasarlanmıştır. UV engellemesi çok yüksektir.',
      color: '#f0eef8',
      border: '#b0a0d8',
    },
    {
      name: 'Tam Karartma',
      code: 'BK-Series',
      light: '%0–2',
      uv: '%99+',
      desc: 'Işığı sıfıra yakın noktaya çeken, üç katmanlı kaplamalı kumaş. Home cinema odaları ve ışık hassasiyeti yüksek alanlar için zorunlu seçim.',
      color: '#e8eaed',
      border: '#78889a',
    },
    {
      name: 'Açık Gözenekli',
      code: 'OW-Series',
      light: '%80–95',
      uv: '%25',
      desc: 'Terasta ve balkon kenarlarında hava sirkülasyonunu korurken böcek filtresi görevi görür. Doğal görünümü bozmaz.',
      color: '#e8f6f4',
      border: '#7ac4be',
    },
  ]

  const profiles = [
    { name: 'Anodize Alüminyum', desc: 'T5 alaşım; pas tutmaz, oksidasyon direnci yüksek, 25+ yıl form korur.' },
    { name: 'PVC Bekleme Kanalı', desc: 'Kumaş kenarını tutan iç kanal; sürtünmesiz ve sessiz hareket sağlar.' },
    { name: 'Çelik Yay Mekanizması', desc: 'Paslanmaz çelik yay; perde ağırlığını dengeler, aşırı gerilimi önler.' },
    { name: 'Kauçuk Dolgu Şerit', desc: 'Profil bağlantı noktalarındaki hava/toz sızıntısını tamamen engeller.' },
  ]

  return (
    <section id="malzeme-kalite" className="section-py bg-brand-bg" aria-labelledby="materials-heading">
      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-14">
          <div className="section-label mx-auto w-fit">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            Malzeme & Kalite
          </div>
          <h2 id="materials-heading" className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">
            İçindekiler Farkı Yaratır
          </h2>
          <p className="text-brand-text2 max-w-2xl mx-auto">
            Ucuz hammadde kısa sürede renk atar, profil çarpılır, mekanizma sıkışır. Fenetre Systems bu nedenle <strong>tedarik zincirini</strong> ilk noktadan kontrol altında tutar.
          </p>
        </div>

        {/* Fabric cards */}
        <div className="mb-14">
          <h3 className="text-xl font-bold text-brand-text mb-6">Kumaş Koleksiyonu</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {fabrics.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl p-5 border-2 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
                style={{ backgroundColor: f.color, borderColor: f.border }}
              >
                {/* Fabric texture preview */}
                <div
                  className="w-full h-16 rounded-xl mb-4 relative overflow-hidden"
                  style={{ backgroundColor: f.border }}
                >
                  {Array.from({ length: 8 }, (_, i) => (
                    <div
                      key={i}
                      className="absolute w-full"
                      style={{
                        height: '4px',
                        top: `${i * 8}px`,
                        backgroundColor: `rgba(255,255,255,${0.3 + i * 0.02})`,
                      }}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-xs font-bold bg-black/20 px-2 py-0.5 rounded-full">{f.code}</span>
                  </div>
                </div>

                <h4 className="font-bold text-brand-dark mb-2 text-sm">{f.name}</h4>
                <p className="text-xs text-brand-text2 leading-relaxed mb-3">{f.desc}</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-text2">Işık geçirgenliği</span>
                    <strong className="text-brand-dark">{f.light}</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-text2">UV bloklama</span>
                    <strong className="text-brand-dark">{f.uv}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile components */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-xl font-bold text-brand-text mb-6">Profil Bileşenleri</h3>
            <div className="space-y-3">
              {profiles.map((p, i) => (
                <div key={i} className="flex gap-4 bg-white rounded-xl p-4 border border-brand-border">
                  <div className="w-10 h-10 rounded-xl bg-brand-dark text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <div className="font-semibold text-brand-text text-sm">{p.name}</div>
                    <div className="text-xs text-brand-text2 mt-0.5">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-brand-text mb-6">Profil Renk Seçenekleri</h3>
            <div className="grid grid-cols-5 gap-3 mb-6">
              {[
                { name: 'Beyaz', color: '#f5f5f5', text: '#333' },
                { name: 'Siyah', color: '#1a1a2e', text: '#fff' },
                { name: 'Altın', color: '#c9a84c', text: '#fff' },
                { name: 'Gümüş', color: '#a8b4be', text: '#fff' },
                { name: 'Kahve', color: '#6b4c36', text: '#fff' },
              ].map((c) => (
                <div key={c.name} className="text-center">
                  <div
                    className="w-full aspect-square rounded-xl border-2 border-brand-border mb-1.5 shadow-sm"
                    style={{ backgroundColor: c.color }}
                  />
                  <span className="text-xs text-brand-text2">{c.name}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-5 border border-brand-border">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-green-pale flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-brand-text text-sm mb-1">Renk Eşleştirme Hizmeti</h4>
                  <p className="text-xs text-brand-text2 leading-relaxed">
                    Cam balkon profilinizin rengiyle mükemmel uyum için RAL renk kataloğundan özel renk üretimi yapılabilir. Minimum sipariş koşulları geçerlidir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
