import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from './CartContext';
import type { ReactNode } from 'react';

function wrapper({ children }: { children: ReactNode }) {
    return <CartProvider>{children}</CartProvider>;
}

const mockItem = {
    id: '1',
    name: 'Slim Fit Farmerke',
    price: 99,
    priceDisplay: '99.00 KM',
    size: 'M',
    image: 'https://example.com/img.jpg',
};

beforeEach(() => {
    localStorage.clear();
});

describe('CartContext', () => {
    it('starts with empty cart', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        expect(result.current.items).toEqual([]);
        expect(result.current.itemCount).toBe(0);
        expect(result.current.subtotal).toBe(0);
    });

    it('adds an item', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));

        expect(result.current.items).toHaveLength(1);
        expect(result.current.items[0].quantity).toBe(1);
        expect(result.current.itemCount).toBe(1);
    });

    it('increments quantity when adding same item+size', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.addItem(mockItem));

        expect(result.current.items).toHaveLength(1);
        expect(result.current.items[0].quantity).toBe(2);
    });

    it('treats different sizes as separate items', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.addItem({ ...mockItem, size: 'L' }));

        expect(result.current.items).toHaveLength(2);
    });

    it('caps quantity at 10', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.updateQuantity('1', 'M', 15));

        expect(result.current.items[0].quantity).toBe(10);
    });

    it('ignores updateQuantity below 1', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.updateQuantity('1', 'M', 0));

        expect(result.current.items[0].quantity).toBe(1);
    });

    it('removes an item', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.removeItem('1', 'M'));

        expect(result.current.items).toHaveLength(0);
    });

    it('clears the cart', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.addItem({ ...mockItem, id: '2', size: 'L' }));
        act(() => result.current.clearCart());

        expect(result.current.items).toHaveLength(0);
    });

    it('calculates subtotal correctly', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));
        act(() => result.current.addItem({ ...mockItem, id: '2', price: 45, size: 'S' }));

        expect(result.current.subtotal).toBe(144);
        expect(result.current.subtotalDisplay).toBe('144.00 KM');
    });

    it('persists to localStorage', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        act(() => result.current.addItem(mockItem));

        const stored = JSON.parse(localStorage.getItem('keli-jeans-cart') ?? '[]');
        expect(stored).toHaveLength(1);
        expect(stored[0].name).toBe('Slim Fit Farmerke');
    });

    it('loads from localStorage on mount', () => {
        localStorage.setItem('keli-jeans-cart', JSON.stringify([{ ...mockItem, quantity: 3 }]));
        const { result } = renderHook(() => useCart(), { wrapper });

        expect(result.current.items).toHaveLength(1);
        expect(result.current.items[0].quantity).toBe(3);
    });

    it('throws when used outside provider', () => {
        expect(() => {
            renderHook(() => useCart());
        }).toThrow('useCart must be used within CartProvider');
    });
});
