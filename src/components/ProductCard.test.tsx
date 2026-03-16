import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { WishlistProvider } from '../context/WishlistContext';
import { ToastProvider } from '../context/ToastContext';
import { ProductCard } from './ProductCard';
import type { ProductData } from './ProductCard';

function renderCard(product: ProductData, onQuickAdd = vi.fn()) {
    return render(
        <MemoryRouter>
            <ToastProvider>
            <WishlistProvider>
                <ProductCard product={product} onQuickAdd={onQuickAdd} />
            </WishlistProvider>
            </ToastProvider>
        </MemoryRouter>
    );
}

const baseProduct: ProductData = {
    id: '42',
    name: 'Slim Fit Farmerke',
    price: '99.00 KM',
    image: 'https://images.unsplash.com/photo-123?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-456?w=800&q=80',
    badge: null,
};

describe('ProductCard', () => {
    it('renders product name and price', () => {
        renderCard(baseProduct);
        expect(screen.getByText('Slim Fit Farmerke')).toBeInTheDocument();
        expect(screen.getByText('99.00 KM')).toBeInTheDocument();
    });

    it('links to product page', () => {
        renderCard(baseProduct);
        const link = screen.getByRole('link');
        expect(link).toHaveAttribute('href', '/product/42');
    });

    it('renders sale badge when present', () => {
        renderCard({ ...baseProduct, badge: 'Sniženje' });
        expect(screen.getByText('Sniženje')).toBeInTheDocument();
    });

    it('shows original price with strikethrough when on sale', () => {
        renderCard({ ...baseProduct, originalPrice: '129.00 KM', badge: 'Sniženje' });
        expect(screen.getByText('129.00 KM')).toBeInTheDocument();
        expect(screen.getByText('99.00 KM')).toBeInTheDocument();
    });

    it('renders both images with srcSet', () => {
        renderCard(baseProduct);
        const images = screen.getAllByRole('img');
        expect(images).toHaveLength(2);
        expect(images[0]).toHaveAttribute('srcset');
        expect(images[1]).toHaveAttribute('srcset');
    });

    it('images have lazy loading', () => {
        renderCard(baseProduct);
        const images = screen.getAllByRole('img');
        images.forEach(img => {
            expect(img).toHaveAttribute('loading', 'lazy');
        });
    });

    it('has accessible wishlist button', () => {
        renderCard(baseProduct);
        expect(screen.getByLabelText('Dodaj u listu želja')).toBeInTheDocument();
    });

    it('calls onQuickAdd when mobile CTA is clicked', async () => {
        const onQuickAdd = vi.fn();
        const user = userEvent.setup();
        renderCard(baseProduct, onQuickAdd);

        const buttons = screen.getAllByText('Dodaj u Korpu');
        // Click the mobile button (the one outside the image container)
        await user.click(buttons[buttons.length - 1]);
        expect(onQuickAdd).toHaveBeenCalledWith(baseProduct);
    });

    it('does not render badge when null', () => {
        renderCard({ ...baseProduct, badge: null });
        expect(screen.queryByText('Sniženje')).not.toBeInTheDocument();
        expect(screen.queryByText('Novo')).not.toBeInTheDocument();
    });
});
