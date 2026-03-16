import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SearchIcon, XIcon } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { QuickAddPopup } from '../components/QuickAddPopup';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard, ProductData } from '../components/ProductCard';

const ALL_PRODUCTS = [
  {
    id: 1,
    name: 'Vintage Slim Fit Jeans',
    price: '89.00 KM',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80',
    badge: 'New',
    category: 'Jeans',
    tags: ['jeans', 'slim', 'denim', 'vintage', 'farmerke'],
    priceNum: 89,
  },
  {
    id: 2,
    name: 'Cotton Short Sleeve Tee',
    price: '39.00 KM',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    badge: null,
    category: 'T-Shirts',
    tags: ['tshirt', 'tee', 'cotton', 'basic', 'majica'],
    priceNum: 39,
  },
  {
    id: 3,
    name: 'Zip-Up Hoodie',
    price: '119.00 KM',
    originalPrice: '149.00 KM',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    badge: 'Sale',
    category: 'Hoodies',
    tags: ['hoodie', 'zip', 'dukserica', 'sweatshirt'],
    priceNum: 119,
  },
  {
    id: 4,
    name: 'Wide Leg Cargo Pants',
    price: '99.00 KM',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
    badge: null,
    category: 'Pants',
    tags: ['cargo', 'pants', 'wide', 'hlace', 'pantole'],
    priceNum: 99,
  },
  {
    id: 5,
    name: 'Dark Wash Slim Jeans',
    price: '95.00 KM',
    image: 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
    badge: 'Bestseller',
    category: 'Jeans',
    tags: ['jeans', 'dark', 'slim', 'denim', 'farmerke'],
    priceNum: 95,
  },
  {
    id: 6,
    name: 'Relaxed Fit Jeans',
    price: '109.00 KM',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    badge: null,
    category: 'Jeans',
    tags: ['jeans', 'relaxed', 'baggy', 'denim', 'farmerke'],
    priceNum: 109,
  },
  {
    id: 7,
    name: 'Premium Pullover Hoodie',
    price: '129.00 KM',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    badge: 'New',
    category: 'Hoodies',
    tags: ['hoodie', 'pullover', 'dukserica', 'premium'],
    priceNum: 129,
  },
  {
    id: 8,
    name: 'Essential White Tee',
    price: '35.00 KM',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    badge: null,
    category: 'T-Shirts',
    tags: ['tshirt', 'white', 'basic', 'majica', 'essential'],
    priceNum: 35,
  },
  {
    id: 9,
    name: 'Washed Black Jeans',
    price: '105.00 KM',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&q=80',
    badge: null,
    category: 'Jeans',
    tags: ['jeans', 'black', 'washed', 'denim', 'farmerke'],
    priceNum: 105,
  },
  {
    id: 10,
    name: 'Graphic Print Tee',
    price: '45.00 KM',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    badge: null,
    category: 'T-Shirts',
    tags: ['tshirt', 'graphic', 'print', 'majica'],
    priceNum: 45,
  },
  {
    id: 11,
    name: 'Slim Chino Pants',
    price: '79.00 KM',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
    badge: null,
    category: 'Pants',
    tags: ['chino', 'pants', 'slim', 'hlace', 'pantole'],
    priceNum: 79,
  },
  {
    id: 12,
    name: 'Heavyweight Zip Hoodie',
    price: '139.00 KM',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    badge: 'Bestseller',
    category: 'Hoodies',
    tags: ['hoodie', 'zip', 'heavyweight', 'dukserica'],
    priceNum: 139,
  },
];

type FilterCategory = 'All' | 'Jeans' | 'Hoodies' | 'T-Shirts' | 'Pants';
type FilterPrice = 'All' | 'Under 50 KM' | '50–100 KM' | 'Over 100 KM';
type FilterSize = 'All' | 'S' | 'M' | 'L' | 'XL';

const QUICK_SEARCHES = ['Jeans', 'Hoodies', 'T-Shirts', 'Cargo', 'Slim Fit'];

export function SearchPage() {
  usePageMeta('Pretraga', 'Pretražite KELI JEANS kolekciju. Pronađite savršen komad za vas.');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [activePrice, setActivePrice] = useState<FilterPrice>('All');
  const [activeSize, setActiveSize] = useState<FilterSize>('All');
  const [quickAddProduct, setQuickAddProduct] = useState<ProductData | null>(null);

  const categories: FilterCategory[] = ['All', 'Jeans', 'Hoodies', 'T-Shirts', 'Pants'];
  const prices: FilterPrice[] = ['All', 'Under 50 KM', '50–100 KM', 'Over 100 KM'];
  const sizes: FilterSize[] = ['All', 'S', 'M', 'L', 'XL'];

  const isSearchActive =
    query.trim() !== '' ||
    activeCategory !== 'All' ||
    activePrice !== 'All' ||
    activeSize !== 'All';

  const filteredProducts = ALL_PRODUCTS.filter((product) => {
    const q = query.toLowerCase().trim();
    const matchesQuery =
      q === '' ||
      product.name.toLowerCase().includes(q) ||
      product.tags.some((tag) => tag.includes(q));

    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory;

    const matchesPrice =
      activePrice === 'All' ||
      (activePrice === 'Under 50 KM' && product.priceNum < 50) ||
      (activePrice === '50–100 KM' && product.priceNum >= 50 && product.priceNum <= 100) ||
      (activePrice === 'Over 100 KM' && product.priceNum > 100);

    return matchesQuery && matchesCategory && matchesPrice;
  });

  const hasResults = filteredProducts.length > 0;

  const handleClearAll = () => {
    setQuery('');
    setActiveCategory('All');
    setActivePrice('All');
    setActiveSize('All');
  };

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'Pretraga' }]} />
      </div>

      <main id="main-content" className="flex-1 flex flex-col w-full">

        {/* ── Search Input ── */}
        <div className="w-full border-b border-[#E5E5E5]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-14 md:py-24">
            <div className="max-w-2xl mx-auto">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-6 text-center">
                Pretraga
              </p>

              <div className="relative flex items-center group">
                <SearchIcon
                  className="absolute left-5 h-5 w-5 text-[#737373] pointer-events-none transition-colors group-focus-within:text-[#0F0F10]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Pretražite proizvode..."
                  className="w-full pl-14 pr-14 py-5 md:py-6 border border-[#E5E5E5] bg-white text-[#0F0F10] text-sm md:text-base font-light tracking-wide placeholder:text-[#C0C0C0] focus:outline-none focus:border-[#0F0F10] transition-colors duration-200"
                  autoFocus
                  spellCheck={false}
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-5 text-[#737373] hover:text-[#0F0F10] transition-colors"
                    aria-label="Clear search"
                  >
                    <XIcon className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              {/* Quick search suggestions */}
              {!isSearchActive && (
                <div className="flex flex-wrap gap-2 mt-5 justify-center">
                  {QUICK_SEARCHES.map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term.toLowerCase())}
                      className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] px-4 py-2 border border-[#E5E5E5] text-[#7A7A7A] hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Filters ── */}
        <div className="w-full border-b border-[#E5E5E5] bg-white">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="py-5 flex flex-col gap-4 md:flex-row md:items-center md:gap-10 overflow-x-auto">

              {/* Category */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] mr-1 flex-shrink-0">
                  Kategorija
                </span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 border transition-colors flex-shrink-0 ${activeCategory === cat
                      ? 'bg-[#0F0F10] text-white border-[#0F0F10]'
                      : 'border-[#E5E5E5] text-[#7A7A7A] hover:border-[#0F0F10] hover:text-[#0F0F10]'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="hidden md:block h-5 w-px bg-[#E5E5E5] flex-shrink-0" />

              {/* Price */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] mr-1 flex-shrink-0">
                  Cijena
                </span>
                {prices.map((p) => (
                  <button
                    key={p}
                    onClick={() => setActivePrice(p)}
                    className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 border transition-colors flex-shrink-0 ${activePrice === p
                      ? 'bg-[#0F0F10] text-white border-[#0F0F10]'
                      : 'border-[#E5E5E5] text-[#7A7A7A] hover:border-[#0F0F10] hover:text-[#0F0F10]'
                      }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="hidden md:block h-5 w-px bg-[#E5E5E5] flex-shrink-0" />

              {/* Size */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] mr-1 flex-shrink-0">
                  Veličina
                </span>
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setActiveSize(s)}
                    className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 border transition-colors flex-shrink-0 ${activeSize === s
                      ? 'bg-[#0F0F10] text-white border-[#0F0F10]'
                      : 'border-[#E5E5E5] text-[#7A7A7A] hover:border-[#0F0F10] hover:text-[#0F0F10]'
                      }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Clear all — only shown when search is active */}
              {isSearchActive && (
                <button
                  onClick={handleClearAll}
                  className="md:ml-auto text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] underline underline-offset-4 hover:text-[#0F0F10] transition-colors flex-shrink-0 self-start md:self-auto"
                >
                  Obriši Sve
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── Active Filter Tags ── */}
        {isSearchActive && (
          <div className="w-full bg-white">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-3 flex items-center gap-2 flex-wrap">
              <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#7A7A7A] mr-1 flex-shrink-0">
                Aktivni filteri:
              </span>
              {query.trim() !== '' && (
                <button
                  onClick={() => setQuery('')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#0F0F10] bg-[#0F0F10] text-white text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-white hover:text-[#0F0F10] group"
                >
                  „{query.trim()}"
                  <XIcon className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" strokeWidth={2} />
                </button>
              )}
              {activeCategory !== 'All' && (
                <button
                  onClick={() => setActiveCategory('All')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#0F0F10] bg-[#0F0F10] text-white text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-white hover:text-[#0F0F10] group"
                >
                  {activeCategory}
                  <XIcon className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" strokeWidth={2} />
                </button>
              )}
              {activePrice !== 'All' && (
                <button
                  onClick={() => setActivePrice('All')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#0F0F10] bg-[#0F0F10] text-white text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-white hover:text-[#0F0F10] group"
                >
                  {activePrice}
                  <XIcon className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" strokeWidth={2} />
                </button>
              )}
              {activeSize !== 'All' && (
                <button
                  onClick={() => setActiveSize('All')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#0F0F10] bg-[#0F0F10] text-white text-[10px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-white hover:text-[#0F0F10] group"
                >
                  {activeSize}
                  <XIcon className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" strokeWidth={2} />
                </button>
              )}
              <button
                onClick={handleClearAll}
                className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#7A7A7A] underline underline-offset-4 hover:text-[#0F0F10] transition-colors ml-2"
              >
                Očisti Sve
              </button>
            </div>
          </div>
        )}

        {/* ── Results area ── */}
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20 flex-1">

          {/* Default state — nothing typed, no filters */}
          {!isSearchActive && (
            <div className="flex flex-col items-center justify-center py-20 md:py-36 text-center">
              <div className="w-16 h-16 border border-[#E5E5E5] flex items-center justify-center mb-8">
                <SearchIcon className="h-6 w-6 text-[#C0C0C0]" strokeWidth={1.5} />
              </div>
              <h2 className="font-heading font-bold text-base md:text-lg uppercase tracking-[0.2em] text-[#0F0F10] mb-3">
                Pretražite kolekciju
              </h2>
              <p className="text-sm text-[#7A7A7A] font-light tracking-wide">
                Pokušajte s farmerke, dukserice ili jakne.
              </p>
            </div>
          )}

          {/* Empty results state */}
          {isSearchActive && !hasResults && (
            <div className="flex flex-col items-center justify-center py-20 md:py-36 text-center">
              <div className="w-16 h-16 border border-[#E5E5E5] flex items-center justify-center mb-8">
                <SearchIcon className="h-6 w-6 text-[#C0C0C0]" strokeWidth={1.5} />
              </div>
              <h2 className="font-heading font-bold text-base md:text-lg uppercase tracking-[0.2em] text-[#0F0F10] mb-3">
                Nema rezultata.
              </h2>
              <p className="text-sm text-[#7A7A7A] font-light tracking-wide mb-8">
                Pokušajte s farmerke, dukserice ili jakne.
              </p>
              <button
                onClick={handleClearAll}
                className="text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] border border-[#0F0F10] text-[#0F0F10] px-8 py-3 hover:bg-[#0F0F10] hover:text-white transition-colors"
              >
                Obriši Pretragu
              </button>
            </div>
          )}

          {/* Results grid */}
          {isSearchActive && hasResults && (
            <>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A] font-bold mb-10 md:mb-14">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Rezultat' : 'Rezultata'}
                {query.trim() !== '' ? ` za "${query.trim()}"` : ''}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-16 md:gap-x-6 md:gap-y-24">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onQuickAdd={setQuickAddProduct} />
                ))}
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
