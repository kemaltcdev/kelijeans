import { useState, useEffect } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { HeartIcon, LayoutGridIcon, ListIcon } from 'lucide-react';
import { ProductGridSkeleton } from '../components/Skeletons';
import { Link, useParams } from 'react-router-dom';
import { PromoBannerInline } from '../components/PromoBannerInline';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { FilterBar } from '../components/FilterBar';
import { QuickAddPopup } from '../components/QuickAddPopup';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard as ProductCardShared, ProductData } from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { handleImageError } from '../utils/imageFallback';

const products = Array.from({ length: 16 }).map((_, i) => ({
  id: i + 1,
  name: i % 3 === 0 ? 'Vintage Farmerke Uskog Kroja' : (i % 2 === 0 ? 'Široke Retro Farmerke' : 'Isprane Crne Farmerke'),
  price: i % 2 === 0 ? '89.00 KM' : '119.00 KM',
  image: i % 4 === 0
    ? 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80'
    : (i % 4 === 1 ? 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80' :
      (i % 4 === 2 ? 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80' : 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&q=80')),
  hoverImage: i % 4 === 0
    ? 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80'
    : (i % 4 === 1 ? 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80' :
      (i % 4 === 2 ? 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' : 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80')),
  badge: i === 0 ? 'Novo' : (i === 3 ? 'Hit' : (i === 9 ? 'Limitirano' : null))
}));

interface ListProduct {
  id: number;
  name: string;
  price: string;
  image: string;
  hoverImage: string;
  badge: string | null;
}

function ProductListCard({ product, onQuickAdd, onToggleWishlist, isInWishlist }: {
  product: ListProduct;
  onQuickAdd: (product: ListProduct) => void;
  onToggleWishlist: (product: ListProduct) => void;
  isInWishlist: boolean;
}) {
  return (
    <Link to={`/product/${product.id}`} className="group flex gap-5 md:gap-8 py-6 md:py-8 border-b border-[#E5E5E5]">
      <div className="relative overflow-hidden w-[120px] md:w-[200px] flex-shrink-0 aspect-[3/4] bg-[#F5F5F5]">
        <img src={product.image} alt={product.name} loading="lazy" onError={handleImageError} className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:opacity-0" />
        <img src={product.hoverImage} alt={`${product.name} lifestyle`} loading="lazy" onError={handleImageError} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2500ms] opacity-0 group-hover:opacity-100 group-hover:scale-[1.04]" />
        {product.badge && (
          <div className="absolute top-3 left-3 bg-white text-[#0F0F10] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 z-10">
            {product.badge}
          </div>
        )}
      </div>
      <div className="flex-1 flex flex-col justify-between py-1">
        <div>
          <h3 className="text-[10px] md:text-xs text-[#0F0F10] font-bold uppercase tracking-[0.2em] leading-snug group-hover:text-[#7A7A7A] transition-colors duration-300 mb-2">
            {product.name}
          </h3>
          <p className="text-sm text-[#7A7A7A] font-light tracking-wide mb-4">{product.price}</p>
          <p className="hidden md:block text-xs text-[#7A7A7A] font-light leading-relaxed max-w-md">
            Premium kvalitet i moderan dizajn. Dostupno u više veličina.
          </p>
        </div>
        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onQuickAdd(product); }}
            className="bg-[#0F0F10] text-white text-[10px] font-bold uppercase tracking-[0.2em] px-6 py-3 hover:bg-[#1A1A1D] transition-colors duration-300"
          >
            Dodaj u Korpu
          </button>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleWishlist(product); }}
            className={`p-2.5 border transition-colors ${isInWishlist ? 'border-[#D90429] text-[#D90429]' : 'border-[#E5E5E5] text-[#0F0F10] hover:border-[#0F0F10] hover:text-[#D90429]'}`}
            aria-label={isInWishlist ? 'Ukloni iz liste želja' : 'Dodaj u listu želja'}
          >
            <HeartIcon className="h-4 w-4" strokeWidth={1.5} fill={isInWishlist ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </Link>
  );
}

export function ShopPage() {
  usePageMeta('Shop', 'Istražite KELI JEANS kolekciju — farmerke, dukserice, majice i više. Besplatna dostava iznad 99 KM.');
  const { toggleItem, isInWishlist } = useWishlist();

  const { category } = useParams<{ category: string }>();

  const getCategoryContent = () => {
    switch (category?.toLowerCase()) {
      case 'novo': return { title: 'Novo', desc: 'Najnovije kolekcije i svježi komadi koji prate posljednje trendove.' };
      case 'farmerke': return { title: 'Farmerke', desc: 'Moderni teksas dizajniran za svakodnevno samopouzdanje. Otkrijte naše prepoznatljive krojeve.' };
      case 'majice': return { title: 'Majice', desc: 'Premium majice od vrhunskog pamuka za svaki dan i svaku priliku.' };
      case 'pantole': return { title: 'Pantole', desc: 'Elegantne i casual pantalone vrhunskog kvaliteta i udobnosti.' };
      case 'dodaci': return { title: 'Dodaci', desc: 'Upotpunite svoj stil našim pažljivo odabranim dodacima.' };
      case 'snizenje': return { title: 'Sniženje', desc: 'Istražite naše komade na sezonskom popustu.' };
      default: return { title: 'Sređeno za Vas', desc: 'Otkrijte našu pažljivo odabranu kolekciju premium odjeće.' };
    }
  };

  const pageContent = getCategoryContent();

  const [quickAddProduct, setQuickAddProduct] = useState<ProductData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() => {
    try { return (localStorage.getItem('keli-jeans-view-mode') as 'grid' | 'list') || 'grid'; } catch { return 'grid'; }
  });

  useEffect(() => {
    try { localStorage.setItem('keli-jeans-view-mode', viewMode); } catch { /* noop */ }
  }, [viewMode]);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, [category]);

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1 flex flex-col w-full">

        {/* Breadcrumbs */}
        <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
          <Breadcrumbs items={category ? [{ label: 'Shop', to: '/shop' }, { label: pageContent.title }] : [{ label: 'Shop' }]} />
        </div>

        {/* Page Header */}
        <div className="w-full border-b border-[#E5E5E5]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-4">
              Keli Jeans — Prodavnica
            </p>
            <h1 className="font-heading text-5xl md:text-[6rem] lg:text-[7rem] font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.88] mb-6">
              {pageContent.title}
            </h1>
            <p className="text-sm text-[#7A7A7A] font-light tracking-wide max-w-md leading-relaxed">
              {pageContent.desc}
            </p>
          </div>
        </div>

        {/* Toolbar: Count + Filters + Sort + View Toggle */}
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 pt-8 md:pt-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A7A7A]">
                42 proizvoda
              </span>
              <span className="hidden md:block w-px h-4 bg-[#E5E5E5]" />
              <FilterBar />
            </div>
            <div className="hidden md:flex items-center gap-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 border transition-colors ${viewMode === 'grid' ? 'border-[#0F0F10] text-[#0F0F10]' : 'border-[#E5E5E5] text-[#737373] hover:border-[#0F0F10] hover:text-[#0F0F10]'}`}
                aria-label="Prikaz mreže"
              >
                <LayoutGridIcon className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 border transition-colors ${viewMode === 'list' ? 'border-[#0F0F10] text-[#0F0F10]' : 'border-[#E5E5E5] text-[#737373] hover:border-[#0F0F10] hover:text-[#0F0F10]'}`}
                aria-label="Prikaz liste"
              >
                <ListIcon className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid / List */}
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-8 md:py-16">
          {isLoading ? (
            <ProductGridSkeleton count={8} />
          ) : viewMode === 'grid' ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-16 md:gap-x-8 md:gap-y-24">
                {products.slice(0, 8).map((product) => (
                  <ProductCardShared key={product.id} product={product} onQuickAdd={setQuickAddProduct} />
                ))}

                <PromoBannerInline />

                {products.slice(8).map((product) => (
                  <ProductCardShared key={product.id} product={product} onQuickAdd={setQuickAddProduct} />
                ))}
              </div>

              {/* Load More */}
              <div className="w-full flex justify-center mt-20 md:mt-32 border-t border-[#E5E5E5] pt-12">
                <div className="flex flex-col items-center gap-6">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A7A7A]">
                    Prikazano 16 od 42 proizvoda
                  </span>
                  <div className="w-48 bg-[#F0F0F0] h-[2px] overflow-hidden">
                    <div className="w-[38%] h-full bg-[#0F0F10]" />
                  </div>
                  <button className="border border-[#0F0F10] text-[#0F0F10] text-[10px] font-bold uppercase tracking-[0.25em] px-14 py-4 hover:bg-[#0F0F10] hover:text-white transition-colors duration-300">
                    Učitaj Više
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="border-t border-[#E5E5E5]">
                {products.map((product) => (
                  <ProductListCard
                    key={product.id}
                    product={product}
                    onQuickAdd={setQuickAddProduct}
                    onToggleWishlist={(p) => toggleItem({ id: String(p.id), name: p.name, price: p.price, image: p.image, hoverImage: p.hoverImage, badge: p.badge })}
                    isInWishlist={isInWishlist(String(product.id))}
                  />
                ))}
              </div>

              {/* Load More */}
              <div className="w-full flex justify-center mt-20 md:mt-32 border-t border-[#E5E5E5] pt-12">
                <div className="flex flex-col items-center gap-6">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A7A7A]">
                    Prikazano 16 od 42 proizvoda
                  </span>
                  <div className="w-48 bg-[#F0F0F0] h-[2px] overflow-hidden">
                    <div className="w-[38%] h-full bg-[#0F0F10]" />
                  </div>
                  <button className="border border-[#0F0F10] text-[#0F0F10] text-[10px] font-bold uppercase tracking-[0.25em] px-14 py-4 hover:bg-[#0F0F10] hover:text-white transition-colors duration-300">
                    Učitaj Više
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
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
