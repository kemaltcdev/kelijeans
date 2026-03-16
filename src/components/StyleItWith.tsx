import { Link } from 'react-router-dom';
import { handleImageError } from '../utils/imageFallback';

const outfitItems = [
    {
        id: 1,
        name: 'Oversize Majica',
        price: '45.00 KM',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
        type: 'Majica'
    },
    {
        id: 2,
        name: 'Klasični Kožni Kaiš',
        price: '35.00 KM',
        image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&q=80',
        type: 'Dodatak'
    }
];

export function StyleItWith() {
    return (
        <section className="py-24 md:py-32 bg-[#F5F5F5] border-t border-[#E5E5E5]">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 md:mb-16 gap-6">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-3">Kompletni Look</p>
                        <h2 className="font-heading text-2xl md:text-3xl uppercase tracking-tighter text-[#0F0F10] font-bold leading-tight">
                            Kombinuj Sa
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                    {outfitItems.map((item) => (
                        <Link to={`/product/${item.id}`} key={item.id} className="group flex items-center gap-6 p-4 bg-white hover:bg-[#F5F5F5] transition-colors cursor-pointer border border-transparent hover:border-[#E5E5E5]">
                            <div className="w-20 md:w-24 aspect-[3/4] bg-[#E5E5E5] flex-shrink-0 overflow-hidden mix-blend-darken">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    loading="lazy"
                                    onError={handleImageError}
                                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5 flex-1">
                                <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A]">
                                    {item.type}
                                </span>
                                <h4 className="text-[10px] md:text-xs font-bold text-[#0F0F10] uppercase tracking-widest relative">
                                    <span className="relative z-10 group-hover:text-black transition-colors">{item.name}</span>
                                    <span className="absolute left-0 bottom-[-2px] w-full h-[1px] bg-black origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"></span>
                                </h4>
                                <p className="text-[10px] md:text-xs text-[#7A7A7A] font-light tracking-widest">
                                    {item.price}
                                </p>
                            </div>
                            <span className="hidden sm:block text-[10px] font-bold tracking-[0.1em] text-[#C0C0C0] group-hover:text-[#0F0F10] transition-colors duration-300 flex-shrink-0">
                                →
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
