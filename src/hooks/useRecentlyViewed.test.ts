import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useRecentlyViewed } from './useRecentlyViewed';
import type { RecentlyViewedProduct } from './useRecentlyViewed';

const STORAGE_KEY = 'keli-jeans-recently-viewed';

function makeProduct(id: string): RecentlyViewedProduct {
    return {
        id,
        name: `Product ${id}`,
        price: `${id}0.00 KM`,
        image: `https://example.com/img-${id}.jpg`,
        hoverImage: `https://example.com/hover-${id}.jpg`,
        badge: null,
    };
}

beforeEach(() => { localStorage.clear(); });

describe('useRecentlyViewed', () => {
    it('starts with empty products', () => {
        const { result } = renderHook(() => useRecentlyViewed());
        expect(result.current.products).toEqual([]);
    });

    it('tracks a product', () => {
        const { result } = renderHook(() => useRecentlyViewed());
        act(() => result.current.trackProduct(makeProduct('1')));

        expect(result.current.products).toHaveLength(1);
        expect(result.current.products[0].id).toBe('1');
    });

    it('puts the newest product first', () => {
        const { result } = renderHook(() => useRecentlyViewed());
        act(() => result.current.trackProduct(makeProduct('1')));
        act(() => result.current.trackProduct(makeProduct('2')));

        expect(result.current.products[0].id).toBe('2');
        expect(result.current.products[1].id).toBe('1');
    });

    it('deduplicates — moves re-viewed product to front', () => {
        const { result } = renderHook(() => useRecentlyViewed());
        act(() => result.current.trackProduct(makeProduct('1')));
        act(() => result.current.trackProduct(makeProduct('2')));
        act(() => result.current.trackProduct(makeProduct('1')));

        expect(result.current.products).toHaveLength(2);
        expect(result.current.products[0].id).toBe('1');
    });

    it('caps at 8 items', () => {
        const { result } = renderHook(() => useRecentlyViewed());
        for (let i = 1; i <= 10; i++) {
            act(() => result.current.trackProduct(makeProduct(String(i))));
        }

        expect(result.current.products).toHaveLength(8);
        // Newest should be first
        expect(result.current.products[0].id).toBe('10');
        // Oldest (1 and 2) should be dropped
        expect(result.current.products.find(p => p.id === '1')).toBeUndefined();
        expect(result.current.products.find(p => p.id === '2')).toBeUndefined();
    });

    it('persists to localStorage', () => {
        const { result } = renderHook(() => useRecentlyViewed());
        act(() => result.current.trackProduct(makeProduct('1')));

        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
        expect(stored).toHaveLength(1);
        expect(stored[0].id).toBe('1');
    });

    it('loads from localStorage on mount', () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([makeProduct('5')]));
        const { result } = renderHook(() => useRecentlyViewed());

        expect(result.current.products).toHaveLength(1);
        expect(result.current.products[0].id).toBe('5');
    });

    it('handles corrupted localStorage gracefully', () => {
        localStorage.setItem(STORAGE_KEY, '{invalid json');
        const { result } = renderHook(() => useRecentlyViewed());
        expect(result.current.products).toEqual([]);
    });
});
