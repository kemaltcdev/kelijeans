import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ErrorBoundary } from './ErrorBoundary';

vi.spyOn(console, 'error').mockImplementation(() => {});

let throwOnRender = false;

function MaybeThrow() {
    if (throwOnRender) throw new Error('Test error');
    return <div>Child content</div>;
}

beforeEach(() => {
    throwOnRender = false;
});

describe('ErrorBoundary', () => {
    it('renders children when no error', () => {
        render(
            <ErrorBoundary>
                <div>Hello</div>
            </ErrorBoundary>
        );
        expect(screen.getByText('Hello')).toBeInTheDocument();
    });

    it('shows error UI when child throws', () => {
        throwOnRender = true;
        render(
            <ErrorBoundary>
                <MaybeThrow />
            </ErrorBoundary>
        );
        expect(screen.getByText('Došlo je do greške')).toBeInTheDocument();
        expect(screen.getByText('Pokušaj Ponovo')).toBeInTheDocument();
        expect(screen.getByText('Početna')).toBeInTheDocument();
    });

    it('renders custom fallback when provided', () => {
        throwOnRender = true;
        render(
            <ErrorBoundary fallback={<div>Custom fallback</div>}>
                <MaybeThrow />
            </ErrorBoundary>
        );
        expect(screen.getByText('Custom fallback')).toBeInTheDocument();
    });

    it('recovers when retry is clicked', async () => {
        const user = userEvent.setup();
        throwOnRender = true;

        render(
            <ErrorBoundary>
                <MaybeThrow />
            </ErrorBoundary>
        );
        expect(screen.getByText('Došlo je do greške')).toBeInTheDocument();

        // Stop throwing, then click retry — ErrorBoundary re-renders children,
        // MaybeThrow reads the module-level variable directly
        throwOnRender = false;
        await user.click(screen.getByText('Pokušaj Ponovo'));

        expect(screen.getByText('Child content')).toBeInTheDocument();
    });

    it('has a link to home page', () => {
        throwOnRender = true;
        render(
            <ErrorBoundary>
                <MaybeThrow />
            </ErrorBoundary>
        );
        const homeLink = screen.getByText('Početna');
        expect(homeLink.closest('a')).toHaveAttribute('href', '/');
    });
});
