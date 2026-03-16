import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

type ToastVariant = 'success' | 'error' | 'info';

interface Toast {
  id: number;
  message: string;
  variant: ToastVariant;
  exiting?: boolean;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let nextId = 0;

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  const removeToast = useCallback((id: number) => {
    // Start exit animation
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
    // Remove after animation
    const animTimer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 300);
    timersRef.current.set(-id, animTimer);
  }, []);

  const toast = useCallback(
    (message: string, variant: ToastVariant = 'success') => {
      const id = ++nextId;
      setToasts((prev) => [...prev, { id, message, variant }]);

      const timer = setTimeout(() => {
        removeToast(id);
        timersRef.current.delete(id);
      }, 3500);

      timersRef.current.set(id, timer);
    },
    [removeToast],
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}

      {/* Toast Container */}
      <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none max-sm:left-4 max-sm:right-4 max-sm:bottom-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-4 px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              t.exiting
                ? 'opacity-0 translate-x-4'
                : 'opacity-100 translate-x-0 animate-[slideInToast_0.35s_ease-out]'
            } ${
              t.variant === 'success'
                ? 'bg-[#0F0F10] text-white'
                : t.variant === 'error'
                  ? 'bg-[#D90429] text-white'
                  : 'bg-white text-[#0F0F10] border border-[#E5E5E5]'
            }`}
          >
            {/* Icon */}
            {t.variant === 'success' && (
              <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
              </svg>
            )}
            {t.variant === 'error' && (
              <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
              </svg>
            )}
            {t.variant === 'info' && (
              <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 7V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                <circle cx="8" cy="5" r="0.75" fill="currentColor" />
              </svg>
            )}

            <span className="text-xs font-bold uppercase tracking-[0.15em] leading-snug">
              {t.message}
            </span>

            {/* Close */}
            <button
              onClick={() => removeToast(t.id)}
              className="ml-auto flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
                <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
