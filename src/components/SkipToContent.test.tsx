import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SkipToContent } from './SkipToContent';

describe('SkipToContent', () => {
    it('renders a skip link', () => {
        render(<SkipToContent />);
        const link = screen.getByText('Preskoči na sadržaj');
        expect(link).toBeInTheDocument();
    });

    it('links to #main-content', () => {
        render(<SkipToContent />);
        const link = screen.getByText('Preskoči na sadržaj');
        expect(link).toHaveAttribute('href', '#main-content');
    });

    it('is visually hidden by default (sr-only)', () => {
        render(<SkipToContent />);
        const link = screen.getByText('Preskoči na sadržaj');
        expect(link.className).toContain('sr-only');
    });
});
