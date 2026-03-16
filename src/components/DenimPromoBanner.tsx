import { Link } from 'react-router-dom';
import { handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const BANNER_WIDTHS = [640, 1024, 1440, 1920];
const BANNER_SIZES = '100vw';

export function DenimPromoBanner() {
  return (
    <section className="relative w-full py-28 md:py-40 flex items-center justify-center overflow-hidden group">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=1600&q=80"
          srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=1600&q=80', BANNER_WIDTHS)}
          sizes={BANNER_SIZES}
          alt="Denim texture and jeans"
          loading="lazy"
          onError={handleImageError}
          className="w-full h-full object-cover transition-transform duration-[6000ms] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-black/45 group-hover:bg-black/52 transition-colors duration-[2000ms]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/60 mb-6">
          Signature Kolekcija
        </p>
        <h3 className="font-heading font-bold text-4xl md:text-5xl lg:text-[5rem] text-white uppercase tracking-tighter mb-10 leading-[0.88]">
          Premium<br />Materijali.<br />Bezvremski<br />Dizajn.
        </h3>
        <Link
          to="/shop"
          className="text-white text-[10px] font-bold uppercase tracking-[0.3em] border-b border-white/50 pb-0.5 hover:text-white/70 hover:border-white/30 transition-colors duration-300"
        >
          Istraži Kolekciju
        </Link>
      </div>
    </section>
  );
}
