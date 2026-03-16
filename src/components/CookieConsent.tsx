import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { XIcon } from 'lucide-react';

const STORAGE_KEY = 'keli-jeans-cookie-consent';

export function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem(STORAGE_KEY);
        if (!consent) {
            const timer = setTimeout(() => setVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const accept = () => {
        localStorage.setItem(STORAGE_KEY, 'accepted');
        setVisible(false);
    };

    const decline = () => {
        localStorage.setItem(STORAGE_KEY, 'declined');
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[200] px-4 pb-4 md:px-6 md:pb-6 pointer-events-none">
            <div className="max-w-[520px] w-full bg-white border border-[#E5E5E5] shadow-[0_-8px_40px_rgba(0,0,0,0.10)] p-6 md:p-8 pointer-events-auto animate-slide-up">
                {/* Close */}
                <button
                    onClick={decline}
                    className="absolute top-4 right-4 text-[#737373] hover:text-[#0F0F10] transition-colors p-1"
                    aria-label="Zatvori"
                >
                    <XIcon className="w-4 h-4" strokeWidth={1.5} />
                </button>

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#0F0F10] mb-3">
                    Kolačići
                </p>

                <p className="text-xs md:text-sm text-[#7A7A7A] font-light leading-relaxed mb-6">
                    Koristimo kolačiće kako bismo poboljšali vaše iskustvo na našoj stranici.
                    Nastavljajući pregled, pristajete na korištenje kolačića.{' '}
                    <Link
                        to="/privacy-policy"
                        className="text-[#0F0F10] underline underline-offset-2 hover:text-[#7A7A7A] transition-colors"
                    >
                        Saznajte više
                    </Link>
                </p>

                <div className="flex items-center gap-3">
                    <button
                        onClick={accept}
                        className="bg-[#0F0F10] text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] px-6 md:px-8 py-3 md:py-3.5 hover:bg-[#1A1A1D] transition-colors"
                    >
                        Prihvati Sve
                    </button>
                    <button
                        onClick={decline}
                        className="border border-[#E5E5E5] text-[#0F0F10] text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] px-6 md:px-8 py-3 md:py-3.5 hover:border-[#0F0F10] transition-colors"
                    >
                        Samo Neophodni
                    </button>
                </div>
            </div>
        </div>
    );
}
