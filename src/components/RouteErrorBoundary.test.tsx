import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RouteErrorBoundary } from './RouteErrorBoundary';

vi.spyOn(console, 'error').mockImplementation(() => {});

let throwOnRender = false;

function MaybeThrow() {
    if (throwOnRender) throw new Error('Route error');
    return <div>Route content</div>;
}

beforeEach(() => {
    throwOnRender = false;
});

describe('RouteErrorBoundary', () => {
    it('renders children when no error', () => {
        render(
            <RouteErrorBoundary>
                <div>Page loaded</div>
            </RouteErrorBoundary>
        );
        expect(screen.getByText('Page loaded')).toBeInTheDocument();
    });

    it('shows route-level error UI when child throws', () => {
        throwOnRender = true;
        render(
            <RouteErrorBoundary>
                <MaybeThrow />
            </RouteErrorBoundary>
        );
        expect(screen.getByText('Greška pri učitavanju')).toBeInTheDocument();
        expect(screen.getByText('Pokušaj Ponovo')).toBeInTheDocument();
        expect(screen.getByText('Početna')).toBeInTheDocument();
    });

    it('recovers when retry is clicked', async () => {
        const user = userEvent.setup();
        throwOnRender = true;

        render(
            <RouteErrorBoundary>
                <MaybeThrow />
            </RouteErrorBoundary>
        );
        expect(screen.getByText('Greška pri učitavanju')).toBeInTheDocument();

        throwOnRender = false;
        await user.click(screen.getByText('Pokušaj Ponovo'));

        expect(screen.getByText('Route content')).toBeInTheDocument();
    });
});
