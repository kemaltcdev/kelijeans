import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BackToTop } from './BackToTop';

describe('BackToTop', () => {
    beforeEach(() => {
        Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    });

    it('is hidden when page is at top', () => {
        render(<BackToTop />);
        const btn = screen.getByRole('button', { name: 'Nazad na vrh' });
        expect(btn.className).toContain('opacity-0');
        expect(btn.className).toContain('pointer-events-none');
    });

    it('becomes visible after scrolling past 600px', () => {
        render(<BackToTop />);

        Object.defineProperty(window, 'scrollY', { value: 700 });
        fireEvent.scroll(window);

        const btn = screen.getByRole('button', { name: 'Nazad na vrh' });
        expect(btn.className).toContain('opacity-100');
        expect(btn.className).toContain('pointer-events-auto');
    });

    it('hides again when scrolling back up', () => {
        render(<BackToTop />);

        Object.defineProperty(window, 'scrollY', { value: 700 });
        fireEvent.scroll(window);

        Object.defineProperty(window, 'scrollY', { value: 100 });
        fireEvent.scroll(window);

        const btn = screen.getByRole('button', { name: 'Nazad na vrh' });
        expect(btn.className).toContain('opacity-0');
    });

    it('calls window.scrollTo on click', async () => {
        const user = userEvent.setup();
        const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        render(<BackToTop />);

        // Make it visible first
        Object.defineProperty(window, 'scrollY', { value: 700 });
        fireEvent.scroll(window);

        await user.click(screen.getByRole('button', { name: 'Nazad na vrh' }));
        expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });

        scrollToSpy.mockRestore();
    });

    it('has accessible label', () => {
        render(<BackToTop />);
        expect(screen.getByRole('button', { name: 'Nazad na vrh' })).toBeInTheDocument();
    });
});
