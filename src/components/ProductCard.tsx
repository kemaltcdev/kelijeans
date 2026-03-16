import { memo } from 'react';
import { HeartIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const CARD_WIDTHS = [200, 400, 600, 800];
const CARD_SIZES = '(max-width: 768px) 50vw, 25vw';

export interface ProductData {
    id: number | string;
    name: string;
    price: string;
    originalPrice?: string;
    image: string;
    hoverImage: string;
    badge: string | null;
}

interface ProductCardProps {
    product: ProductData;
    onQuickAdd: (product: ProductData) => void;
}

export const ProductCard = memo(function ProductCard({ product, onQuickAdd }: ProductCardProps) {
    const { toggleItem, isInWishlist } = useWishlist();
    const { toast } = useToast();
    const pid = String(product.id);
    const wishlisted = isInWishlist(pid);
    const isSale = product.badge === 'Sniženje' || product.badge === 'Sale';

    return (
        <Link to={`/product/${product.id}`} className="group relative cursor-pointer flex flex-col h-full">
            {/* Image */}
            <div className="relative overflow-hidden aspect-[3/4] mb-4 md:mb-5 bg-[#F5F5F5]">
                <img
                    src={product.image}
                    srcSet={unsplashSrcSet(product.image, CARD_WIDTHS)}
                    sizes={CARD_SIZES}
                    alt={product.name}
                    loading="lazy"
                    onError={handleImageError}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:opacity-0"
                />
                <img
                    src={product.hoverImage}
                    srcSet={unsplashSrcSet(product.hoverImage, CARD_WIDTHS)}
                    sizes={CARD_SIZES}
                    alt={`${product.name} lifestyle`}
                    loading="lazy"
                    onError={handleImageError}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2500ms] opacity-0 group-hover:opacity-100 group-hover:scale-[1.04]"
                />

                {/* Badge */}
                {product.badge && (
                    <div className={`absolute top-4 left-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 z-10 ${
                        isSale ? 'bg-[#D90429] text-white' : 'bg-white text-[#0F0F10]'
                    }`}>
                        {product.badge}
                    </div>
                )}

                {/* Wishlist */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleItem({ id: pid, name: product.name, price: product.price, image: product.image, hoverImage: product.hoverImage, badge: product.badge });
                        toast(wishlisted ? 'Uklonjeno iz Liste Želja' : 'Dodano u Listu Želja');
                    }}
                    className={`absolute top-4 right-4 transition-all bg-white p-2.5 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 -translate-y-1 group-hover:translate-y-0 focus-visible:translate-y-0 duration-400 z-10 focus-visible:ring-2 focus-visible:ring-[#0F0F10] focus-visible:ring-offset-2 ${
                        wishlisted ? 'text-[#D90429]' : 'text-[#0F0F10] hover:text-[#D90429]'
                    }`}
                    aria-label={wishlisted ? 'Ukloni iz liste želja' : 'Dodaj u listu želja'}
                >
                    <HeartIcon className="h-4 w-4" strokeWidth={1.5} fill={wishlisted ? 'currentColor' : 'none'} />
                </button>

                {/* Quick Add — Desktop */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onQuickAdd(product);
                    }}
                    className="hidden md:block absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 bg-[#0F0F10] text-white text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] py-4 transition-all duration-400 z-20 text-center hover:bg-[#1A1A1D]"
                >
                    Dodaj u Korpu
                </button>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-1.5 mt-auto">
                <h3 className="text-[10px] md:text-xs text-[#0F0F10] font-bold uppercase tracking-[0.2em] leading-snug group-hover:text-[#7A7A7A] transition-colors duration-300">
                    {product.name}
                </h3>
                <div className="flex items-center gap-2">
                    {product.originalPrice && (
                        <span className="text-[10px] md:text-xs text-[#737373] font-light tracking-widest line-through">
                            {product.originalPrice}
                        </span>
                    )}
                    <span className={`text-[10px] md:text-xs font-light tracking-widest ${product.originalPrice ? 'text-[#D90429]' : 'text-[#7A7A7A]'}`}>
                        {product.price}
                    </span>
                </div>
            </div>

            {/* Quick Add — Mobile */}
            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onQuickAdd(product);
                }}
                className="block md:hidden mt-4 bg-[#0F0F10] text-white text-[11px] font-bold uppercase tracking-[0.2em] py-3.5 w-full text-center hover:bg-[#1A1A1D] transition-colors duration-300"
            >
                Dodaj u Korpu
            </button>
        </Link>
    );
});
