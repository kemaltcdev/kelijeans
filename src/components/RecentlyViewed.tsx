import { useState } from 'react';
import { HeartIcon } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { QuickAddPopup } from './QuickAddPopup';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { handleImageError } from '../utils/imageFallback';

export function RecentlyViewed() {
    const { toggleItem, isInWishlist } = useWishlist();
    const { products: allViewed } = useRecentlyViewed();
    const { id: currentProductId } = useParams<{ id: string }>();

    // Exclude current product, show up to 4
    const products = allViewed
        .filter(p => p.id !== currentProductId)
        .slice(0, 4);

    const [quickAddProduct, setQuickAddProduct] = useState<{ id: string; name: string; price: string; image: string } | null>(null);

    if (products.length === 0) return null;

    return (
        <section className="py-16 md:py-24 bg-white border-t border-[#E5E5E5]">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 md:mb-16 gap-6">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-3">Istorija Pregleda</p>
                        <h2 className="font-heading text-2xl md:text-3xl uppercase tracking-tighter text-[#0F0F10] font-bold leading-tight">
                            Nedavno Pregledano
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-16 md:gap-x-8 md:gap-y-24">
                    {products.map((product) => (
                        <Link to={`/product/${product.id}`} key={product.id} className="group relative cursor-pointer flex flex-col h-full">
                            <div className="relative overflow-hidden aspect-[3/4] mb-4 md:mb-5 bg-[#F5F5F5]">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    onError={handleImageError}
                                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
                                />

                                <img
                                    src={product.hoverImage}
                                    alt={`${product.name} lifestyle`}
                                    loading="lazy"
                                    onError={handleImageError}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] opacity-0 group-hover:opacity-100 group-hover:scale-[1.03]"
                                />

                                {/* Badges */}
                                {product.badge && (
                                    <div className="absolute top-4 left-4 bg-white text-[#0F0F10] text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 z-10">
                                        {product.badge}
                                    </div>
                                )}

                                {/* Wishlist Button */}
                                <button
                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleItem({ id: product.id, name: product.name, price: product.price, image: product.image, hoverImage: product.hoverImage, badge: product.badge }); }}
                                    className={`absolute bottom-4 right-4 transition-colors bg-white p-2.5 opacity-100 md:opacity-0 group-hover:opacity-100 transform md:-translate-y-2 group-hover:translate-y-0 duration-500 z-10 ${isInWishlist(product.id) ? 'text-[#D90429]' : 'text-[#0F0F10] hover:text-[#D90429]'}`}
                                    aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                                >
                                    <HeartIcon className="h-4 w-4" strokeWidth={1.5} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                                </button>

                                {/* Quick Add Button Desktop */}
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setQuickAddProduct(product);
                                    }}
                                    className="hidden md:block absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 bg-[#0F0F10] text-white text-xs font-bold uppercase tracking-[0.2em] py-4 transition-all duration-400 z-20 text-center hover:bg-[#1A1A1D]"
                                >
                                    Dodaj u Korpu
                                </button>
                            </div>

                            <div className="flex flex-col gap-1.5 mt-auto">
                                <h3 className="text-[10px] md:text-xs text-[#0F0F10] font-bold uppercase tracking-[0.2em] leading-snug group-hover:text-[#7A7A7A] transition-colors duration-300">
                                    {product.name}
                                </h3>
                                <p className="text-xs text-[#7A7A7A] font-light tracking-wide">{product.price}</p>
                            </div>

                            {/* Quick Add Button Mobile */}
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setQuickAddProduct(product);
                                }}
                                className="block md:hidden mt-4 bg-[#0F0F10] text-white text-xs font-bold uppercase tracking-[0.2em] py-3.5 w-full text-center hover:bg-[#1A1A1D] transition-colors duration-300"
                            >
                                Dodaj u Korpu
                            </button>
                        </Link>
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
