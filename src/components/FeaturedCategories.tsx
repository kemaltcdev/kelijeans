import { Link } from 'react-router-dom';
import { handleImageError } from '../utils/imageFallback';

const categories = [
  {
    name: 'Farmerke',
    url: '/shop/farmerke',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80'
  },
  {
    name: 'Pantole',
    url: '/shop/pantole',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80'
  },
  {
    name: 'Majice',
    url: '/shop/majice',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'
  },
  {
    name: 'Trenerke',
    url: '/shop/trenerke',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80'
  },
  {
    name: 'Dukserice',
    url: '/shop/dukserice',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80'
  },
  {
    name: 'Džemperi',
    url: '/shop/dzemperi',
    image: 'https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=800&q=80'
  },
  {
    name: 'Kaisevi',
    url: '/shop/dodaci',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80'
  },
  {
    name: 'Šorcevi',
    url: '/shop/sorcevi',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80'
  }
];

export function FeaturedCategories() {
  return (
    <section className="bg-white pt-24 md:pt-32 pb-0">
      {/* Section header */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-10 flex justify-between items-end border-b border-[#0F0F10] pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#7A7A7A] mb-2">
            Kolekcija
          </p>
          <h2 className="font-heading text-2xl md:text-3xl uppercase tracking-tighter text-[#0F0F10] font-bold leading-tight">
            Kupuj po Kategoriji
          </h2>
        </div>
        <Link
          to="/shop"
          className="hidden md:inline-block text-[10px] uppercase tracking-[0.3em] font-bold text-[#7A7A7A] hover:text-[#0F0F10] transition-colors border-b border-transparent hover:border-[#0F0F10] pb-0.5"
        >
          Sve Kategorije →
        </Link>
      </div>

      {/* Category grid — edge to edge */}
      <div className="w-full max-w-[1600px] mx-auto px-1 md:px-2">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[2px] bg-[#E5E5E5]">
          {categories.map((category, index) => (
            <Link
              to={category.url}
              key={index}
              className="relative group overflow-hidden block aspect-[4/5] md:aspect-[3/4] bg-[#F5F5F5]"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                onError={handleImageError}
                className="w-full h-full object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-[1.06]"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Category label */}
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-20 flex flex-col items-start gap-2.5">
                <h3 className="text-white text-sm md:text-base font-bold tracking-[0.25em] uppercase">
                  {category.name}
                </h3>
                <span className="text-white/80 text-xs uppercase font-bold tracking-[0.2em] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 border-b border-white/50 pb-0.5">
                  Pogledaj Kolekciju
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
