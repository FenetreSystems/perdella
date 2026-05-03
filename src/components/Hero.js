export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-brand-bg pleat-pattern overflow-hidden pt-20"
      aria-label="Hero Bölümü"
    >
      {/* Decorative corner geometry */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-brand-green-pale to-transparent opacity-60 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" aria-hidden="true" />

      {/* Floating accent shapes */}
      <div className="absolute top-32 right-8 w-3 h-3 rounded-full bg-brand-green opacity-50" aria-hidden="true" />
      <div className="absolute top-48 right-16 w-2 h-2 rounded-full bg-brand-dark opacity-30" aria-hidden="true" />
      <div className="absolute bottom-32 left-12 w-4 h-4 rounded-full bg-brand-green opacity-20" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 w-full py-16 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT — Content */}
          <div className="relative z-10 order-2 lg:order-1">
            {/* Label */}
            <div className="section-label">
              <svg className="w-3.5 h-3.5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Fenetre Systems — Türkiye Üretimi
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-text leading-[1.08] tracking-tight mb-6">
              <span className="text-brand-green">Cam Balkon</span>
              <br />
              <span>Plise Perde&apos;de</span>
              <br />
              <span className="gradient-text">Yeni Standart</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-brand-text2 leading-relaxed mb-8 max-w-lg">
              Katmanlı kumaş teknolojisi, hassas alüminyum profil sistemleri ve alanında uzman montaj hizmetiyle; Türkiye&apos;nin 81 iline ve{' '}
              <strong className="text-brand-dark">Avrupa&apos;nın 30+ ülkesine</strong>{' '}
              adrese teslim özel ölçü perde çözümleri sunuyoruz.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="https://wa.me/905403363873?text=Merhaba,%20cam%20balkon%20plise%20perde%20için%20ücretsiz%20keşif%20randevusu%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp pulse-green"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Ücretsiz Ölçü Al
              </a>
              <a href="#urunler" className="btn-secondary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Ürünleri İncele
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-brand-text2">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                2 Yıl Garanti
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Avrupa Standardı
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Montaj Dahil
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                  <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3z" />
                  <path d="M14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                </svg>
                Kapıya Teslimat
              </div>
            </div>
          </div>

          {/* RIGHT — SVG Illustration */}
          <div className="relative z-10 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative circle behind illustration */}
              <div className="absolute -inset-8 rounded-full bg-brand-green-pale opacity-50" aria-hidden="true" />

              <svg
                viewBox="0 0 460 540"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative w-64 sm:w-80 md:w-96 lg:w-[420px] drop-shadow-2xl"
                aria-label="Cam balkon plise perde illüstrasyonu"
              >
                <defs>
                  <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dceef8" />
                    <stop offset="100%" stopColor="#eef6ed" />
                  </linearGradient>
                  <linearGradient id="blindGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a8d4a6" />
                    <stop offset="100%" stopColor="#72ac70" />
                  </linearGradient>
                  <linearGradient id="frameGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#5a6b7a" />
                    <stop offset="100%" stopColor="#404e5e" />
                  </linearGradient>
                  <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.15" />
                  </filter>
                </defs>

                {/* Window outer frame */}
                <rect x="20" y="20" width="420" height="500" rx="8" fill="url(#frameGrad)" filter="url(#shadow)" />

                {/* Glass area - sky */}
                <rect x="32" y="32" width="396" height="476" rx="5" fill="url(#skyBg)" />

                {/* Outside scene - buildings */}
                <rect x="32" y="280" width="396" height="228" fill="#d4e8d2" rx="0 0 5 5" />
                <rect x="60" y="210" width="55" height="270" fill="#b8cdb6" rx="3 3 0 0" />
                <rect x="130" y="175" width="70" height="305" fill="#acc4aa" rx="3 3 0 0" />
                <rect x="220" y="230" width="45" height="250" fill="#b4c9b2" rx="3 3 0 0" />
                <rect x="285" y="155" width="80" height="325" fill="#a8c0a6" rx="3 3 0 0" />
                <rect x="380" y="195" width="48" height="285" fill="#b0c5ae" rx="3 3 0 0" />
                {/* Building windows */}
                {[80, 100, 120, 150, 170, 190, 300, 320, 340].map((x, i) => (
                  <rect key={i} x={x} y={i % 2 === 0 ? 240 : 260} width="12" height="10" fill="#dceef8" rx="1" opacity="0.8" />
                ))}

                {/* Center divider */}
                <rect x="226" y="32" width="8" height="476" fill="url(#frameGrad)" />

                {/* TOP RAIL */}
                <rect x="32" y="32" width="396" height="22" fill="url(#frameGrad)" rx="5 5 0 0" />

                {/* PLEATED BLIND — 24 pleats */}
                {Array.from({ length: 24 }, (_, i) => {
                  const y = 54 + i * 13
                  const isLight = i % 2 === 0
                  return (
                    <g key={i}>
                      <rect
                        x="32"
                        y={y}
                        width="396"
                        height="7"
                        fill={isLight ? '#95c993' : '#83bd81'}
                      />
                      <rect
                        x="32"
                        y={y + 7}
                        width="396"
                        height="6"
                        fill={isLight ? '#7aaf78' : '#6ea66c'}
                      />
                      <line
                        x1="32"
                        y1={y + 13}
                        x2="428"
                        y2={y + 13}
                        stroke="rgba(64,78,94,0.12)"
                        strokeWidth="1"
                      />
                    </g>
                  )
                })}

                {/* BOTTOM RAIL */}
                <rect x="32" y="366" width="396" height="18" fill="url(#frameGrad)" />

                {/* Cord guides */}
                <circle cx="160" cy="375" r="4" fill="#5a6b7a" />
                <circle cx="300" cy="375" r="4" fill="#5a6b7a" />
                <line x1="160" y1="379" x2="160" y2="410" stroke="#5a6b7a" strokeWidth="2" strokeDasharray="3 2" />
                <line x1="300" y1="379" x2="300" y2="410" stroke="#5a6b7a" strokeWidth="2" strokeDasharray="3 2" />
                <rect x="148" y="408" width="24" height="8" rx="4" fill="#5a6b7a" />
                <rect x="288" y="408" width="24" height="8" rx="4" fill="#5a6b7a" />

                {/* Railing */}
                <rect x="20" y="500" width="420" height="10" fill="url(#frameGrad)" rx="2" />
                {[55, 100, 150, 200, 250, 300, 350, 400].map((x) => (
                  <rect key={x} x={x} y="472" width="5" height="38" fill="url(#frameGrad)" rx="2" />
                ))}
                <rect x="20" y="470" width="420" height="6" fill="url(#frameGrad)" rx="2" />

                {/* Brand badge */}
                <rect x="300" y="52" width="116" height="36" rx="6" fill="white" opacity="0.9" />
                <text x="312" y="66" fontSize="8" fill="#404e5e" fontWeight="700" letterSpacing="1">FENETRE</text>
                <text x="312" y="78" fontSize="7" fill="#83bd81" fontWeight="600" letterSpacing="0.5">SYSTEMS</text>
                <rect x="300" y="52" width="3" height="36" fill="#83bd81" rx="1.5 0 0 1.5" />
              </svg>

              {/* Floating info card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-3.5 border border-brand-border max-w-[160px]">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-7 h-7 rounded-lg bg-brand-green-pale flex items-center justify-center">
                    <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-brand-text">50.000+</div>
                    <div className="text-[10px] text-brand-text2">Uygulama</div>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-[10px] text-brand-text2 ml-1">4.9</span>
                </div>
              </div>

              {/* Delivery badge */}
              <div className="absolute -top-4 -right-4 bg-brand-dark text-white rounded-xl shadow-xl p-3 text-center">
                <div className="text-lg font-extrabold text-brand-green">4-10</div>
                <div className="text-[9px] font-medium leading-tight">gün Avrupa<br/>teslimat</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
