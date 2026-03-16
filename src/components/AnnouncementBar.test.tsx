import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AnnouncementBar } from './AnnouncementBar';

describe('AnnouncementBar', () => {
    it('renders the free shipping message', () => {
        render(<AnnouncementBar />);
        expect(screen.getByText(/Besplatna dostava/i)).toBeInTheDocument();
        expect(screen.getByText(/99 KM/)).toBeInTheDocument();
    });

    it('renders a dismiss button', () => {
        render(<AnnouncementBar />);
        expect(screen.getByRole('button', { name: 'Zatvori' })).toBeInTheDocument();
    });

    it('hides the bar when dismissed', async () => {
        const user = userEvent.setup();
        render(<AnnouncementBar />);

        await user.click(screen.getByRole('button', { name: 'Zatvori' }));
        expect(screen.queryByText(/Besplatna dostava/i)).not.toBeInTheDocument();
    });
});
