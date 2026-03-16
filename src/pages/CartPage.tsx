import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { ShoppingBagIcon } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { CartItem } from '../components/CartItem.tsx';
import { OrderSummary } from '../components/OrderSummary.tsx';
import { RelatedProducts } from '../components/RelatedProducts.tsx';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCart } from '../context/CartContext';

export function CartPage() {
    usePageMeta('Korpa', 'Pregledajte artikle u vašoj korpi i završite kupovinu na KELI JEANS.');
    const { items } = useCart();
    const isEmpty = items.length === 0;

    return (
        <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
            <AnnouncementBar />
            <Header />

            <main id="main-content" className="flex-1 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
                <div className="hidden md:block mb-8">
                    <Breadcrumbs items={[{ label: 'Korpa' }]} />
                </div>
                {/* Page Header */}
                <div className="mb-14 md:mb-20 border-b border-[#E5E5E5] pb-10">
                    <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-4">
                        Keli Jeans — Kupovina
                    </p>
                    <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] mb-4 leading-tight">
                        Vaša Korpa
                    </h1>
                    <p className="text-[#7A7A7A] text-sm font-light tracking-wide">
                        {isEmpty ? 'Vaša korpa je trenutno prazna.' : 'Pregledajte artikle prije završetka kupovine.'}
                    </p>
                </div>

                {/* Empty State */}
                {isEmpty ? (
                    <div className="flex flex-col items-center justify-center py-24 md:py-40 text-center">
                        <div className="w-16 h-16 border border-[#E5E5E5] flex items-center justify-center mb-8">
                            <ShoppingBagIcon className="h-6 w-6 text-[#C0C0C0]" strokeWidth={1.5} />
                        </div>
                        <h2 className="font-heading font-bold text-base md:text-lg uppercase tracking-[0.2em] text-[#0F0F10] mb-3">
                            Korpa je prazna.
                        </h2>
                        <p className="text-sm text-[#7A7A7A] font-light tracking-wide mb-10 max-w-sm">
                            Izgleda da još niste dodali ništa u korpu. Istražite našu kolekciju i pronađite nešto za sebe.
                        </p>
                        <Link
                            to="/shop"
                            className="border border-[#0F0F10] text-[#0F0F10] text-xs font-bold uppercase tracking-[0.25em] px-10 py-4 hover:bg-[#0F0F10] hover:text-white transition-colors duration-300"
                        >
                            Istraži Proizvode
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative items-start">
                        {/* Left side: Cart Items */}
                        <div className="w-full lg:flex-1">
                            <div className="border-t border-[#E5E5E5]">
                                {items.map(item => (
                                    <CartItem key={`${item.id}-${item.size}`} item={item} />
                                ))}
                            </div>
                        </div>

                        {/* Right side: Order Summary */}
                        <div className="w-full lg:w-[380px] xl:w-[420px] lg:flex-shrink-0">
                            <OrderSummary />
                        </div>
                    </div>
                )}
            </main>

            {/* Cross-selling Section */}
            <div className="mt-12 md:mt-24 border-t border-[#E5E5E5] pt-12 md:pt-20">
                <RelatedProducts />
            </div>

            <Footer />
        </div>
    );
}
