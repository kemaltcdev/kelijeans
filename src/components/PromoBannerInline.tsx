import { Link } from 'react-router-dom';
import { handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const PROMO_WIDTHS = [400, 800, 1200];
const PROMO_SIZES = '(max-width: 768px) 100vw, 50vw';

export function PromoBannerInline() {
    return (
        <div className="col-span-2 md:col-span-3 lg:col-span-4 w-full bg-[#F5F5F5] my-8 overflow-hidden relative group">
            <div className="flex flex-col md:flex-row min-h-[400px] md:min-h-[500px]">
                {/* Image Section */}
                <div className="w-full md:w-1/2 h-[300px] md:h-auto relative overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=1200&q=80"
                        srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=1200&q=80', PROMO_WIDTHS)}
                        sizes={PROMO_SIZES}
                        alt="Nova Kolekcija Kampanja"
                        loading="lazy"
                        onError={handleImageError}
                        className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
                    />
                </div>

                {/* Text Section */}
                <div className="w-full md:w-1/2 flex flex-col items-center justify-center text-center p-12 md:p-20 bg-[#0F0F10] text-white">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 block text-[#E5E5E5]">
                        Kolekcija Proljeće
                    </span>
                    <h3 className="font-heading text-2xl md:text-3xl font-bold uppercase tracking-[0.1em] mb-6 leading-tight max-w-sm">
                        Otkrijte Novu Liniju Teksasa
                    </h3>
                    <p className="text-sm font-light text-[#E5E5E5] mb-10 max-w-md leading-relaxed">
                        Redefinisani krojevi sa premium materijalima. Svakodnevni luksuz za modernog muškarca.
                    </p>
                    <Link
                        to="/shop"
                        className="text-[10px] uppercase font-bold tracking-[0.2em] border-b border-white pb-1 hover:text-[#7A7A7A] hover:border-[#7A7A7A] transition-colors"
                    >
                        Istraži Više &rarr;
                    </Link>
                </div>
            </div>
        </div>
    );
}
