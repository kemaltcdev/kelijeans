import { describe, it, expect, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { usePageMeta } from './usePageMeta';
import type { ReactNode } from 'react';

function wrapper(initialRoute = '/shop') {
    return function Wrapper({ children }: { children: ReactNode }) {
        return <MemoryRouter initialEntries={[initialRoute]}>{children}</MemoryRouter>;
    };
}

afterEach(() => {
    document.title = '';
    document.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"], meta[name="description"]')
        .forEach(el => el.remove());
    document.querySelector('link[rel="canonical"]')?.remove();
    document.getElementById('page-json-ld')?.remove();
});

describe('usePageMeta', () => {
    it('sets document title with site name suffix', () => {
        renderHook(() => usePageMeta('Shop', 'Browse products'), { wrapper: wrapper() });
        expect(document.title).toBe('Shop | KELI JEANS');
    });

    it('sets meta description', () => {
        renderHook(() => usePageMeta('Shop', 'Browse all products'), { wrapper: wrapper() });
        const desc = document.querySelector('meta[name="description"]') as HTMLMetaElement;
        expect(desc?.content).toBe('Browse all products');
    });

    it('sets Open Graph tags', () => {
        renderHook(() => usePageMeta('Shop', 'Desc'), { wrapper: wrapper() });

        const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement;
        const ogDesc = document.querySelector('meta[property="og:description"]') as HTMLMetaElement;
        const ogType = document.querySelector('meta[property="og:type"]') as HTMLMetaElement;
        const ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement;

        expect(ogTitle?.content).toBe('Shop | KELI JEANS');
        expect(ogDesc?.content).toBe('Desc');
        expect(ogType?.content).toBe('website');
        expect(ogUrl?.content).toBe('https://kelijeans.ba/shop');
    });

    it('sets Twitter Card tags', () => {
        renderHook(() => usePageMeta('Test', 'Twitter test'), { wrapper: wrapper() });

        const twTitle = document.querySelector('meta[name="twitter:title"]') as HTMLMetaElement;
        const twDesc = document.querySelector('meta[name="twitter:description"]') as HTMLMetaElement;

        expect(twTitle?.content).toBe('Test | KELI JEANS');
        expect(twDesc?.content).toBe('Twitter test');
    });

    it('sets canonical URL based on pathname', () => {
        renderHook(() => usePageMeta('About', 'About us'), { wrapper: wrapper('/about') });
        const link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
        expect(link?.href).toBe('https://kelijeans.ba/about');
    });

    it('uses default OG image when not specified', () => {
        renderHook(() => usePageMeta('Shop', 'Desc'), { wrapper: wrapper() });
        const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement;
        expect(ogImage?.content).toBe('https://kelijeans.ba/og-image.jpg');
    });

    it('uses custom OG image when specified', () => {
        renderHook(
            () => usePageMeta('Product', 'Desc', { ogImage: 'https://cdn.com/custom.jpg' }),
            { wrapper: wrapper() },
        );
        const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement;
        expect(ogImage?.content).toBe('https://cdn.com/custom.jpg');
    });

    it('sets and cleans up JSON-LD', () => {
        const jsonLd = { '@type': 'Product', name: 'Jeans' };
        const { unmount } = renderHook(
            () => usePageMeta('P', 'D', { jsonLd }),
            { wrapper: wrapper() },
        );

        const script = document.getElementById('page-json-ld');
        expect(script).not.toBeNull();
        expect(JSON.parse(script!.textContent!)).toEqual(jsonLd);

        unmount();
        expect(document.getElementById('page-json-ld')).toBeNull();
    });

    it('does not create JSON-LD script when not provided', () => {
        renderHook(() => usePageMeta('Shop', 'Desc'), { wrapper: wrapper() });
        expect(document.getElementById('page-json-ld')).toBeNull();
    });
});
