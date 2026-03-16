import { useEffect, useState, useMemo } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProductGallery } from '../components/ProductGallery.tsx';
import { ProductInfo } from '../components/ProductInfo.tsx';
import { RelatedProducts } from '../components/RelatedProducts.tsx';
import { RecentlyViewed } from '../components/RecentlyViewed.tsx';
import { StyleItWith } from '../components/StyleItWith.tsx';
import { ProductTabs } from '../components/ProductTabs.tsx';
import { ScrollReveal } from '../components/ScrollReveal.tsx';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { ProductPageSkeleton } from '../components/Skeletons';

export function ProductPage() {
    const productName = 'Vintage Farmerke Uskog Kroja';
    const productImage = 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80';

    const productJsonLd = useMemo(() => ({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: productName,
        image: productImage,
        description: 'Premium vintage farmerke uskog kroja iz KELI JEANS kolekcije. 98% pamuk, 2% elastin.',
        brand: { '@type': 'Brand', name: 'KELI JEANS' },
        offers: {
            '@type': 'Offer',
            price: '89.00',
            priceCurrency: 'BAM',
            availability: 'https://schema.org/InStock',
            seller: { '@type': 'Organization', name: 'KELI JEANS' },
        },
    }), []);

    usePageMeta(productName, `Kupite ${productName} — premium denim iz KELI JEANS kolekcije. Besplatna dostava iznad 99 KM.`, {
        ogImage: productImage,
        ogType: 'product',
        jsonLd: productJsonLd,
    });

    const { trackProduct } = useRecentlyViewed();
    const [isLoading, setIsLoading] = useState(true);

    // Track this product as viewed
    useEffect(() => {
        trackProduct({
            id: '1',
            name: 'Vintage Farmerke Uskog Kroja',
            price: '89.00 KM',
            image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
            hoverImage: 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80',
            badge: 'Novo',
        });
    }, [trackProduct]);

    useEffect(() => {
        setIsLoading(true);
        const t = setTimeout(() => setIsLoading(false), 500);
        return () => clearTimeout(t);
    }, []);

    return (
        <div className="min-h-screen bg-white text-[#0F0F10] font-sans">
            {/* Nav */}
            <AnnouncementBar />
            <Header />

            {/* Main Product Area Split Layout */}
            <main id="main-content" className="max-w-[1600px] mx-auto w-full px-0 md:px-6 lg:px-12 mt-6 md:mt-10 relative z-40">
                {/* Breadcrumbs */}
                <div className="hidden md:block px-6 md:px-8 lg:px-0 mb-8">
                    <Breadcrumbs items={[
                        { label: 'Farmerke', to: '/shop/farmerke' },
                        { label: 'Vintage Farmerke Uskog Kroja' },
                    ]} />
                </div>

                {isLoading ? (
                    <ProductPageSkeleton />
                ) : (
                    <div className="flex flex-col lg:flex-row w-full items-start">
                        {/* Left: Gallery */}
                        <div className="w-full lg:w-[55%] xl:w-[60%] flex-shrink-0">
                            <ProductGallery />
                        </div>

                        {/* Right: Product Info (Sticky on Desktop) */}
                        <div className="w-full lg:w-[45%] xl:w-[40%] px-6 md:px-8 lg:px-16 py-8 lg:py-12 flex-shrink-0 lg:sticky lg:top-[128px]">
                            <ProductInfo />
                        </div>
                    </div>
                )}
            </main>

            {/* Product Tabs — Opis, Specifikacije, Recenzije */}
            <ScrollReveal><ProductTabs /></ScrollReveal>

            {/* Editorial Cross-Sell */}
            <ScrollReveal><StyleItWith /></ScrollReveal>

            {/* Recommended Products Carousel */}
            <ScrollReveal><RelatedProducts /></ScrollReveal>

            {/* Recently Viewed Products */}
            <ScrollReveal><RecentlyViewed /></ScrollReveal>

            {/* Footer */}
            <Footer />
        </div>
    );
}
