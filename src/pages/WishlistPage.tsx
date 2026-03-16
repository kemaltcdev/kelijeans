import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { HeartIcon, ShoppingBagIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { QuickAddPopup } from '../components/QuickAddPopup';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useToast } from '../context/ToastContext.tsx';
import { useWishlist } from '../context/WishlistContext';
import { handleImageError } from '../utils/imageFallback';

export function WishlistPage() {
  usePageMeta('Lista Želja', 'Vaši sačuvani artikli na KELI JEANS. Kupite omiljene komade kada budete spremni.');

  const { items, removeItem: removeFromWishlist } = useWishlist();
  const [quickAddProduct, setQuickAddProduct] = useState<{ id: string | number; name: string; price: string; image: string } | null>(null);
  const { toast } = useToast();

  const handleRemove = (id: string) => {
    const item = items.find((i) => i.id === id);
    removeFromWishlist(id);
    toast(item ? `${item.name} uklonjen` : 'Uklonjen iz liste želja');
  };

  const isEmpty = items.length === 0;

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
                <div className="hidden md:block mb-8">
                    <Breadcrumbs items={[{ label: 'Lista Želja' }]} />
                </div>

        {/* ── Page Header ── */}
        <div className="mb-14 md:mb-20 border-b border-[#E5E5E5] pb-10 md:pb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-4">
              Keli Jeans — Sačuvano
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] mb-4 leading-tight">
              Lista Želja
            </h1>
            <p className="text-[#7A7A7A] text-sm font-light tracking-wide">
              Sačuvajte omiljene artikle i kupite ih kada budete spremni.
            </p>
          </div>
          {!isEmpty && (
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A7A7A]">
              {items.length} {items.length === 1 ? 'Artikal' : 'Artikala'}
            </span>
          )}
        </div>

        {/* ── Empty State ── */}
        {isEmpty && (
          <div className="flex flex-col items-center justify-center py-24 md:py-40 text-center">
            <div className="w-16 h-16 border border-[#E5E5E5] flex items-center justify-center mb-8">
              <HeartIcon className="h-6 w-6 text-[#C0C0C0]" strokeWidth={1.5} />
            </div>
            <h2 className="font-heading font-bold text-base md:text-lg uppercase tracking-[0.2em] text-[#0F0F10] mb-3">
              Lista želja je prazna.
            </h2>
            <p className="text-sm text-[#7A7A7A] font-light tracking-wide mb-10">
              Počni čuvati artikle koji ti se sviđaju.
            </p>
            <Link
              to="/shop"
              className="border border-[#0F0F10] text-[#0F0F10] text-xs font-bold uppercase tracking-[0.25em] px-10 py-4 hover:bg-[#0F0F10] hover:text-white transition-colors duration-300"
            >
              Istraži Proizvode
            </Link>
          </div>
        )}

        {/* ── Product Grid ── */}
        {!isEmpty && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-16 md:gap-x-8 md:gap-y-24">
            {items.map((item) => {
              return (
                <div key={item.id} className="group relative cursor-pointer flex flex-col h-full">

                  {/* ── Image block ── */}
                  <div className="relative overflow-hidden aspect-[3/4] mb-4 md:mb-5 bg-[#F5F5F5]">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        onError={handleImageError}
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
                      />
                      <img
                        src={item.hoverImage}
                        alt={`${item.name} hover`}
                        loading="lazy"
                        onError={handleImageError}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] opacity-0 group-hover:opacity-100 group-hover:scale-[1.03]"
                      />
                    </Link>

                    {/* Badge */}
                    {item.badge && (
                      <div className={`absolute top-4 left-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 z-10 pointer-events-none ${
                        item.badge === 'Sale' || item.badge === 'Sniženje'
                          ? 'bg-[#D90429] text-white'
                          : 'bg-white text-[#0F0F10]'
                      }`}>
                        {item.badge}
                      </div>
                    )}

                    {/* Remove from wishlist — heart button */}
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="absolute top-4 right-4 bg-white p-2.5 z-10 text-[#D90429] hover:scale-110 transition-transform duration-200"
                      aria-label="Remove from wishlist"
                    >
                      <HeartIcon
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        fill="currentColor"
                      />
                    </button>
                  </div>

                  {/* ── Product info ── */}
                  <div className="flex flex-col gap-1 mb-4">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="text-xs md:text-[13px] text-[#0F0F10] font-bold uppercase tracking-[0.2em] leading-snug hover:text-[#7A7A7A] transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-2">
                      {item.originalPrice && (
                        <span className="text-[10px] md:text-xs text-[#737373] font-light tracking-widest line-through">
                          {item.originalPrice}
                        </span>
                      )}
                      <span className={`text-[10px] md:text-xs font-light tracking-widest ${item.originalPrice ? 'text-[#D90429]' : 'text-[#7A7A7A]'}`}>
                        {item.price}
                      </span>
                    </div>
                  </div>

                  {/* ── Add to Cart ── */}
                  <div className="mt-4">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setQuickAddProduct(item);
                      }}
                      className={`w-full flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-[0.2em] border transition-colors duration-300 border-[#0F0F10] text-[#0F0F10] hover:bg-[#0F0F10] hover:text-white`}
                    >
                      <ShoppingBagIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Dodaj u Korpu
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Continue Shopping ── */}
        {!isEmpty && (
          <div className="mt-20 md:mt-32 pt-12 border-t border-[#E5E5E5] flex justify-center">
            <Link
              to="/shop"
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F10] border-b border-[#0F0F10] pb-1 hover:text-[#7A7A7A] hover:border-[#7A7A7A] transition-colors"
            >
              Nastavi Kupovinu &rarr;
            </Link>
          </div>
        )}
      </main>

      <Footer />

      {quickAddProduct && (
        <QuickAddPopup
          isOpen={!!quickAddProduct}
          onClose={() => setQuickAddProduct(null)}
          product={quickAddProduct}
        />
      )}
    </div>
  );
}
