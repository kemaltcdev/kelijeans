import { useEffect, useRef, useCallback } from 'react';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export function useFocusTrap(isActive: boolean, onEscape?: () => void) {
    const containerRef = useRef<HTMLDivElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);
    const onEscapeRef = useRef(onEscape);
    onEscapeRef.current = onEscape;

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (!containerRef.current) return;

        if (e.key === 'Escape') {
            onEscapeRef.current?.();
            return;
        }

        if (e.key !== 'Tab') return;

        const focusable = Array.from(
            containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
        ).filter(el => el.offsetParent !== null); // visible only

        if (focusable.length === 0) {
            e.preventDefault();
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }, []);

    useEffect(() => {
        if (!isActive) return;

        previousFocusRef.current = document.activeElement as HTMLElement;

        // Focus first focusable element after a tick (allow render)
        const raf = requestAnimationFrame(() => {
            if (!containerRef.current) return;
            const first = containerRef.current.querySelector<HTMLElement>(FOCUSABLE);
            first?.focus();
        });

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            cancelAnimationFrame(raf);
            document.removeEventListener('keydown', handleKeyDown);
            previousFocusRef.current?.focus();
        };
    }, [isActive, handleKeyDown]);

    return containerRef;
}
