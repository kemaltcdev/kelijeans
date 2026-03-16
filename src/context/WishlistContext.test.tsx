import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { WishlistProvider, useWishlist } from './WishlistContext';
import type { ReactNode } from 'react';

function wrapper({ children }: { children: ReactNode }) {
    return <WishlistProvider>{children}</WishlistProvider>;
}

const mockItem = {
    id: '1',
    name: 'Slim Fit Farmerke',
    price: '99.00 KM',
    image: 'https://example.com/img.jpg',
    hoverImage: 'https://example.com/hover.jpg',
    badge: null,
};

beforeEach(() => {
    localStorage.clear();
});

describe('WishlistContext', () => {
    it('starts empty', () => {
        const { result } = renderHook(() => useWishlist(), { wrapper });
        expect(result.current.items).toEqual([]);
        expect(result.current.itemCount).toBe(0);
    });

    it('adds an item', () => {
        const { result } = renderHook(() => useWishlist(), { wrapper });
        act(() => result.current.addItem(mockItem));

        expect(result.current.items).toHaveLength(1);
        expect(result.current.isInWishlist('1')).toBe(true);
    });

    it('does not add duplicates', () => {
        const { result } = renderHook(() => useWishlist(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.addItem(mockItem));

        expect(result.current.items).toHaveLength(1);
    });

    it('removes an item', () => {
        const { result } = renderHook(() => useWishlist(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.removeItem('1'));

        expect(result.current.items).toHaveLength(0);
        expect(result.current.isInWishlist('1')).toBe(false);
    });

    it('toggles item on and off', () => {
        const { result } = renderHook(() => useWishlist(), { wrapper });

        act(() => result.current.toggleItem(mockItem));
        expect(result.current.isInWishlist('1')).toBe(true);

        act(() => result.current.toggleItem(mockItem));
        expect(result.current.isInWishlist('1')).toBe(false);
    });

    it('persists to localStorage', () => {
        const { result } = renderHook(() => useWishlist(), { wrapper });
        act(() => result.current.addItem(mockItem));

        const stored = JSON.parse(localStorage.getItem('keli-jeans-wishlist') ?? '[]');
        expect(stored).toHaveLength(1);
    });

    it('loads from localStorage on mount', () => {
        localStorage.setItem('keli-jeans-wishlist', JSON.stringify([mockItem]));
        const { result } = renderHook(() => useWishlist(), { wrapper });

        expect(result.current.items).toHaveLength(1);
        expect(result.current.items[0].name).toBe('Slim Fit Farmerke');
    });

    it('throws when used outside provider', () => {
        expect(() => {
            renderHook(() => useWishlist());
        }).toThrow('useWishlist must be used within WishlistProvider');
    });
});
