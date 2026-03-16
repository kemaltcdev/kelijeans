import { useState, useEffect } from 'react';
import { XIcon } from 'lucide-react';
import { useToast } from '../context/ToastContext.tsx';
import { useCart } from '../context/CartContext';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { handleImageError } from '../utils/imageFallback';

interface Product {
    id: number | string;
    name: string;
    price: string;
    image: string;
}

interface QuickAddPopupProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product;
}

export function QuickAddPopup({ isOpen, onClose, product }: QuickAddPopupProps) {
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
    const sizes = ['28', '30', '32', '34', '36'];
    const { toast } = useToast();
    const { addItem } = useCart();
    const trapRef = useFocusTrap(isOpen, onClose);

    useEffect(() => {
        if (!isOpen) {
            setSelectedSize(null);
            setCartState('idle');
        }
    }, [isOpen]);

    const handleAddToCart = () => {
        if (!selectedSize) {
            toast('Odaberite veličinu', 'error');
            return;
        }
        if (cartState !== 'idle') return;

        setCartState('adding');
        setTimeout(() => {
            const priceNum = parseFloat(product.price.replace(/[^\d.]/g, '')) || 0;
            addItem({
                id: String(product.id),
                name: product.name,
                price: priceNum,
                priceDisplay: product.price,
                size: selectedSize!,
                image: product.image,
            });
            setCartState('added');
            toast('Dodano u korpu');
            setTimeout(() => {
                onClose();
            }, 1000);
        }, 800);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center pointer-events-auto">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div
                ref={trapRef}
                role="dialog"
                aria-modal="true"
                aria-label="Brzo dodavanje u korpu"
                className="relative w-full sm:w-[400px] bg-white transform transition-transform duration-300 translate-y-0 sm:scale-100 shadow-2xl"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-[#7A7A7A] hover:text-[#0F0F10] transition-colors z-10 bg-white/80 rounded-full"
                >
                    <XIcon className="w-4 h-4" />
                </button>

                <div className="flex flex-col">
                    {/* Header: Product Info (Minimal) */}
                    <div className="flex items-center gap-4 p-6 border-b border-[#E5E5E5]">
                        <div className="w-16 h-20 bg-[#F5F5F5] flex-shrink-0">
                            <img src={product.image} alt={product.name} loading="lazy" onError={handleImageError} className="w-full h-full object-cover mix-blend-darken" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#0F0F10] leading-snug">
                                {product.name}
                            </h3>
                            <p className="text-xs font-light text-[#7A7A7A] tracking-widest">{product.price}</p>
                        </div>
                    </div>

                    {/* Body: Size Selection */}
                    <div className="p-6">
                        <div className="flex justify-between items-end mb-4">
                            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#0F0F10]">
                                Odaberi Veličinu
                            </span>
                        </div>

                        <div className="grid grid-cols-5 gap-2 mb-8">
                            {sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`py-3 text-[10px] font-bold transition-colors border ${selectedSize === size
                                        ? 'bg-[#0F0F10] text-white border-[#0F0F10]'
                                        : 'bg-transparent text-[#0F0F10] border-[#E5E5E5] hover:border-[#0F0F10]'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>

                        {/* CTA */}
                        <button
                            onClick={handleAddToCart}
                            disabled={cartState !== 'idle'}
                            className={`w-full flex justify-center items-center py-4 uppercase tracking-[0.25em] font-bold text-[10px] transition-all duration-300 border ${cartState === 'added'
                                ? 'bg-white text-[#0F0F10] border-[#0F0F10]'
                                : 'bg-[#0F0F10] text-white hover:bg-[#1A1A1D] border-transparent'
                                }`}
                        >
                            {cartState === 'idle' && 'DODAJ U KORPU'}
                            {cartState === 'adding' && (
                                <span className="flex items-center gap-2">
                                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Dodajem...
                                </span>
                            )}
                            {cartState === 'added' && 'DODANO ✓'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
