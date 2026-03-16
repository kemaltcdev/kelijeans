import { useState } from 'react';
import { Link } from 'react-router-dom';
import { QuickAddPopup } from './QuickAddPopup';
import { ProductCard, ProductData } from './ProductCard';

const products: ProductData[] = [
  {
    id: 1,
    name: 'Teksas Jakna',
    price: '149.00 KM',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    badge: 'Hit'
  },
  {
    id: 2,
    name: 'Klasične Farmerke Pravog Kroja',
    price: '99.00 KM',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
    badge: 'U Trendu'
  },
  {
    id: 3,
    name: 'Minimalistički Kaput',
    price: '249.00 KM',
    image: 'https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    badge: null
  },
  {
    id: 4,
    name: 'Premium Pamučna Dukserica',
    price: '79.00 KM',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    badge: 'Hit'
  }
];

export function Bestsellers() {
  const [quickAddProduct, setQuickAddProduct] = useState<ProductData | null>(null);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 md:mb-14 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#7A7A7A] mb-3">
              Najprodavanije
            </p>
            <h2 className="font-heading text-2xl md:text-3xl uppercase tracking-tighter text-[#0F0F10] font-bold leading-tight">
              Bestselleri
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:inline-block text-[10px] uppercase tracking-[0.3em] font-bold text-[#7A7A7A] hover:text-[#0F0F10] transition-colors border-b border-transparent hover:border-[#0F0F10] pb-0.5"
          >
            Pogledaj Sve →
          </Link>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar md:grid md:grid-cols-4 md:overflow-visible gap-6 md:gap-10 pb-6 md:pb-0">
          {products.map((product) => (
            <div key={product.id} className="flex-none w-[78vw] md:w-auto snap-center">
              <ProductCard product={product} onQuickAdd={setQuickAddProduct} />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10 md:hidden">
          <Link
            to="/shop"
            className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#7A7A7A] hover:text-[#0F0F10] transition-colors border-b border-[#7A7A7A] pb-0.5"
          >
            Pogledaj Sve →
          </Link>
        </div>
      </div>

      {quickAddProduct && (
        <QuickAddPopup
          isOpen={!!quickAddProduct}
          onClose={() => setQuickAddProduct(null)}
          product={quickAddProduct}
        />
      )}
    </section>
  );
}
