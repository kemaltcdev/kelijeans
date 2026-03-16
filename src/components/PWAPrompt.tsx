import { XIcon } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

export function PWAPrompt() {
    const { needRefresh, offlineReady, updateServiceWorker, dismissUpdate } = usePWA();

    if (!needRefresh && !offlineReady) return null;

    return (
        <div
            role="alert"
            className="fixed bottom-6 left-6 z-[200] max-w-sm bg-[#0F0F10] text-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)] animate-[slideInToast_0.35s_ease-out] max-sm:left-4 max-sm:right-4 max-sm:bottom-4"
        >
            <button
                onClick={dismissUpdate}
                className="absolute top-3 right-3 text-white/50 hover:text-white transition-colors"
                aria-label="Zatvori"
            >
                <XIcon className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {needRefresh ? (
                <>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] mb-1">
                        Nova Verzija Dostupna
                    </p>
                    <p className="text-[11px] text-white/70 font-light mb-4">
                        Osvježite stranicu za najnovije izmjene.
                    </p>
                    <button
                        onClick={updateServiceWorker}
                        className="bg-white text-[#0F0F10] text-[11px] font-bold uppercase tracking-[0.2em] px-6 py-2.5 hover:bg-[#E5E5E5] transition-colors"
                    >
                        Osvježi
                    </button>
                </>
            ) : (
                <p className="text-xs font-bold uppercase tracking-[0.15em] pr-6">
                    Aplikacija Spremna za Offline
                </p>
            )}
        </div>
    );
}
