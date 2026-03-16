import { useState, useEffect, useRef } from 'react';
import { HeartIcon, XIcon, ShoppingBagIcon, TruckIcon, RotateCcwIcon, ShieldCheckIcon, FlameIcon } from 'lucide-react';
import { ProductAccordion } from './ProductAccordion.tsx';
import { SocialShare } from './SocialShare';
import { useToast } from '../context/ToastContext.tsx';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useFocusTrap } from '../hooks/useFocusTrap';

const sizes = ['28', '30', '32', '34', '36'];
const stockBySize: Record<string, number> = { '28': 2, '30': 5, '32': 8, '34': 3, '36': 1 };
const LOW_STOCK_THRESHOLD = 5;
const totalStock = Object.values(stockBySize).reduce((a, b) => a + b, 0);

export function ProductInfo() {
    const { toggleItem, isInWishlist } = useWishlist();
    const productId = '1';
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
    const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
    const [showStickyBar, setShowStickyBar] = useState(false);
    const [sizeError, setSizeError] = useState(false);
    const addToCartRef = useRef<HTMLDivElement>(null);
    const { toast } = useToast();
    const { addItem } = useCart();
    const sizeGuideRef = useFocusTrap(isSizeGuideOpen, () => setIsSizeGuideOpen(false));

    // Prevent body scroll when size guide is open
    useEffect(() => {
        if (isSizeGuideOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isSizeGuideOpen]);

    // Show sticky bar when main CTA scrolls out of view
    useEffect(() => {
        const el = addToCartRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => setShowStickyBar(!entry.isIntersecting),
            { threshold: 0, rootMargin: '0px 0px 0px 0px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const handleAddToCart = () => {
        if (!selectedSize) {
            setSizeError(true);
            return;
        }
        if (cartState !== 'idle') return;

        setCartState('adding');
        setTimeout(() => {
            addItem({
                id: '1',
                name: 'Vintage Farmerke Uskog Kroja',
                price: 89,
                priceDisplay: '89.00 KM',
                size: selectedSize!,
                image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80',
            });
            setCartState('added');
            toast('Dodano u korpu');
            setTimeout(() => {
                setCartState('idle');
                setSelectedSize(null);
            }, 2000);
        }, 800);
    };

    return (
        <div className="flex flex-col w-full">

            {/* Header / Title */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[#0F0F10] text-white text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5">
                        Novo
                    </span>
                    <span className="text-[#0F0F10] border border-[#E5E5E5] text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5">
                        Najprodavanije
                    </span>
                </div>

                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] mb-3 leading-[0.9]">
                    Vintage Farmerke Uskog Kroja
                </h1>

                <p className="text-[#0F0F10] text-lg md:text-xl font-light tracking-widest">
                    89.00 KM
                </p>

                {/* Stock urgency */}
                {(() => {
                    const stock = selectedSize ? stockBySize[selectedSize] : totalStock;
                    const isLow = selectedSize ? stock <= LOW_STOCK_THRESHOLD : totalStock <= 20;
                    if (!isLow) return null;
                    return (
                        <div className="flex items-center gap-2 mt-3">
                            <FlameIcon className="w-3.5 h-3.5 text-[#D90429] flex-shrink-0" strokeWidth={1.5} />
                            <span className="text-xs uppercase tracking-[0.15em] font-bold text-[#D90429]">
                                {selectedSize
                                    ? `Samo ${stock} ${stock === 1 ? 'komad' : stock < 5 ? 'komada' : 'komada'} ostalo`
                                    : 'Brzo se prodaje — ograničene zalihe'}
                            </span>
                        </div>
                    );
                })()}
            </div>

            {/* Description */}
            <div className="mb-10">
                <p className="text-[#7A7A7A] text-xs md:text-sm font-light leading-relaxed">
                    Moderne farmerke uskog kroja dizajnirane za svakodnevnu udobnost i lagan stil.
                    Izrađene od premium teksasa srednje težine s blagim elastinom za mobilnost.
                    Karakteriše ih prepoznatljivo vintage pranje koje se vremenom jedinstveno razvija.
                </p>
            </div>

            {/* Size Selector */}
            <div className="mb-12">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#0F0F10]">
                        Odaberi Veličinu
                    </span>
                    <button
                        onClick={() => setIsSizeGuideOpen(true)}
                        className="text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A] border-b border-[#E5E5E5] hover:text-[#0F0F10] hover:border-[#0F0F10] transition-colors pb-0.5"
                    >
                        Vodič Za Veličine
                    </button>
                </div>

                <div className={`grid grid-cols-5 gap-1.5 md:gap-3 transition-all duration-200 ${sizeError ? 'ring-1 ring-[#D90429] ring-offset-2' : ''}`}>
                    {sizes.map(size => {
                        const stock = stockBySize[size] ?? 0;
                        const isLow = stock > 0 && stock <= 3;
                        const isOut = stock === 0;
                        return (
                            <button
                                key={size}
                                onClick={() => { if (!isOut) { setSelectedSize(size); setSizeError(false); } }}
                                disabled={isOut}
                                className={`relative py-3 md:py-4 text-xs md:text-sm font-bold transition-colors border ${isOut
                                    ? 'bg-[#F5F5F5] text-[#C0C0C0] border-[#E5E5E5] cursor-not-allowed line-through'
                                    : selectedSize === size
                                        ? 'bg-[#0F0F10] text-white border-[#0F0F10]'
                                        : sizeError
                                            ? 'bg-transparent text-[#0F0F10] border-[#D90429] hover:border-[#0F0F10]'
                                            : 'bg-transparent text-[#0F0F10] border-[#E5E5E5] hover:border-[#0F0F10]'
                                    }`}
                            >
                                {size}
                                {isLow && !isOut && (
                                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#D90429] rounded-full" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {sizeError && (
                    <p className="mt-2 text-xs uppercase tracking-[0.15em] font-bold text-[#D90429]">
                        Odaberite veličinu prije dodavanja u korpu.
                    </p>
                )}

                {selectedSize && stockBySize[selectedSize] <= LOW_STOCK_THRESHOLD && (
                    <p className="mt-2 text-xs uppercase tracking-[0.15em] font-bold text-[#D90429] flex items-center gap-1.5">
                        <span className="inline-block w-1.5 h-1.5 bg-[#D90429] rounded-full animate-pulse" />
                        Samo {stockBySize[selectedSize]} {stockBySize[selectedSize] === 1 ? 'komad' : 'komada'} ostalo u veličini {selectedSize}
                    </p>
                )}
            </div>

            {/* Add to Cart */}
            <div ref={addToCartRef} className="flex gap-3 md:gap-4 mb-12">
                <button
                    onClick={handleAddToCart}
                    disabled={cartState !== 'idle'}
                    className={`flex-1 flex justify-center items-center py-5 uppercase tracking-[0.25em] font-bold text-xs transition-all duration-300 rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F10] focus-visible:ring-offset-2 border ${cartState === 'added'
                        ? 'bg-white text-[#0F0F10] border-[#0F0F10]'
                        : 'bg-[#0F0F10] text-white hover:bg-[#1A1A1D] border-transparent'
                        }`}
                >
                    {cartState === 'idle' && 'Dodaj u Korpu'}
                    {cartState === 'adding' && (
                        <span className="flex items-center gap-2">
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Dodajem...
                        </span>
                    )}
                    {cartState === 'added' && 'DODANO ✓'}
                </button>
                <button
                    onClick={() => toggleItem({ id: productId, name: 'Vintage Farmerke Uskog Kroja', price: '89.00 KM', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80', hoverImage: 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80', badge: 'Novo' })}
                    className={`w-[60px] flex items-center justify-center border transition-colors bg-white ${isInWishlist(productId) ? 'border-[#D90429] text-[#D90429]' : 'border-[#E5E5E5] text-[#0F0F10] hover:border-[#0F0F10] hover:text-[#D90429]'}`}
                    aria-label={isInWishlist(productId) ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <HeartIcon className="h-4 w-4" strokeWidth={1.5} fill={isInWishlist(productId) ? 'currentColor' : 'none'} />
                </button>
            </div>

            {/* Trust Info */}
            <div className="flex flex-col gap-0 mb-16 border-t border-[#E5E5E5]">
                <div className="flex items-center gap-4 py-4 border-b border-[#E5E5E5]">
                    <TruckIcon className="h-[15px] w-[15px] text-[#0F0F10] flex-shrink-0" strokeWidth={1.5} />
                    <span className="text-xs text-[#7A7A7A] uppercase tracking-[0.15em] font-light">Besplatna dostava iznad 99 KM</span>
                </div>
                <div className="flex items-center gap-4 py-4 border-b border-[#E5E5E5]">
                    <RotateCcwIcon className="h-[15px] w-[15px] text-[#0F0F10] flex-shrink-0" strokeWidth={1.5} />
                    <span className="text-xs text-[#7A7A7A] uppercase tracking-[0.15em] font-light">Zamjena unutar 7 dana</span>
                </div>
                <div className="flex items-center gap-4 py-4">
                    <ShieldCheckIcon className="h-[15px] w-[15px] text-[#0F0F10] flex-shrink-0" strokeWidth={1.5} />
                    <span className="text-xs text-[#7A7A7A] uppercase tracking-[0.15em] font-light">Sigurno plaćanje</span>
                </div>
            </div>

            {/* Social Share */}
            <SocialShare />

            {/* Accordions */}
            <ProductAccordion />

            {/* ── Sticky Add-to-Cart Bar ── */}
            <div
                className={`fixed bottom-0 left-0 right-0 z-[99] bg-white border-t border-[#E5E5E5] shadow-[0_-4px_32px_rgba(0,0,0,0.10)] transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${showStickyBar ? 'translate-y-0' : 'translate-y-full'
                    }`}
            >
                <div className="max-w-[1600px] mx-auto px-5 md:px-12 py-3 md:py-4 flex items-center gap-4 md:gap-8">

                    {/* Product name + price */}
                    <div className="flex-1 min-w-0">
                        <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#0F0F10] truncate leading-snug">
                            Vintage Farmerke Uskog Kroja
                        </p>
                        <p className="text-xs md:text-sm text-[#7A7A7A] font-light tracking-widest mt-0.5">
                            89.00 KM
                        </p>
                    </div>

                    {/* Selected size — desktop only */}
                    <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                        <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A7A7A]">
                            Veličina:
                        </span>
                        {selectedSize ? (
                            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#0F0F10] border border-[#0F0F10] px-2.5 py-1">
                                {selectedSize}
                            </span>
                        ) : (
                            <span className="text-xs uppercase tracking-[0.2em] font-light text-[#737373]">
                                —
                            </span>
                        )}
                    </div>

                    {/* Selected size — mobile inline label */}
                    {selectedSize && (
                        <div className="md:hidden flex-shrink-0">
                            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#0F0F10] border border-[#0F0F10] px-2.5 py-1">
                                {selectedSize}
                            </span>
                        </div>
                    )}

                    {/* Add to Cart button */}
                    <button
                        onClick={handleAddToCart}
                        disabled={cartState !== 'idle'}
                        className={`flex-shrink-0 flex items-center justify-center gap-2 px-6 md:px-10 py-3.5 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300 border ${cartState === 'added'
                            ? 'bg-white text-[#0F0F10] border-[#0F0F10]'
                            : 'bg-[#0F0F10] text-white hover:bg-[#1A1A1D] border-transparent'
                            }`}
                    >
                        {cartState === 'idle' && (
                            <>
                                <ShoppingBagIcon className="h-3.5 w-3.5 hidden md:block" strokeWidth={1.5} />
                                Dodaj u Korpu
                            </>
                        )}
                        {cartState === 'adding' && (
                            <span className="flex items-center gap-2">
                                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                Dodajem...
                            </span>
                        )}
                        {cartState === 'added' && 'Dodano ✓'}
                    </button>
                </div>
            </div>

            {/* Size Guide Drawer Modal */}
            <div className={`fixed inset-0 z-[100] transition-opacity duration-500 ${isSizeGuideOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div
                    className="absolute inset-0 bg-black/20 backdrop-blur-sm"
                    onClick={() => setIsSizeGuideOpen(false)}
                />

                <div
                    ref={sizeGuideRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Vodič za veličine"
                    className={`absolute top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] flex flex-col ${isSizeGuideOpen ? 'translate-x-0' : 'translate-x-full'}`}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 md:px-10 py-8 border-b border-[#E5E5E5]">
                        <h3 className="font-heading font-bold text-lg md:text-xl uppercase tracking-[0.15em] text-[#0F0F10]">
                            Vodič Za Veličine
                        </h3>
                        <button
                            onClick={() => setIsSizeGuideOpen(false)}
                            aria-label="Zatvori vodič za veličine"
                            className="p-2 -mr-2 text-[#7A7A7A] hover:text-[#0F0F10] transition-colors focus-visible:ring-2 focus-visible:ring-[#0F0F10] focus-visible:ring-offset-2"
                        >
                            <XIcon className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto px-6 md:px-10 py-10">
                        <p className="text-sm text-[#7A7A7A] font-light leading-relaxed mb-8">
                            Naši krojevi su dizajnirani da odgovaraju standardnim veličinama. Za najpreciznije pristajanje, izmjerite se i uskladite sa našom tabelom ispod.
                        </p>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr>
                                        <th className="py-4 px-2 border-b border-[#0F0F10] text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F10]">EU Veličina</th>
                                        <th className="py-4 px-2 border-b border-[#0F0F10] text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F10]">Struk (cm)</th>
                                        <th className="py-4 px-2 border-b border-[#0F0F10] text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F10]">Kukovi (cm)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-[#E5E5E5]">
                                        <td className="py-4 px-2 text-xs font-bold text-[#0F0F10]">28</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">71 - 73.5</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">86 - 88.5</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E5E5]">
                                        <td className="py-4 px-2 text-xs font-bold text-[#0F0F10]">30</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">76 - 78.5</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">91 - 93.5</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E5E5]">
                                        <td className="py-4 px-2 text-xs font-bold text-[#0F0F10]">32</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">81 - 83.5</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">96 - 98.5</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E5E5]">
                                        <td className="py-4 px-2 text-xs font-bold text-[#0F0F10]">34</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">86 - 88.5</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">101 - 103.5</td>
                                    </tr>
                                    <tr>
                                        <td className="py-4 px-2 text-xs font-bold text-[#0F0F10]">36</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">91 - 93.5</td>
                                        <td className="py-4 px-2 text-xs font-light text-[#7A7A7A]">106 - 108.5</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-12 p-6 bg-[#F9F9F9]">
                            <h4 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-[#0F0F10] mb-3">
                                Kako se izmjeriti?
                            </h4>
                            <p className="text-xs text-[#7A7A7A] font-light leading-relaxed mb-4">
                                <strong className="text-[#0F0F10] font-bold">Struk:</strong> Izmjerite oko najužeg dijela struka, držeći metar ravno.
                            </p>
                            <p className="text-xs text-[#7A7A7A] font-light leading-relaxed">
                                <strong className="text-[#0F0F10] font-bold">Kukovi:</strong> Stanite spojenih nogu i izmjerite oko najšireg dijela kukova.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
