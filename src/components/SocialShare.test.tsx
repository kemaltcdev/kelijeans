import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SocialShare } from './SocialShare';

beforeEach(() => {
    vi.restoreAllMocks();
});

describe('SocialShare', () => {
    it('renders all share buttons', () => {
        render(<SocialShare />);
        expect(screen.getByLabelText('Podijeli na Facebooku')).toBeInTheDocument();
        expect(screen.getByLabelText('Podijeli na WhatsAppu')).toBeInTheDocument();
        expect(screen.getByLabelText('Podijeli na Viberu')).toBeInTheDocument();
        expect(screen.getByLabelText(/link/i)).toBeInTheDocument();
    });

    it('renders "Podijeli" label', () => {
        render(<SocialShare />);
        expect(screen.getByText('Podijeli')).toBeInTheDocument();
    });

    it('opens window on Facebook click', async () => {
        const user = userEvent.setup();
        const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
        render(<SocialShare />);

        await user.click(screen.getByLabelText('Podijeli na Facebooku'));
        expect(openSpy).toHaveBeenCalledTimes(1);
        expect(openSpy.mock.calls[0][0]).toContain('facebook.com/sharer');
    });

    it('opens window on WhatsApp click', async () => {
        const user = userEvent.setup();
        const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
        render(<SocialShare />);

        await user.click(screen.getByLabelText('Podijeli na WhatsAppu'));
        expect(openSpy).toHaveBeenCalledTimes(1);
        expect(openSpy.mock.calls[0][0]).toContain('wa.me');
    });

    it('copies link and shows confirmation', async () => {
        const user = userEvent.setup();
        const writeTextMock = vi.fn().mockResolvedValue(undefined);
        Object.defineProperty(navigator, 'clipboard', {
            value: { writeText: writeTextMock },
            writable: true,
            configurable: true,
        });

        render(<SocialShare />);
        await user.click(screen.getByLabelText('Kopiraj link'));

        expect(writeTextMock).toHaveBeenCalled();
        expect(screen.getByText('Kopirano!')).toBeInTheDocument();
        expect(screen.getByLabelText('Link kopiran')).toBeInTheDocument();
    });
});
