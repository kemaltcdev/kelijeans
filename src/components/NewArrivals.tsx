import { useState } from 'react';
import { QuickAddPopup } from './QuickAddPopup';
import { ProductCard, ProductData } from './ProductCard';

const products: ProductData[] = [
  {
    id: 1,
    name: 'Vintage Farmerke Uskog Kroja',
    price: '89.00 KM',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80',
    badge: 'Novo'
  },
  {
    id: 2,
    name: 'Pamučna Majica Kratkih Rukava',
    price: '39.00 KM',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    badge: null
  },
  {
    id: 3,
    name: 'Dukserica sa Rajsferšlusom',
    price: '119.00 KM',
    originalPrice: '149.00 KM',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    badge: 'Sniženje'
  },
  {
    id: 4,
    name: 'Široke Kargo Hlače',
    price: '99.00 KM',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
    badge: null
  }
];

export function NewArrivals() {
  const [quickAddProduct, setQuickAddProduct] = useState<ProductData | null>(null);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 md:mb-14 gap-6">
          <h2 className="font-heading text-xl md:text-2xl uppercase tracking-[0.2em] text-[#0F0F10] font-bold">
            Novi Modeli
          </h2>
          <a
            href="#"
            className="inline-block md:block text-[10px] font-bold uppercase tracking-[0.2em] text-[#0F0F10] border-b border-[#0F0F10] pb-1 hover:text-[#7A7A7A] hover:border-[#7A7A7A] transition-colors self-start md:self-auto"
          >
            Pogledaj Sve &rarr;
          </a>
        </div>


        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-2 gap-y-16 md:gap-x-4 md:gap-y-24">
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
