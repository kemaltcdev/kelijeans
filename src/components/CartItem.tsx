import { memo } from 'react';
import { MinusIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { handleImageError } from '../utils/imageFallback';

interface CartItemProps {
    item: {
        id: string;
        name: string;
        priceDisplay: string;
        size: string;
        image: string;
        quantity: number;
    }
}

export const CartItem = memo(function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeItem } = useCart();

    return (
        <div className="flex gap-4 md:gap-8 py-6 md:py-8 border-b border-[#E5E5E5] group">

            {/* Image (Left) */}
            <div className="w-[110px] md:w-[160px] flex-shrink-0 bg-[#F5F5F5]">
                <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={handleImageError}
                    className="w-full h-auto aspect-[3/4] object-cover"
                />
            </div>

            {/* Details (Right) */}
            <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="text-xs md:text-sm text-[#0F0F10] uppercase font-bold tracking-[0.1em] pr-4 max-w-[80%] leading-snug">
                            {item.name}
                        </h3>
                        <p className="text-xs md:text-sm text-[#0F0F10] font-light flex-shrink-0">
                            {item.priceDisplay}
                        </p>
                    </div>
                    <p className="text-[10px] md:text-xs text-[#7A7A7A] uppercase tracking-[0.1em] mt-2">
                        Veličina: {item.size}
                    </p>
                </div>

                <div className="flex items-end justify-between mt-6">
                    {/* Quantity Control */}
                    <div className="flex items-center border border-[#E5E5E5] text-[#0F0F10]">
                        <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="w-9 h-9 flex items-center justify-center hover:bg-[#F5F5F5] transition-colors disabled:opacity-30"
                        >
                            <MinusIcon className="h-3 w-3" strokeWidth={2} />
                        </button>
                        <span className="text-xs font-light w-8 text-center border-x border-[#E5E5E5] h-9 flex items-center justify-center">{item.quantity}</span>
                        <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            disabled={item.quantity >= 10}
                            className="w-9 h-9 flex items-center justify-center hover:bg-[#F5F5F5] transition-colors disabled:opacity-30"
                        >
                            <PlusIcon className="h-3 w-3" strokeWidth={2} />
                        </button>
                    </div>

                    {/* Remove UI */}
                    <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="flex items-center gap-1.5 text-[10px] text-[#7A7A7A] uppercase font-bold tracking-[0.2em] hover:text-[#0F0F10] transition-colors"
                    >
                        <Trash2Icon className="h-3 w-3" strokeWidth={1.5} />
                        Ukloni
                    </button>
                </div>
            </div>

        </div>
    );
});
