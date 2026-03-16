import { StarIcon } from 'lucide-react';

const reviews = [
    {
        id: 1,
        name: 'Amina H.',
        date: '28. feb. 2026.',
        rating: 5,
        size: '30',
        text: 'Odlične farmerke! Savršeno pristaju, materijal je kvalitetan i udoban za cijeli dan. Vintage pranje izgleda baš kao na slikama. Definitivno ću naručiti još jedan par.',
    },
    {
        id: 2,
        name: 'Marko T.',
        date: '15. feb. 2026.',
        rating: 4,
        size: '34',
        text: 'Vrlo zadovoljan kvalitetom i krojem. Jedina primjedba je što su trebale dan-dva nošenja da se prilagode, ali sada su savršene. Dostava je bila brza.',
    },
    {
        id: 3,
        name: 'Lejla M.',
        date: '02. feb. 2026.',
        rating: 5,
        size: '28',
        text: 'Najbolje farmerke koje sam ikada kupila! Kroj je savršen, materijal se ne razvlači, a vintage izgled je prelijep. Hvala KELI JEANS na kvalitetu!',
    },
    {
        id: 4,
        name: 'Edin K.',
        date: '20. jan. 2026.',
        rating: 4,
        size: '32',
        text: 'Solidne farmerke za svakodnevno nošenje. Udobne su i dobro izgledaju. Preporučujem svima koji traže kvalitetan denim po fer cijeni.',
    },
];

const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

function Stars({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: 5 }, (_, i) => (
                <StarIcon
                    key={i}
                    className={`w-3.5 h-3.5 ${i < count ? 'text-[#0F0F10] fill-[#0F0F10]' : 'text-[#E5E5E5]'}`}
                    strokeWidth={1.5}
                />
            ))}
        </div>
    );
}

export function ProductTabs() {
    return (
        <section className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-12 py-16 md:py-24">
            {/* Section header */}
            <div className="border-b border-[#E5E5E5] pb-4 mb-10 md:mb-14 flex items-baseline justify-between">
                <h2 className="font-heading text-xl md:text-2xl font-bold uppercase tracking-[0.1em] text-[#0F0F10]">
                    Recenzije
                    <span className="ml-3 text-sm font-light text-[#7A7A7A] tracking-normal normal-case">
                        ({reviews.length})
                    </span>
                </h2>
                <div className="hidden sm:flex items-center gap-3">
                    <Stars count={Math.round(Number(avgRating))} />
                    <span className="text-sm font-light text-[#7A7A7A]">{avgRating} / 5</span>
                </div>
            </div>

            {/* Summary — mobile */}
            <div className="flex sm:hidden flex-col gap-2 mb-10 pb-8 border-b border-[#E5E5E5]">
                <div className="flex items-baseline gap-3">
                    <span className="font-heading text-4xl font-bold text-[#0F0F10] tracking-tight">{avgRating}</span>
                    <span className="text-sm text-[#7A7A7A] font-light">/ 5</span>
                </div>
                <Stars count={Math.round(Number(avgRating))} />
                <p className="text-xs text-[#7A7A7A] font-light mt-1">
                    Na osnovu {reviews.length} recenzije
                </p>
            </div>

            {/* Review list */}
            <div className="max-w-[800px] space-y-0">
                {reviews.map((review) => (
                    <div key={review.id} className="py-8 border-b border-[#F0F0F0] last:border-b-0 first:pt-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 bg-[#0F0F10] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-[#0F0F10]">{review.name}</p>
                                    <p className="text-[10px] text-[#737373] font-light uppercase tracking-[0.1em]">
                                        Veličina: {review.size} · {review.date}
                                    </p>
                                </div>
                            </div>
                            <Stars count={review.rating} />
                        </div>
                        <p className="text-sm text-[#7A7A7A] font-light leading-relaxed pl-12">
                            {review.text}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
