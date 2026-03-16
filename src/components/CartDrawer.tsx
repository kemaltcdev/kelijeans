import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { XIcon, MinusIcon, PlusIcon, Trash2Icon, ShoppingBagIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { handleImageError } from '../utils/imageFallback';

export function CartDrawer() {
  const {
    items, isDrawerOpen, closeDrawer,
    updateQuantity, removeItem, itemCount, subtotalDisplay,
  } = useCart();
  const location = useLocation();
  const drawerRef = useFocusTrap(isDrawerOpen, closeDrawer);

  // Close on route change
  useEffect(() => {
    closeDrawer();
  }, [location.pathname, closeDrawer]);

  // Body scroll lock
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isDrawerOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[100] bg-black/40 transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal={isDrawerOpen ? true : undefined}
        aria-label="Korpa"
        aria-hidden={!isDrawerOpen}
        className={`fixed top-0 right-0 z-[101] h-full w-full max-w-[420px] bg-white shadow-[-8px_0_32px_rgba(0,0,0,0.1)] flex flex-col transition-transform duration-300 ease-out ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5E5E5] flex-shrink-0">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F10]">
            Korpa ({itemCount})
          </h2>
          <button
            onClick={closeDrawer}
            className="text-[#7A7A7A] hover:text-[#0F0F10] transition-colors p-1 -mr-1"
            aria-label="Zatvori korpu"
          >
            <XIcon className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <ShoppingBagIcon className="h-12 w-12 text-[#E5E5E5] mb-6" strokeWidth={1} />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F10] mb-2">
              Vaša korpa je prazna
            </p>
            <p className="text-xs text-[#7A7A7A] font-light mb-8">
              Dodajte artikle da započnete kupovinu
            </p>
            <Link
              to="/shop"
              onClick={closeDrawer}
              className="bg-[#0F0F10] text-white text-[10px] font-bold uppercase tracking-[0.25em] px-8 py-3.5 hover:bg-[#2A2A2B] transition-colors"
            >
              Nastavi sa Kupovinom
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6">
              {items.map(item => (
                <div key={`${item.id}-${item.size}`} className="flex gap-4 py-5 border-b border-[#E5E5E5] last:border-b-0">
                  {/* Image */}
                  <div className="w-[80px] flex-shrink-0 bg-[#F5F5F5]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      onError={handleImageError}
                      className="w-full h-auto aspect-[3/4] object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <h3 className="text-[11px] text-[#0F0F10] uppercase font-bold tracking-[0.1em] leading-snug mb-1">
                        {item.name}
                      </h3>
                      <p className="text-[10px] text-[#7A7A7A] uppercase tracking-[0.1em]">
                        Veličina: {item.size}
                      </p>
                    </div>

                    <div className="flex items-end justify-between mt-3">
                      {/* Quantity */}
                      <div className="flex items-center border border-[#E5E5E5]">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#F5F5F5] transition-colors disabled:opacity-30"
                          aria-label="Smanji količinu"
                        >
                          <MinusIcon className="h-2.5 w-2.5" strokeWidth={2} />
                        </button>
                        <span className="text-[10px] font-light w-6 text-center border-x border-[#E5E5E5] h-7 flex items-center justify-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          disabled={item.quantity >= 10}
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#F5F5F5] transition-colors disabled:opacity-30"
                          aria-label="Povećaj količinu"
                        >
                          <PlusIcon className="h-2.5 w-2.5" strokeWidth={2} />
                        </button>
                      </div>

                      {/* Price + Remove */}
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-[#0F0F10] font-light">
                          {item.priceDisplay}
                        </span>
                        <button
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-[#B0B0B0] hover:text-[#D90429] transition-colors"
                          aria-label={`Ukloni ${item.name}`}
                        >
                          <Trash2Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-[#E5E5E5] px-6 py-5 flex-shrink-0">
              <div className="flex justify-between items-center mb-5">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#0F0F10]">
                  Ukupno
                </span>
                <span className="text-sm text-[#0F0F10] font-light">
                  {subtotalDisplay}
                </span>
              </div>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="block w-full bg-[#0F0F10] text-white text-center text-[10px] font-bold uppercase tracking-[0.25em] py-3.5 hover:bg-[#2A2A2B] transition-colors mb-3"
              >
                Nastavi na Plaćanje
              </Link>
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="block w-full text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A7A7A] py-2 hover:text-[#0F0F10] transition-colors"
              >
                Pogledaj Korpu
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
