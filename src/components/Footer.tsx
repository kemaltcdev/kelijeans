import { Link } from 'react-router-dom';
import { handleLogoError } from '../utils/imageFallback';

export function Footer() {
  return (
    <footer className="bg-[#0F0F10] text-white">

      {/* ── MAIN GRID ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-24 md:pt-32 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-y-14 gap-x-8 md:gap-x-0 mb-20 md:mb-28">

          {/* Brand column — desktop only */}
          <div className="hidden md:flex md:col-span-4 flex-col pr-16">
            <Link to="/" aria-label="KELI JEANS – Početna" className="mb-8 inline-block">
              <img
                src="/assets/kelilogo.png"
                alt="KELI JEANS"
                loading="lazy"
                onError={handleLogoError}
                className="h-8 w-auto object-contain brightness-0 invert opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </Link>
            <p className="text-[13px] text-white/60 font-light leading-relaxed mb-8 max-w-[280px]">
              Moderan denim izgrađen na više od 30 godina porodične tradicije. Kvalitet prije svega.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-4">
              {[
                { label: 'Instagram', path: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z' },
                { label: 'Facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                { label: 'TikTok', path: 'M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div className="md:col-span-2">
            <h4 className="font-heading font-bold uppercase tracking-[0.2em] text-xs mb-7 text-white/90">
              Kupuj
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'Novo', to: '/shop/novo' },
                { label: 'Farmerke', to: '/shop/farmerke' },
                { label: 'Majice', to: '/shop/majice' },
                { label: 'Pantole', to: '/shop/pantole' },
                { label: 'Dodaci', to: '/shop/dodaci' },
                { label: 'Sniženje', to: '/shop/snizenje', accent: true },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className={`text-xs font-light tracking-wide transition-colors duration-200 ${
                      link.accent
                        ? 'text-[#D90429] hover:text-[#ff1a3a]'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div className="md:col-span-2">
            <h4 className="font-heading font-bold uppercase tracking-[0.2em] text-xs mb-7 text-white/90">
              Pomoć
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'Kontakt', to: '/contact' },
                { label: 'Dostava & Povrati', to: '/delivery-returns' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Vodič za Veličine', to: '/size-guide' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/60 hover:text-white transition-colors duration-200 text-xs font-light tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="font-heading font-bold uppercase tracking-[0.2em] text-xs mb-7 text-white/90">
              Kompanija
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'O Nama', to: '/about' },
                { label: 'Naš Nalog', to: '/login' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/60 hover:text-white transition-colors duration-200 text-xs font-light tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h4 className="font-heading font-bold uppercase tracking-[0.2em] text-xs mb-7 text-white/90">
              Pravno
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-white/60 hover:text-white transition-colors duration-200 text-xs font-light tracking-wide"
                >
                  Politika Privatnosti
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-white/60 hover:text-white transition-colors duration-200 text-xs font-light tracking-wide"
                >
                  Uslovi Korištenja
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Mobile logo */}
          <div className="md:hidden">
            <Link to="/" aria-label="KELI JEANS – Početna">
              <img
                src="/assets/kelilogo.png"
                alt="KELI JEANS"
                loading="lazy"
                onError={handleLogoError}
                className="h-6 w-auto object-contain brightness-0 invert opacity-50"
              />
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-white/40 text-[10px] uppercase font-light tracking-[0.15em] order-2 md:order-1">
            &copy; 2026 KELI JEANS. Sva prava zadržana.
          </p>

          {/* Mobile social */}
          <div className="flex items-center gap-4 md:hidden order-1">
            {[
              { label: 'Instagram', path: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z' },
              { label: 'Facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
              { label: 'TikTok', path: 'M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5' },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all duration-300"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>

          {/* Payment badge (desktop) */}
          <p className="text-white/40 text-[10px] uppercase font-light tracking-[0.15em] order-3 md:order-2">
            Plaćanje pouzećem
          </p>
        </div>

      </div>
    </footer>
  );
}
