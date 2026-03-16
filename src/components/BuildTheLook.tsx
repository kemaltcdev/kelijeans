import { Link } from 'react-router-dom';
import { handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const EDITORIAL_WIDTHS = [400, 800, 1200];
const EDITORIAL_SIZES = '(max-width: 1024px) 100vw, 50vw';
const THUMB_WIDTHS = [80, 160, 240];
const THUMB_SIZES = '80px';

const lookItems = [
  {
    id: 1,
    name: 'Opuštene Farmerke',
    price: '99.00 KM',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80'
  },
  {
    id: 2,
    name: 'Oversize Majica',
    price: '45.00 KM',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'
  },
  {
    id: 3,
    name: 'Klasični Kožni Kaiš',
    price: '35.00 KM',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&q=80'
  }
];

export function BuildTheLook() {
  return (
    <section className="py-24 lg:py-36 bg-[#F5F5F5]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

          {/* Large Editorial Image */}
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-[3/4] w-full bg-[#E5E5E5] overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?w=1200&q=80"
                srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?w=1200&q=80', EDITORIAL_WIDTHS)}
                sizes={EDITORIAL_SIZES}
                alt="Male model wearing complete outfit"
                loading="lazy"
                onError={handleImageError}
                className="w-full h-full object-cover transition-transform duration-[2500ms] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-10">
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-white/60 mb-3">
                  Kompletni Look
                </p>
                <h2 className="font-heading text-4xl md:text-6xl uppercase tracking-tighter text-white font-bold leading-[0.88]">
                  Završi<br />Izgled
                </h2>
              </div>
            </div>
          </div>

          {/* Products List */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#7A7A7A] mb-3 hidden lg:block">
              Upotpuni Izgled
            </p>
            <h3 className="font-heading text-2xl md:text-3xl uppercase tracking-tighter mb-12 text-[#0F0F10] hidden lg:block font-bold leading-tight">
              Odabrani Komadi
            </h3>

            <div className="flex flex-col divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
              {lookItems.map((item) => (
                <Link
                  to={`/product/${item.id}`}
                  key={item.id}
                  className="group flex items-center justify-between py-8 transition-colors"
                >
                  <div className="flex items-center gap-7">
                    <div className="w-16 md:w-20 aspect-[3/4] bg-white flex-shrink-0 overflow-hidden border border-[#E5E5E5]">
                      <img
                        src={item.image}
                        srcSet={unsplashSrcSet(item.image, THUMB_WIDTHS)}
                        sizes={THUMB_SIZES}
                        alt={item.name}
                        loading="lazy"
                        onError={handleImageError}
                        className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h4 className="text-sm font-bold text-[#0F0F10] uppercase tracking-[0.15em] relative">
                        <span className="relative group-hover:text-[#7A7A7A] transition-colors duration-300">{item.name}</span>
                      </h4>
                      <p className="text-xs text-[#7A7A7A] font-light tracking-wide">
                        {item.price}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#737373] group-hover:text-[#0F0F10] transition-colors duration-300">
                    →
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-12">
              <Link
                to="/cart"
                className="w-full bg-[#0F0F10] text-white py-5 uppercase tracking-[0.25em] font-bold text-xs hover:bg-[#1A1A1D] transition-colors duration-300 text-center block"
              >
                Dodaj Sve u Korpu
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
