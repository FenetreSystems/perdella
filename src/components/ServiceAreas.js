export default function ServiceAreas() {
  const turkeyRegions = [
    { region: 'Marmara', cities: ['İstanbul', 'Bursa', 'Kocaeli', 'Sakarya', 'Tekirdağ', 'Edirne'] },
    { region: 'Ege', cities: ['İzmir', 'Muğla', 'Manisa', 'Aydın', 'Denizli', 'Uşak'] },
    { region: 'Akdeniz', cities: ['Antalya', 'Adana', 'Mersin', 'Hatay', 'Isparta', 'Burdur'] },
    { region: 'İç Anadolu', cities: ['Ankara', 'Konya', 'Kayseri', 'Eskişehir', 'Sivas', 'Aksaray'] },
    { region: 'Karadeniz', cities: ['Trabzon', 'Samsun', 'Zonguldak', 'Ordu', 'Giresun', 'Kastamonu'] },
    { region: 'Doğu & G.Doğu', cities: ['Gaziantep', 'Şanlıurfa', 'Diyarbakır', 'Malatya', 'Erzurum', 'Van'] },
  ]

  const europeCountries = [
    { flag: '🇩🇪', name: 'Almanya', days: '4–6 gün', note: 'En yoğun bölge' },
    { flag: '🇳🇱', name: 'Hollanda', days: '5–7 gün', note: 'Amsterdam dahil' },
    { flag: '🇧🇪', name: 'Belçika', days: '5–7 gün', note: 'Brüksel bölgesi' },
    { flag: '🇫🇷', name: 'Fransa', days: '6–8 gün', note: 'Paris dahil' },
    { flag: '🇦🇹', name: 'Avusturya', days: '5–7 gün', note: 'Viyana bölgesi' },
    { flag: '🇨🇭', name: 'İsviçre', days: '5–7 gün', note: 'Zürih & Cenevre' },
    { flag: '🇬🇧', name: 'İngiltere', days: '6–9 gün', note: 'Londra dahil' },
    { flag: '🇮🇹', name: 'İtalya', days: '5–8 gün', note: 'Kuzey İtalya önce' },
    { flag: '🇪🇸', name: 'İspanya', days: '7–10 gün', note: 'Madrid & Barselona' },
    { flag: '🇸🇪', name: 'İsveç', days: '7–9 gün', note: 'Stokholm dahil' },
    { flag: '🇳🇴', name: 'Norveç', days: '7–10 gün', note: 'Oslo bölgesi' },
    { flag: '🇩🇰', name: 'Danimarka', days: '6–8 gün', note: 'Kopenhag dahil' },
    { flag: '🇵🇱', name: 'Polonya', days: '6–8 gün', note: 'Varşova dahil' },
    { flag: '🇨🇿', name: 'Çek Cumhuriyeti', days: '6–8 gün', note: 'Prag dahil' },
    { flag: '🇷🇴', name: 'Romanya', days: '4–6 gün', note: 'Bükreş dahil' },
    { flag: '🇧🇬', name: 'Bulgaristan', days: '3–5 gün', note: 'Sofya dahil' },
    { flag: '🇬🇷', name: 'Yunanistan', days: '3–5 gün', note: 'Atina & Selanik' },
    { flag: '🇵🇹', name: 'Portekiz', days: '8–10 gün', note: 'Lizbon dahil' },
  ]

  return (
    <section id="hizmet-bolgeleri" className="section-py bg-white" aria-labelledby="service-heading">
      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-14">
          <div className="section-label mx-auto w-fit">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Hizmet Bölgeleri
          </div>
          <h2 id="service-heading" className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">
            Türkiye&apos;den Üretim <span className="text-brand-green">Avrupa&apos;ya Teslimat</span>
          </h2>
          <p className="text-brand-text2 max-w-2xl mx-auto">
            Gebze&apos;deki üretim tesisimizden Türkiye&apos;nin 81 iline montajlı teslimat, Avrupa&apos;nın 30+ ülkesine ise <strong>4–10 iş gününde</strong> kapıya teslimat gerçekleştiriyoruz.
          </p>
        </div>

        {/* Tab-style layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10">

          {/* Turkey */}
          <div className="bg-brand-bg border border-brand-border rounded-2xl overflow-hidden">
            <div className="bg-brand-dark p-5 flex items-center gap-3">
              <div className="text-3xl">🇹🇷</div>
              <div>
                <div className="text-white font-bold text-lg">Türkiye Geneli</div>
                <div className="text-brand-green text-sm">81 İl — Montaj Dahil</div>
              </div>
              <div className="ml-auto bg-brand-green text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Montaj Dahil
              </div>
            </div>

            <div className="p-5 space-y-4">
              {turkeyRegions.map((r) => (
                <div key={r.region}>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-text2 mb-2">{r.region} Bölgesi</div>
                  <div className="flex flex-wrap gap-1.5">
                    {r.cities.map((city) => (
                      <span key={city} className="bg-white border border-brand-border text-brand-text text-xs px-2.5 py-1 rounded-lg">
                        {city}
                      </span>
                    ))}
                    <span className="text-xs text-brand-text2 px-2 py-1">+daha fazlası</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-5 pb-5">
              <div className="bg-white rounded-xl p-4 border border-brand-border flex items-start gap-3">
                <svg className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <p className="text-xs text-brand-text2">
                  İstanbul, Ankara ve İzmir için <strong>aynı hafta randevu</strong> imkânı. Diğer iller için maksimum 5 iş günü. Demonte teslimat talep edebilirsiniz.
                </p>
              </div>
            </div>
          </div>

          {/* Europe */}
          <div className="bg-brand-bg border border-brand-border rounded-2xl overflow-hidden">
            <div className="bg-brand-dark p-5 flex items-center gap-3">
              <div className="text-3xl">🇪🇺</div>
              <div>
                <div className="text-white font-bold text-lg">Avrupa Teslimat</div>
                <div className="text-brand-green text-sm">30+ Ülke — 4–10 İş Günü</div>
              </div>
              <div className="ml-auto bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Kapıya Teslim
              </div>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-2 gap-2">
                {europeCountries.map((c) => (
                  <div key={c.name} className="bg-white rounded-xl p-3 border border-brand-border flex items-center gap-2 hover:border-brand-green transition-colors">
                    <span className="text-xl">{c.flag}</span>
                    <div className="min-w-0">
                      <div className="font-semibold text-brand-text text-xs truncate">{c.name}</div>
                      <div className="text-brand-green text-[10px] font-medium">{c.days}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 pb-5">
              <div className="bg-white rounded-xl p-4 border border-brand-border flex items-start gap-3">
                <svg className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                  <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3z" />
                  <path d="M14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                </svg>
                <p className="text-xs text-brand-text2">
                  Tüm Avrupa sevkiyatları <strong>DHL / UPS Express</strong> ile gerçekleştirilir. Kargo takip numarası ürün elinize ulaşmadan önce bildirilir.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            {
              title: 'Avrupa Garantisi',
              body: 'Avrupa\'ya gönderilen tüm ürünler Türkiye\'den kargolansa da Avrupa standartlarına uygunluk belgesiyle gönderilir. İçerik listesi ve montaj kılavuzu 3 dilde hazırlanır.',
              icon: '🛡️',
            },
            {
              title: 'Gümrüksüz Teslimat',
              body: 'AB üyesi ülkelere yapılan gönderilerde her ürün için gerekli gümrük belgesi Fenetre Systems tarafından hazırlanır. Müşteri herhangi bir ek ücret ödemez.',
              icon: '✅',
            },
            {
              title: 'Çok Dilli Destek',
              body: 'Türkçe ve Almanca destek hattımız, Avrupa\'daki müşterilerimize ürün kurulumundan sonra da eşlik eder. WhatsApp üzerinden canlı bağlantı kurulabilir.',
              icon: '💬',
            },
          ].map((item, i) => (
            <div key={i} className="bg-brand-dark text-white rounded-2xl p-6">
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="font-bold mb-2 text-brand-green">{item.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
