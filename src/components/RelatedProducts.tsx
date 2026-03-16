import { useState } from 'react';
import { Link } from 'react-router-dom';
import { QuickAddPopup } from './QuickAddPopup';
import { ProductCard, ProductData } from './ProductCard';

const products: ProductData[] = [
  {
    id: 1,
    name: 'Isprane Crne Farmerke',
    price: '99.00 KM',
    image: 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
    badge: null
  },
  {
    id: 2,
    name: 'Široke Farmerke',
    price: '119.00 KM',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
    badge: 'Novo'
  },
  {
    id: 3,
    name: 'Farmerke Ravnog Kroja',
    price: '89.00 KM',
    image: 'https://images.unsplash.com/photo-1582552938357-32b906df40d5?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=800&q=80',
    badge: null
  },
  {
    id: 4,
    name: 'Uske Selvedge Farmerke',
    price: '149.00 KM',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    badge: 'Limitirano'
  }
];

export function RelatedProducts() {
  const [quickAddProduct, setQuickAddProduct] = useState<ProductData | null>(null);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-14 md:mb-20 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#7A7A7A] mb-3">
              Preporučeno
            </p>
            <h2 className="font-heading text-2xl md:text-3xl uppercase tracking-tighter text-[#0F0F10] font-bold leading-tight">
              Moglo Bi Vam Se Svidjeti
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:inline-block text-[10px] uppercase tracking-[0.3em] font-bold text-[#7A7A7A] hover:text-[#0F0F10] transition-colors border-b border-transparent hover:border-[#0F0F10] pb-0.5"
          >
            Pogledaj Sve →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-16 md:gap-x-8 md:gap-y-24">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onQuickAdd={setQuickAddProduct} />
          ))}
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
