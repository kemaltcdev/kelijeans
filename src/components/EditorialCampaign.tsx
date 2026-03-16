import { Link } from 'react-router-dom';
import { handleImageError } from '../utils/imageFallback';

export function EditorialCampaign() {
  return (
    <section className="w-full relative min-h-[90vh] flex items-end bg-[#0F0F10] overflow-hidden group">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1489987707023-afc827081fac?w=1600&q=80"
        alt="Male model wearing denim"
        loading="lazy"
        onError={handleImageError}
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[6000ms] group-hover:scale-[1.04]"
      />

      {/* Layered gradient — stronger at bottom for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10 group-hover:from-black/85 transition-colors duration-[2000ms]" />

      {/* Bottom-left editorial content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-16 md:pb-28">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/60 mb-6">
          Keli Jeans — Dizajn
        </p>
        <h2 className="font-heading text-6xl md:text-[7rem] lg:text-[8.5rem] uppercase tracking-tighter text-white font-bold mb-8 leading-[0.82]">
          DEFINIŠI<br />VLASTITI<br />STIL
        </h2>
        <p className="text-[10px] md:text-xs text-white/60 font-light tracking-[0.25em] uppercase mb-12 max-w-sm leading-relaxed">
          Moderni krojevi za svakodnevno samopouzdanje.
        </p>
        <Link
          to="/shop"
          className="bg-white text-[#0F0F10] px-14 py-5 uppercase tracking-[0.25em] font-bold text-[10px] hover:bg-[#E5E5E5] transition-colors duration-300 inline-block"
        >
          Kupi Farmerke
        </Link>
      </div>

    </section>
  );
}
