import { describe, it, expect } from 'vitest';
import { unsplashSrcSet } from './responsiveImage';

describe('unsplashSrcSet', () => {
    it('generates srcSet from Unsplash URL with multiple widths', () => {
        const url = 'https://images.unsplash.com/photo-123?w=800&q=80';
        const result = unsplashSrcSet(url, [400, 800, 1200]);

        expect(result).toBe(
            'https://images.unsplash.com/photo-123?w=400&q=80 400w, ' +
            'https://images.unsplash.com/photo-123?w=800&q=80 800w, ' +
            'https://images.unsplash.com/photo-123?w=1200&q=80 1200w'
        );
    });

    it('returns undefined for non-Unsplash URLs', () => {
        expect(unsplashSrcSet('https://example.com/image.jpg', [400, 800])).toBeUndefined();
    });

    it('returns undefined for empty string', () => {
        expect(unsplashSrcSet('', [400])).toBeUndefined();
    });

    it('handles single width', () => {
        const url = 'https://images.unsplash.com/photo-abc?w=1920&q=90';
        const result = unsplashSrcSet(url, [640]);
        expect(result).toBe('https://images.unsplash.com/photo-abc?w=640&q=90 640w');
    });

    it('preserves other query parameters', () => {
        const url = 'https://images.unsplash.com/photo-xyz?w=600&q=80';
        const result = unsplashSrcSet(url, [200]);
        expect(result).toContain('&q=80');
        expect(result).toContain('w=200');
    });
});
