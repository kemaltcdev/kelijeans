/**
 * Generates srcSet string from an Unsplash URL by varying the `w=` parameter.
 * Falls back gracefully for non-Unsplash URLs (returns undefined).
 */
export function unsplashSrcSet(url: string, widths: number[]): string | undefined {
    if (!url.includes('images.unsplash.com')) return undefined;

    return widths
        .map(w => {
            const sized = url.replace(/[?&]w=\d+/, (match) => match.replace(/\d+/, String(w)));
            return `${sized} ${w}w`;
        })
        .join(', ');
}
