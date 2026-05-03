export default function FinalCTA() {
  return (
    <section id="iletisim" className="section-py relative overflow-hidden" aria-labelledby="cta-heading">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #404e5e 0%, #2e3a47 50%, #1e2b38 100%)',
        }}
      />

      {/* Pleat pattern overlay */}
      <div
        className="absolute inset-0 opacity-8"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 18px, rgba(131,189,129,0.15) 18px, rgba(131,189,129,0.15) 19px)',
        }}
        aria-hidden="true"
      />

      {/* Green accent circle */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-green opacity-5" aria-hidden="true" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brand-green opacity-5" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">

        {/* Label */}
        <div className="inline-flex items-center gap-2 bg-brand-green/20 text-brand-green text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8 border border-brand-green/30">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
          Hemen Başlayın
        </div>

        <h2 id="cta-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
          <a href="/" className="hover:text-brand-green transition-colors">Cam Balkon Plise Perde</a>&apos;nizi
          <br />
          <span className="text-brand-green">Bugün Tasarlayın</span>
        </h2>

        <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Ücretsiz keşif randevusu alın ya da ölçülerinizi WhatsApp&apos;tan gönderin. Uzmanımız 24 saat içinde size dönüş yapar; fiyatlandırma ve renk danışmanlığı dahildir.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20cam%20balkon%20plise%20perde%20için%20teklif%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base py-4 px-8 pulse-green"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            WhatsApp ile Teklif Al
          </a>
          <a
            href="tel:+905403363873"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-bold text-base text-white border-2 border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            +90 540 336 3873
          </a>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/50">
          {[
            { icon: '✅', text: 'Ücretsiz Keşif' },
            { icon: '🚀', text: '7–10 Gün Üretim' },
            { icon: '🛡️', text: '2 Yıl Garanti' },
            { icon: '🌍', text: 'Avrupa\'ya Teslimat' },
            { icon: '🔧', text: 'Montaj Dahil (TR)' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        {/* Internal links */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <p className="text-sm text-white/40 leading-relaxed">
            <a href="/" className="text-white/60 hover:text-brand-green transition-colors underline underline-offset-2">Akordeon cam balkon perdesi</a>
            {' · '}
            <a href="/" className="text-white/60 hover:text-brand-green transition-colors underline underline-offset-2">Özel ölçü plise perde</a>
            {' · '}
            <a href="/" className="text-white/60 hover:text-brand-green transition-colors underline underline-offset-2">Güneşlik cam balkon perdesi</a>
            {' · '}
            <a href="/" className="text-white/60 hover:text-brand-green transition-colors underline underline-offset-2">Balkon güneşlik sistemi</a>
          </p>
        </div>

      </div>
    </section>
  )
}
