import { useState, useEffect, useCallback, useRef } from 'react';
import { XIcon } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

const STORAGE_KEY = 'keli-jeans-exit-popup-dismissed';
const DELAY_MS = 5000; // don't trigger in the first 5s

export function ExitIntentPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const readyRef = useRef(false);
    const trapRef = useFocusTrap(isOpen, () => setIsOpen(false));

    const dismiss = useCallback(() => {
        setIsOpen(false);
        try { localStorage.setItem(STORAGE_KEY, '1'); } catch { /* noop */ }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubmitted(true);
        try { localStorage.setItem(STORAGE_KEY, '1'); } catch { /* noop */ }
        setTimeout(() => setIsOpen(false), 2500);
    };

    useEffect(() => {
        // Skip if already dismissed
        try { if (localStorage.getItem(STORAGE_KEY)) return; } catch { /* noop */ }

        // Wait before enabling
        const timer = setTimeout(() => { readyRef.current = true; }, DELAY_MS);

        const handleMouseLeave = (e: MouseEvent) => {
            if (!readyRef.current) return;
            if (e.clientY > 0) return; // only trigger when leaving toward the top
            setIsOpen(true);
            document.removeEventListener('mouseout', handleMouseLeave);
        };

        document.addEventListener('mouseout', handleMouseLeave);

        return () => {
            clearTimeout(timer);
            document.removeEventListener('mouseout', handleMouseLeave);
        };
    }, []);

    // Lock scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
                onClick={dismiss}
            />

            {/* Modal */}
            <div
                ref={trapRef}
                role="dialog"
                aria-modal="true"
                aria-label="Pretplatite se na newsletter"
                className="relative w-full max-w-[480px] bg-white shadow-2xl animate-slide-up"
            >
                {/* Close */}
                <button
                    onClick={dismiss}
                    className="absolute top-4 right-4 p-2 text-[#7A7A7A] hover:text-[#0F0F10] transition-colors z-10"
                    aria-label="Zatvori"
                >
                    <XIcon className="w-4 h-4" strokeWidth={1.5} />
                </button>

                <div className="px-8 md:px-12 py-12 md:py-16 text-center">
                    {!submitted ? (
                        <>
                            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-4">
                                Ne propustite
                            </p>
                            <h2 className="font-heading text-2xl md:text-3xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.95] mb-4">
                                10% Popusta na<br />Prvu Narudžbu
                            </h2>
                            <p className="text-sm text-[#7A7A7A] font-light tracking-wide leading-relaxed mb-8 max-w-sm mx-auto">
                                Prijavite se na naš newsletter i ostvarite ekskluzivan popust, plus budite prvi koji saznaju za nove kolekcije i akcije.
                            </p>

                            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Vaša email adresa"
                                    aria-label="Vaša email adresa"
                                    required
                                    className="w-full px-5 py-4 border border-[#E5E5E5] bg-white text-[#0F0F10] text-sm font-light tracking-wide placeholder:text-[#C0C0C0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F10] focus-visible:ring-offset-2 focus:border-[#0F0F10] transition-colors"
                                />
                                <button
                                    type="submit"
                                    className="w-full bg-[#0F0F10] text-white text-xs font-bold uppercase tracking-[0.25em] py-4 hover:bg-[#1A1A1D] transition-colors duration-300"
                                >
                                    Ostvari Popust
                                </button>
                            </form>

                            <button
                                onClick={dismiss}
                                className="mt-5 text-[10px] uppercase tracking-[0.15em] font-bold text-[#737373] hover:text-[#0F0F10] transition-colors"
                            >
                                Ne hvala, nastavit ću bez popusta
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="w-14 h-14 border border-[#0F0F10] flex items-center justify-center mx-auto mb-6">
                                <svg className="w-6 h-6 text-[#0F0F10]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h2 className="font-heading text-xl md:text-2xl font-bold uppercase tracking-tighter text-[#0F0F10] mb-3">
                                Hvala Vam!
                            </h2>
                            <p className="text-sm text-[#7A7A7A] font-light tracking-wide leading-relaxed">
                                Provjerite vaš inbox za kod za popust od 10%.
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
