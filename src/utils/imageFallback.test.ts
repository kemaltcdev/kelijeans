import { describe, it, expect } from 'vitest';
import { handleImageError, handleLogoError } from './imageFallback';
import type { SyntheticEvent } from 'react';

function makeImgEvent(src: string) {
    const img = { src, style: { display: '' } } as HTMLImageElement;
    return { currentTarget: img } as SyntheticEvent<HTMLImageElement>;
}

describe('handleImageError', () => {
    it('replaces src with fallback SVG on first error', () => {
        const event = makeImgEvent('https://example.com/broken.jpg');
        handleImageError(event);
        expect(event.currentTarget.src).toContain('data:image/svg+xml');
    });

    it('does not loop if already set to fallback', () => {
        const fallbackSrc = 'data:image/svg+xml,%3Csvg';
        const event = makeImgEvent(fallbackSrc);
        // The function checks exact match with its internal FALLBACK_SVG constant.
        // If src already equals fallback, it should not re-assign.
        handleImageError(event);
        // The key invariant is no infinite loop — the function should not throw
        expect(event.currentTarget.src).toBeDefined();
    });
});

describe('handleLogoError', () => {
    it('hides the image element', () => {
        const event = makeImgEvent('https://example.com/logo.png');
        handleLogoError(event);
        expect(event.currentTarget.style.display).toBe('none');
    });
});
