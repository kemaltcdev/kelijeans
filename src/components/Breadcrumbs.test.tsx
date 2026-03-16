import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Breadcrumbs } from './Breadcrumbs';

function renderBreadcrumbs(items: { label: string; to?: string }[]) {
    return render(
        <MemoryRouter>
            <Breadcrumbs items={items} />
        </MemoryRouter>,
    );
}

describe('Breadcrumbs', () => {
    it('always renders home link', () => {
        renderBreadcrumbs([]);
        const home = screen.getByText('Početna');
        expect(home).toBeInTheDocument();
        expect(home.closest('a')).toHaveAttribute('href', '/');
    });

    it('renders items with links', () => {
        renderBreadcrumbs([
            { label: 'Shop', to: '/shop' },
            { label: 'Farmerke' },
        ]);

        const shopLink = screen.getByText('Shop');
        expect(shopLink.closest('a')).toHaveAttribute('href', '/shop');
    });

    it('renders last item as plain text (no link)', () => {
        renderBreadcrumbs([
            { label: 'Shop', to: '/shop' },
            { label: 'Slim Fit' },
        ]);

        const last = screen.getByText('Slim Fit');
        expect(last.tagName).toBe('SPAN');
        expect(last.closest('a')).toBeNull();
    });

    it('renders separator between items', () => {
        renderBreadcrumbs([{ label: 'Shop', to: '/shop' }, { label: 'Item' }]);
        const separators = screen.getAllByText('/');
        expect(separators).toHaveLength(2);
    });

    it('applies active style to current (non-link) item', () => {
        renderBreadcrumbs([{ label: 'Active Page' }]);
        const active = screen.getByText('Active Page');
        expect(active.className).toContain('text-[#0F0F10]');
    });
});
