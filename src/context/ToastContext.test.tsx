import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { renderHook } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToastProvider, useToast } from './ToastContext';
import type { ReactNode } from 'react';

function wrapper({ children }: { children: ReactNode }) {
    return <ToastProvider>{children}</ToastProvider>;
}

/** Helper: renders hook + returns toast function */
function setup() {
    const { result } = renderHook(() => useToast(), { wrapper });
    return result;
}

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

describe('ToastContext', () => {
    it('throws when used outside provider', () => {
        expect(() => renderHook(() => useToast())).toThrow(
            'useToast must be used within ToastProvider',
        );
    });

    it('shows a toast message', () => {
        const result = setup();
        act(() => result.current.toast('Hello'));

        expect(screen.getByText('Hello')).toBeInTheDocument();
    });

    it('defaults to success variant (dark background)', () => {
        const result = setup();
        act(() => result.current.toast('Uspjeh'));

        const toast = screen.getByText('Uspjeh').closest('div');
        expect(toast?.className).toContain('bg-[#0F0F10]');
    });

    it('renders error variant', () => {
        const result = setup();
        act(() => result.current.toast('Greška', 'error'));

        const toast = screen.getByText('Greška').closest('div');
        expect(toast?.className).toContain('bg-[#D90429]');
    });

    it('renders info variant', () => {
        const result = setup();
        act(() => result.current.toast('Info', 'info'));

        const toast = screen.getByText('Info').closest('div');
        expect(toast?.className).toContain('bg-white');
    });

    it('auto-dismisses after 3500ms', () => {
        const result = setup();
        act(() => result.current.toast('Bye'));

        expect(screen.getByText('Bye')).toBeInTheDocument();

        // After 3500ms — starts exit animation
        act(() => vi.advanceTimersByTime(3500));
        // After 300ms exit animation — removed
        act(() => vi.advanceTimersByTime(300));

        expect(screen.queryByText('Bye')).not.toBeInTheDocument();
    });

    it('removes toast on close button click', async () => {
        vi.useRealTimers();
        const user = userEvent.setup();

        function TestUI() {
            const { toast } = useToast();
            return <button onClick={() => toast('Dismiss me')}>fire</button>;
        }

        render(
            <ToastProvider>
                <TestUI />
            </ToastProvider>,
        );

        await user.click(screen.getByText('fire'));
        expect(screen.getByText('Dismiss me')).toBeInTheDocument();

        // Click the close X button inside the toast
        const closeBtn = screen.getByText('Dismiss me')
            .closest('div')!
            .querySelector('button')!;
        await user.click(closeBtn);

        // Wait for exit animation (300ms)
        await new Promise(r => setTimeout(r, 350));
        expect(screen.queryByText('Dismiss me')).not.toBeInTheDocument();
    });

    it('can show multiple toasts at once', () => {
        const result = setup();
        act(() => {
            result.current.toast('First');
            result.current.toast('Second');
            result.current.toast('Third');
        });

        expect(screen.getByText('First')).toBeInTheDocument();
        expect(screen.getByText('Second')).toBeInTheDocument();
        expect(screen.getByText('Third')).toBeInTheDocument();
    });
});
