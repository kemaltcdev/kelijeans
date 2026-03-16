import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import type { ReactNode } from 'react';

function wrapper({ children }: { children: ReactNode }) {
    return <AuthProvider>{children}</AuthProvider>;
}

describe('AuthContext', () => {
    it('starts with null user', () => {
        const { result } = renderHook(() => useAuth(), { wrapper });
        expect(result.current.user).toBeNull();
    });

    it('login sets demo user and returns true', () => {
        const { result } = renderHook(() => useAuth(), { wrapper });
        let success: boolean;
        act(() => { success = result.current.login('test@test.com', 'password'); });

        expect(success!).toBe(true);
        expect(result.current.user).toEqual({
            firstName: 'Marko',
            lastName: 'Marković',
            email: 'test@test.com',
            phone: '+387 61 123 456',
        });
    });

    it('register sets user with provided data', () => {
        const { result } = renderHook(() => useAuth(), { wrapper });
        act(() => {
            result.current.register({
                firstName: 'Ana',
                lastName: 'Anić',
                email: 'ana@test.com',
                password: 'secret123',
            });
        });

        expect(result.current.user).toEqual({
            firstName: 'Ana',
            lastName: 'Anić',
            email: 'ana@test.com',
            phone: '',
        });
    });

    it('logout clears user', () => {
        const { result } = renderHook(() => useAuth(), { wrapper });
        act(() => result.current.login('x@x.com', 'p'));
        expect(result.current.user).not.toBeNull();

        act(() => result.current.logout());
        expect(result.current.user).toBeNull();
    });

    it('updateProfile patches existing user fields', () => {
        const { result } = renderHook(() => useAuth(), { wrapper });
        act(() => result.current.login('x@x.com', 'p'));
        act(() => result.current.updateProfile({ phone: '+387 62 999 000' }));

        expect(result.current.user?.phone).toBe('+387 62 999 000');
        expect(result.current.user?.firstName).toBe('Marko');
    });

    it('updateProfile does nothing when no user is logged in', () => {
        const { result } = renderHook(() => useAuth(), { wrapper });
        act(() => result.current.updateProfile({ phone: '123' }));
        expect(result.current.user).toBeNull();
    });

    it('throws when used outside provider', () => {
        expect(() => renderHook(() => useAuth())).toThrow(
            'useAuth must be used within AuthProvider',
        );
    });
});
