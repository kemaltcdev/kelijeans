import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Newsletter } from './Newsletter';
import { ToastProvider } from '../context/ToastContext';

function renderNewsletter() {
    return render(
        <ToastProvider>
            <Newsletter />
        </ToastProvider>,
    );
}

describe('Newsletter', () => {
    it('renders the heading', () => {
        renderNewsletter();
        expect(screen.getByText('PRVI SAZNAJ')).toBeInTheDocument();
    });

    it('renders email input with required attribute', () => {
        renderNewsletter();
        const input = screen.getByPlaceholderText('Tvoja email adresa');
        expect(input).toBeInTheDocument();
        expect(input).toHaveAttribute('type', 'email');
        expect(input).toBeRequired();
    });

    it('renders submit button', () => {
        renderNewsletter();
        expect(screen.getByRole('button', { name: /Pretplati Se/i })).toBeInTheDocument();
    });

    it('shows success toast on valid submit', async () => {
        const user = userEvent.setup();
        renderNewsletter();

        await user.type(screen.getByPlaceholderText('Tvoja email adresa'), 'test@example.com');
        await user.click(screen.getByRole('button', { name: /Pretplati Se/i }));

        expect(screen.getByText(/Uspješno ste se pretplatili/i)).toBeInTheDocument();
    });

    it('has accessible email input label', () => {
        renderNewsletter();
        const input = screen.getByLabelText('Email adresa za newsletter');
        expect(input).toBeInTheDocument();
    });

    it('displays disclaimer text', () => {
        renderNewsletter();
        expect(screen.getByText(/Bez spama/i)).toBeInTheDocument();
    });
});
