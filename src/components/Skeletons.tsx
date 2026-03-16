/** Reusable skeleton primitives and composed skeletons for loading states. */

function Bone({ className = '' }: { className?: string }) {
    return <div className={`bg-[#EBEBEB] animate-pulse motion-reduce:animate-none ${className}`} />;
}

/* ── Component-level skeletons (used inside pages for internal loading) ── */

/** Matches ProductCard layout: image (3:4) + name + price + mobile CTA */
export function ProductCardSkeleton() {
    return (
        <div className="flex flex-col h-full">
            <Bone className="aspect-[3/4] mb-4 md:mb-5 w-full" />
            <div className="flex flex-col gap-2 mt-auto">
                <Bone className="h-3 w-3/4" />
                <Bone className="h-3 w-1/3" />
            </div>
            <Bone className="block md:hidden mt-4 h-11 w-full" />
        </div>
    );
}

/** Grid of ProductCardSkeletons — pass count (default 8) */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-16 md:gap-x-8 md:gap-y-24">
            {Array.from({ length: count }).map((_, i) => (
                <ProductCardSkeleton key={i} />
            ))}
        </div>
    );
}

/** Matches ProductPage split layout: gallery left + info right (used inside ProductPage) */
export function ProductPageSkeleton() {
    return (
        <div className="flex flex-col lg:flex-row w-full items-start">
            {/* Gallery */}
            <div className="w-full lg:w-[55%] xl:w-[60%] flex-shrink-0">
                <Bone className="w-full aspect-[4/5] lg:aspect-[3/4]" />
            </div>

            {/* Info */}
            <div className="w-full lg:w-[45%] xl:w-[40%] px-6 md:px-8 lg:px-16 py-8 lg:py-12 flex-shrink-0">
                {/* Badges */}
                <div className="flex gap-3 mb-6">
                    <Bone className="h-7 w-16" />
                    <Bone className="h-7 w-28" />
                </div>
                {/* Title */}
                <Bone className="h-10 w-4/5 mb-3" />
                <Bone className="h-6 w-1/3 mb-10" />

                {/* Description */}
                <div className="flex flex-col gap-2 mb-10">
                    <Bone className="h-3 w-full" />
                    <Bone className="h-3 w-full" />
                    <Bone className="h-3 w-2/3" />
                </div>

                {/* Size selector */}
                <Bone className="h-4 w-32 mb-4" />
                <div className="grid grid-cols-5 gap-2 mb-12">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Bone key={i} className="h-12" />
                    ))}
                </div>

                {/* Add to cart */}
                <div className="flex gap-3 mb-12">
                    <Bone className="flex-1 h-14" />
                    <Bone className="w-[60px] h-14" />
                </div>

                {/* Trust rows */}
                <div className="flex flex-col gap-0 border-t border-[#E5E5E5]">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 py-4 border-b border-[#E5E5E5]">
                            <Bone className="w-4 h-4 rounded-full flex-shrink-0" />
                            <Bone className="h-3 w-48" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/** Matches CartItem layout: image + details */
export function CartItemSkeleton() {
    return (
        <div className="flex gap-4 md:gap-8 py-6 md:py-8 border-b border-[#E5E5E5]">
            <Bone className="w-[110px] md:w-[160px] flex-shrink-0 aspect-[3/4]" />
            <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                    <div className="flex justify-between items-start mb-3">
                        <Bone className="h-3.5 w-3/5" />
                        <Bone className="h-3.5 w-16" />
                    </div>
                    <Bone className="h-3 w-20 mt-2" />
                </div>
                <div className="flex items-end justify-between mt-6">
                    <Bone className="h-9 w-[108px]" />
                    <Bone className="h-4 w-16" />
                </div>
            </div>
        </div>
    );
}

/* ── Full-page skeletons (used as Suspense fallbacks in App.tsx) ── */

/** Shared header skeleton: announcement bar + nav */
function HeaderSkeleton() {
    return (
        <>
            <Bone className="h-[37px] w-full" />
            <div className="h-[65px] border-b border-[#E5E5E5] flex items-center px-6 md:px-12">
                <Bone className="h-6 w-24" />
                <div className="hidden md:flex gap-8 ml-auto">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Bone key={i} className="h-3 w-16" />
                    ))}
                </div>
                <div className="flex gap-4 ml-auto md:ml-8">
                    <Bone className="h-5 w-5 rounded-full" />
                    <Bone className="h-5 w-5 rounded-full" />
                </div>
            </div>
        </>
    );
}

/** Full-page skeleton for Shop route: header + title + filter bar + product grid */
export function ShopPageSkeleton() {
    return (
        <div role="status" aria-label="Učitavanje stranice" className="min-h-screen bg-white flex flex-col">
            <HeaderSkeleton />
            <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 py-16 md:py-24 border-b border-[#E5E5E5]">
                <Bone className="h-3 w-36 mb-4" />
                <Bone className="h-14 md:h-20 w-72 md:w-96 mb-6" />
                <Bone className="h-4 w-64 md:w-80" />
            </div>
            <div className="h-[52px] border-b border-[#E5E5E5] flex items-center px-6 md:px-12 max-w-[1400px] mx-auto w-full gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Bone key={i} className="h-3 w-20" />
                ))}
            </div>
            <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 py-8 md:py-16">
                <ProductGridSkeleton count={8} />
            </div>
        </div>
    );
}

/** Full-page skeleton for Product route: header + split gallery/info layout */
export function ProductPageFullSkeleton() {
    return (
        <div role="status" aria-label="Učitavanje stranice" className="min-h-screen bg-white">
            <HeaderSkeleton />
            <div className="max-w-[1600px] mx-auto w-full px-0 md:px-6 lg:px-12 mt-6 md:mt-10">
                <ProductPageSkeleton />
            </div>
        </div>
    );
}

/** Full-page skeleton for auth routes (Login, Register, etc.): split layout */
export function AuthPageSkeleton() {
    return (
        <div role="status" aria-label="Učitavanje stranice" className="min-h-screen bg-white flex flex-col md:flex-row">
            <div className="hidden md:block md:w-[45%] lg:w-[40%] bg-[#0F0F10] flex-shrink-0" />
            <div className="flex-1 flex flex-col min-h-screen md:min-h-0">
                <div className="flex items-center px-6 py-6 md:hidden border-b border-[#E5E5E5]">
                    <Bone className="h-7 w-24" />
                </div>
                <div className="flex-1 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16">
                    <div className="w-full max-w-[440px]">
                        <Bone className="h-3 w-36 mb-4" />
                        <Bone className="h-12 w-56 mb-10" />
                        <div className="flex flex-col gap-5">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="flex flex-col gap-2">
                                    <Bone className="h-3 w-24" />
                                    <Bone className="h-[50px] w-full" />
                                </div>
                            ))}
                            <Bone className="h-[52px] w-full mt-2" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/** Full-page skeleton for content pages (About, FAQ, Contact, etc.): header + title + paragraphs */
export function ContentPageSkeleton() {
    return (
        <div role="status" aria-label="Učitavanje stranice" className="min-h-screen bg-white flex flex-col">
            <HeaderSkeleton />
            <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 py-16 md:py-24">
                <Bone className="h-3 w-36 mb-4" />
                <Bone className="h-12 md:h-16 w-64 md:w-80 mb-6" />
                <Bone className="h-4 w-full max-w-md mb-16" />
                <div className="flex flex-col gap-3 max-w-2xl">
                    <Bone className="h-3 w-full" />
                    <Bone className="h-3 w-full" />
                    <Bone className="h-3 w-5/6" />
                    <Bone className="h-3 w-full mt-4" />
                    <Bone className="h-3 w-full" />
                    <Bone className="h-3 w-3/4" />
                </div>
            </div>
        </div>
    );
}

/** Full-page skeleton for Cart: header + title + cart items + summary */
export function CartPageSkeleton() {
    return (
        <div role="status" aria-label="Učitavanje stranice" className="min-h-screen bg-white flex flex-col">
            <HeaderSkeleton />
            <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 py-16 md:py-24">
                <Bone className="h-3 w-36 mb-4" />
                <Bone className="h-10 w-48 mb-4" />
                <Bone className="h-4 w-64 mb-14" />
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
                    <div className="flex-1">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <CartItemSkeleton key={i} />
                        ))}
                    </div>
                    <div className="w-full lg:w-[380px] flex-shrink-0">
                        <Bone className="h-[300px] w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
}
