import { useEffect, useRef } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';

export function NotFoundPage() {
  usePageMeta('Stranica Nije Pronađena', 'Stranica koju tražite ne postoji na KELI JEANS.');

  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-redirect after 10s — clean up on unmount
  useEffect(() => {
    timerRef.current = setTimeout(() => navigate('/'), 10000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [navigate]);

  const quickLinks = [
    { label: 'Početna',          to: '/' },
    { label: 'Shop',             to: '/shop' },
    { label: 'Novo u ponudi',    to: '/shop/novo' },
    { label: 'Farmerke',         to: '/shop/farmerke' },
    { label: 'O Brendu',         to: '/about' },
    { label: 'Kontakt',          to: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1 flex flex-col">

        {/* ── HERO ── */}
        <section className="flex-1 flex items-center border-b border-[#E5E5E5] py-20 md:py-0">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center min-h-[60vh]">

              {/* Left — big 404 */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-6">
                  Greška 404
                </p>
                {/* Giant editorial number */}
                <div className="relative mb-8 select-none">
                  <span className="font-heading text-[160px] md:text-[220px] font-bold text-[#F0F0F0] leading-none block tracking-tighter">
                    404
                  </span>
                  <div className="absolute inset-0 flex items-center">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.88] pl-2">
                      STRANICA<br />NIJE<br />PRONAĐENA
                    </h1>
                  </div>
                </div>

                <p className="text-base text-[#7A7A7A] font-light leading-relaxed max-w-sm mb-10">
                  Stranica koju tražite ne postoji ili je premještena.
                  Provjerite URL ili se vratite na početnu stranicu.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-3 bg-[#0F0F10] text-white px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors duration-300"
                  >
                    Početna stranica
                    <ArrowRightIcon className="h-4 w-4" strokeWidth={2} />
                  </Link>
                  <Link
                    to="/shop"
                    className="inline-flex items-center justify-center gap-3 border border-[#E5E5E5] text-[#0F0F10] px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:border-[#0F0F10] hover:bg-[#F5F5F5] transition-colors duration-300"
                  >
                    Idi u Shop
                  </Link>
                </div>

                {/* Auto-redirect notice */}
                <p className="mt-8 text-xs text-[#C0C0C0] font-light tracking-wide">
                  Automatski preusmjeravanje za 10 sekundi...
                </p>
              </div>

              {/* Right — quick links */}
              <div className="lg:col-span-7 lg:border-l border-[#E5E5E5] lg:pl-24">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-8">
                  Možda tražite
                </p>
                <div className="flex flex-col border-t border-[#E5E5E5]">
                  {quickLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="flex items-center justify-between py-5 border-b border-[#E5E5E5] group hover:pl-2 transition-all duration-200"
                    >
                      <span className="text-base font-light text-[#0F0F10] group-hover:text-[#7A7A7A] transition-colors duration-200">
                        {link.label}
                      </span>
                      <ArrowRightIcon
                        className="h-4 w-4 text-[#C0C0C0] group-hover:text-[#0F0F10] group-hover:translate-x-1 transition-all duration-200"
                        strokeWidth={1.5}
                      />
                    </Link>
                  ))}
                </div>

                {/* Search nudge */}
                <div className="mt-10 flex items-center gap-4">
                  <p className="text-sm text-[#7A7A7A] font-light">
                    Niste pronašli šta tražite?
                  </p>
                  <Link
                    to="/search"
                    className="text-sm font-bold text-[#0F0F10] underline underline-offset-4 hover:text-[#7A7A7A] transition-colors"
                  >
                    Pretražite sajt →
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
