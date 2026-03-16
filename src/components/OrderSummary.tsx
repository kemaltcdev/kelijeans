import { Link } from 'react-router-dom';
import { LockIcon, ShieldCheckIcon, TruckIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function OrderSummary() {
    const { subtotal, subtotalDisplay } = useCart();
    const isFreeShipping = subtotal >= 99;
    const totalDisplay = subtotalDisplay;

    return (
        <div className="bg-[#F9F9F9] p-6 md:p-8 lg:p-10 sticky top-[120px]">
            <h2 className="text-sm uppercase font-bold tracking-[0.2em] mb-8 pb-4 border-b border-[#E5E5E5]">
                Pregled Narudžbe
            </h2>

            <div className="flex flex-col gap-4 mb-8">
                <div className="flex justify-between text-sm font-light">
                    <span className="text-[#7A7A7A]">Međuzbir</span>
                    <span className="text-[#0F0F10]">{subtotalDisplay}</span>
                </div>
                <div className="flex justify-between text-sm font-light">
                    <span className="text-[#7A7A7A]">Isporuka</span>
                    <span className="text-[#0F0F10]">{isFreeShipping ? 'Besplatno' : 'Obračunava se'}</span>
                </div>
            </div>

            <div className="flex justify-between items-center text-base font-bold uppercase tracking-[0.1em] border-t border-[#E5E5E5] pt-6 mb-8">
                <span>Ukupno</span>
                <span>{totalDisplay}</span>
            </div>

            <Link
                to="/checkout"
                className="w-full bg-[#0F0F10] text-white py-5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors mb-8 flex justify-center items-center"
            >
                NASTAVI NA PLAĆANJE
            </Link>

            {/* Trust Badges */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-[#7A7A7A]">
                    <TruckIcon className="w-4 h-4 stroke-[1.5]" />
                    <span className="text-xs uppercase tracking-[0.1em]">Besplatna dostava iznad 99 KM</span>
                </div>
                <div className="flex items-center gap-3 text-[#7A7A7A]">
                    <ShieldCheckIcon className="w-4 h-4 stroke-[1.5]" />
                    <span className="text-xs uppercase tracking-[0.1em]">Zamjena unutar 7 dana</span>
                </div>
                <div className="flex items-center gap-3 text-[#7A7A7A]">
                    <LockIcon className="w-4 h-4 stroke-[1.5]" />
                    <span className="text-xs uppercase tracking-[0.1em]">Sigurno plaćanje</span>
                </div>
            </div>
        </div>
    );
}
