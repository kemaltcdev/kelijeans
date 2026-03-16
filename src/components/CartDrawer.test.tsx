import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider, useCart } from '../context/CartContext';
import { CartDrawer } from './CartDrawer';
import type { ReactNode } from 'react';

function renderDrawer(ui?: ReactNode) {
    return render(
        <CartProvider>
            <MemoryRouter>
                {ui}
                <CartDrawer />
            </MemoryRouter>
        </CartProvider>,
    );
}

/** Helper button that opens the drawer and optionally adds an item */
function OpenButton({ addItem = false }: { addItem?: boolean }) {
    const { openDrawer, addItem: add } = useCart();
    return (
        <button
            onClick={() => {
                if (addItem) {
                    add({ id: '1', name: 'Slim Fit Farmerke', price: 89, priceDisplay: '89.00 KM', size: 'M', image: '/img.jpg' });
                } else {
                    openDrawer();
                }
            }}
        >
            open
        </button>
    );
}

describe('CartDrawer', () => {
    it('is hidden by default', () => {
        renderDrawer();
        const dialog = screen.getByRole('dialog', { hidden: true });
        expect(dialog).toHaveAttribute('aria-hidden', 'true');
        expect(dialog.className).toContain('translate-x-full');
    });

    it('opens when triggered', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton />);

        await user.click(screen.getByText('open'));
        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveAttribute('aria-hidden', 'false');
        expect(dialog.className).toContain('translate-x-0');
    });

    it('shows empty state when cart is empty', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton />);
        await user.click(screen.getByText('open'));

        expect(screen.getByText('Vaša korpa je prazna')).toBeInTheDocument();
        expect(screen.getByText('Nastavi sa Kupovinom')).toBeInTheDocument();
    });

    it('shows header with item count', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton addItem />);
        await user.click(screen.getByText('open'));

        expect(screen.getByText('Korpa (1)')).toBeInTheDocument();
    });

    it('shows cart items with name, size, price', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton addItem />);
        await user.click(screen.getByText('open'));

        expect(screen.getByText('Slim Fit Farmerke')).toBeInTheDocument();
        expect(screen.getByText('Veličina: M')).toBeInTheDocument();
        expect(screen.getByText('89.00 KM')).toBeInTheDocument();
    });

    it('shows subtotal in footer', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton addItem />);
        await user.click(screen.getByText('open'));

        expect(screen.getByText('Ukupno')).toBeInTheDocument();
        expect(screen.getByText('89.00 KM')).toBeInTheDocument();
    });

    it('has checkout and view cart links', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton addItem />);
        await user.click(screen.getByText('open'));

        expect(screen.getByText('Nastavi na Plaćanje')).toBeInTheDocument();
        expect(screen.getByText('Pogledaj Korpu')).toBeInTheDocument();
    });

    it('closes when close button is clicked', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton />);
        await user.click(screen.getByText('open'));

        const closeBtn = screen.getByRole('button', { name: 'Zatvori korpu' });
        await user.click(closeBtn);

        const dialog = screen.getByRole('dialog', { hidden: true });
        expect(dialog).toHaveAttribute('aria-hidden', 'true');
    });

    it('removes an item when trash icon is clicked', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton addItem />);
        await user.click(screen.getByText('open'));

        expect(screen.getByText('Slim Fit Farmerke')).toBeInTheDocument();

        const removeBtn = screen.getByRole('button', { name: /Ukloni/i });
        await user.click(removeBtn);

        expect(screen.getByText('Vaša korpa je prazna')).toBeInTheDocument();
    });

    it('locks body scroll when open', async () => {
        const user = userEvent.setup();
        renderDrawer(<OpenButton />);

        await user.click(screen.getByText('open'));
        expect(document.body.style.overflow).toBe('hidden');

        await user.click(screen.getByRole('button', { name: 'Zatvori korpu' }));
        expect(document.body.style.overflow).toBe('');
    });
});
