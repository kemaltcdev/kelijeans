import { useState, useRef, useCallback } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ZoomInIcon } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';
import { ImageLightbox } from './ImageLightbox';

const GALLERY_WIDTHS = [400, 800, 1200, 1600];
const GALLERY_SIZES = '(max-width: 1024px) 100vw, 55vw';

const images = [
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&q=80",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&q=80",
    "https://images.unsplash.com/photo-1489987707023-afc827081fac?w=1200&q=80",
    "https://images.unsplash.com/photo-1584865288642-42078afe6942?w=1200&q=80"
];

export function ProductGallery() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const scrollAmount = current.clientWidth;
            current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            scroll('left');
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            scroll('right');
        }
    }, []);

    return (
        <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Galerija proizvoda"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="w-full relative group"
        >
            {/* Unified Carousel for Desktop and Mobile - one scrolling box */}
            <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] bg-[#F5F5F5] transition-all scroll-smooth"
            >
                {images.map((src, idx) => (
                    <button
                        type="button"
                        key={idx}
                        onClick={() => setLightboxIndex(idx)}
                        className="w-full flex-none snap-center aspect-[4/5] lg:aspect-[3/4] bg-[#F5F5F5] cursor-zoom-in relative"
                        aria-label={`Uvećaj sliku ${idx + 1}`}
                    >
                        <img
                            src={src}
                            srcSet={unsplashSrcSet(src, GALLERY_WIDTHS)}
                            sizes={GALLERY_SIZES}
                            alt={`Product view ${idx + 1}`}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            onError={handleImageError}
                            className="w-full h-full object-cover"
                            draggable={false}
                        />
                        <span className="absolute bottom-4 right-4 w-10 h-10 bg-white/70 backdrop-blur-sm flex items-center justify-center text-[#0F0F10] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            <ZoomInIcon className="w-4 h-4" strokeWidth={1.5} />
                        </span>
                    </button>
                ))}
            </div>

            {/* Desktop Navigation Arrows - appear on hover */}
            <button
                onClick={() => scroll('left')}
                className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/70 backdrop-blur items-center justify-center text-[#0F0F10] opacity-0 group-hover:opacity-100 transition-all hover:bg-white border border-transparent hover:border-[#0F0F10]"
                aria-label="Prethodna slika"
            >
                <ChevronLeftIcon className="w-6 h-6" strokeWidth={1} />
            </button>
            <button
                onClick={() => scroll('right')}
                className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/70 backdrop-blur items-center justify-center text-[#0F0F10] opacity-0 group-hover:opacity-100 transition-all hover:bg-white border border-transparent hover:border-[#0F0F10]"
                aria-label="Sljedeća slika"
            >
                <ChevronRightIcon className="w-6 h-6" strokeWidth={1} />
            </button>

            {/* Mobile Carousel Indicators */}
            <div className="flex lg:hidden justify-center items-center gap-1.5 mt-4 px-6 md:px-0">
                {images.map((_, idx) => (
                    <div key={idx} className={`h-[2px] transition-all ${idx === 0 ? 'w-8 bg-[#0F0F10]' : 'w-4 bg-[#E5E5E5]'}`} />
                ))}
            </div>

            {/* Lightbox */}
            {lightboxIndex !== null && (
                <ImageLightbox
                    images={images}
                    initialIndex={lightboxIndex}
                    onClose={() => setLightboxIndex(null)}
                />
            )}
        </div>
    );
}
