import { Link } from 'react-router-dom';
import { handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const HERO_WIDTHS = [640, 1024, 1440, 1920];
const HERO_SIZES = '100vw';

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[85vh] flex items-end overflow-hidden group">
      {/* Fallback image */}
      <img
        src="https://images.unsplash.com/photo-1516826957135-700dedea698c?w=1920&q=90"
        srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1516826957135-700dedea698c?w=1920&q=90', HERO_WIDTHS)}
        sizes={HERO_SIZES}
        alt="KELI JEANS hero"
        onError={handleImageError}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Video overlay */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1516826957135-700dedea698c?w=1920&q=90"
        className="absolute inset-0 w-full h-full object-cover object-center"
      >
        <source src="https://player.vimeo.com/external/498363765.sd.mp4?s=d01cbedad0a3caab3d072b226cd668bc70da15de&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
      </video>

      {/* Gradient overlay — heavier at bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10 group-hover:from-black/75 transition-colors duration-[2000ms]" />

      {/* Bottom-left editorial layout */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-16 md:pb-28">
        <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/60 mb-6">
          Keli Jeans — Kolekcija 2026
        </p>
        <h1 className="font-heading text-5xl md:text-[6rem] lg:text-[8rem] font-bold text-white uppercase tracking-tighter leading-[0.82] mb-8">
          MODERNI<br />KLASICI
        </h1>
        <p className="text-xs md:text-sm text-white/70 mb-12 max-w-sm font-light tracking-[0.3em] uppercase leading-relaxed">
          Bezvremski komadi za savremenog muškarca.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 sm:gap-10 items-start">
          <Link
            to="/shop"
            className="bg-white text-[#0F0F10] px-14 py-5 uppercase tracking-[0.25em] font-bold text-xs hover:bg-[#E5E5E5] transition-colors duration-300"
          >
            Nova Kolekcija
          </Link>
          <Link
            to="/shop"
            className="text-white text-xs font-bold uppercase tracking-[0.2em] border-b border-white/40 pb-0.5 hover:border-white hover:text-white/80 transition-colors duration-300 self-center"
          >
            Istraži Sve
          </Link>
        </div>
      </div>
    </section>
  );
}
