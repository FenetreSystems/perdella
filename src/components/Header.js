'use client'
import { useState, useEffect } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'Ürünler', href: '#urunler' },
    { label: 'Hakkımızda', href: '#marka-degeri' },
    { label: 'Nasıl Çalışır?', href: '#surec' },
    { label: 'Hizmet Bölgeleri', href: '#hizmet-bolgeleri' },
    { label: 'SSS', href: '#sss' },
    { label: 'İletişim', href: '#iletisim' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/97 backdrop-blur-md shadow-sm border-b border-brand-border'
          : 'bg-white/80 backdrop-blur-sm border-b border-brand-border/40 shadow-sm'
      }`}
    >
      {/* Top info bar */}
      <div className="bg-brand-dark text-white text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="tel:+905403363873" className="flex items-center gap-1.5 hover:text-brand-green transition-colors">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              +90 540 336 3873
            </a>
            <a href="mailto:info@fenetresystems.com" className="flex items-center gap-1.5 hover:text-brand-green transition-colors">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              info@fenetresystems.com
            </a>
          </div>
          <div className="flex items-center gap-1 text-brand-green font-medium">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Gebze / Kocaeli — Türkiye &amp; Avrupa Teslimat
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group" aria-label="Perdella Ana Sayfa">
          <div className="w-9 h-9 rounded-lg bg-brand-dark flex items-center justify-center group-hover:bg-brand-green transition-colors duration-300">
            <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="2" width="26" height="3" rx="1.5" fill="white"/>
              {[0,1,2,3,4,5,6,7].map(i => (
                <g key={i}>
                  <rect x="3" y={6 + i * 3.2} width="26" height="1.6" rx="0.8" fill="white" opacity={1 - i * 0.08}/>
                  <rect x="3" y={7.6 + i * 3.2} width="26" height="1.6" rx="0.8" fill="white" opacity={0.65 - i * 0.06}/>
                </g>
              ))}
              <rect x="3" y="31" width="26" height="2" rx="1" fill="white"/>
            </svg>
          </div>
          <div>
            <div className="text-brand-dark font-bold text-lg leading-none tracking-tight">perdella</div>
            <div className="text-brand-text2 text-[9px] font-medium tracking-widest uppercase leading-none">by Fenetre Systems</div>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-brand-text hover:text-brand-green transition-colors rounded-md hover:bg-brand-green-pale"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href="tel:+905403363873"
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-brand-dark border border-brand-border rounded-lg hover:bg-brand-bg2 transition-colors"
          >
            <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Ara
          </a>
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20cam%20balkon%20plise%20perde%20hakkında%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm py-2 px-4"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            WhatsApp
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(prev => !prev)}
          className="lg:hidden p-2 rounded-lg hover:bg-brand-bg2 transition-colors"
          aria-label="Menüyü Aç/Kapat"
          aria-expanded={menuOpen}
        >
          <svg className="w-6 h-6 text-brand-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`lg:hidden bg-white border-t border-brand-border shadow-lg ${menuOpen ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-5 py-3 text-sm font-medium text-brand-text hover:bg-brand-bg2 hover:text-brand-green transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-2 px-4 py-3 border-t border-brand-border">
            <a href="tel:+905403363873" className="flex-1 text-center py-2.5 text-sm font-semibold text-brand-dark border border-brand-border rounded-lg hover:bg-brand-bg2 transition-colors">
              Ara
            </a>
            <a
              href="https://wa.me/905403363873?text=Merhaba,%20cam%20balkon%20plise%20perde%20hakkında%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2.5 text-sm font-semibold bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
    </header>
  )
}
