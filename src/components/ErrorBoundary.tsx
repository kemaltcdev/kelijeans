import { Component, type ReactNode } from 'react';
import { AlertTriangleIcon } from 'lucide-react';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error('[ErrorBoundary]', error, info.componentStack);
    }

    private handleReset = () => {
        this.setState({ hasError: false });
    };

    render() {
        if (!this.state.hasError) return this.props.children;

        if (this.props.fallback) return this.props.fallback;

        return (
            <div className="min-h-screen bg-white flex items-center justify-center px-6">
                <div className="max-w-md w-full text-center">
                    <div className="w-16 h-16 border border-[#E5E5E5] flex items-center justify-center mx-auto mb-8">
                        <AlertTriangleIcon className="h-6 w-6 text-[#C0C0C0]" strokeWidth={1.5} />
                    </div>

                    <h1 className="font-heading font-bold text-lg uppercase tracking-[0.2em] text-[#0F0F10] mb-3">
                        Došlo je do greške
                    </h1>
                    <p className="text-sm text-[#7A7A7A] font-light tracking-wide mb-10 max-w-sm mx-auto leading-relaxed">
                        Nešto je pošlo po krivu. Molimo pokušajte ponovo ili se vratite na početnu stranicu.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                            onClick={this.handleReset}
                            className="border border-[#0F0F10] text-[#0F0F10] text-xs font-bold uppercase tracking-[0.25em] px-10 py-4 hover:bg-[#0F0F10] hover:text-white transition-colors duration-300"
                        >
                            Pokušaj Ponovo
                        </button>
                        <a
                            href="/"
                            className="border border-[#E5E5E5] text-[#7A7A7A] text-xs font-bold uppercase tracking-[0.25em] px-10 py-4 hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors duration-300"
                        >
                            Početna
                        </a>
                    </div>
                </div>
            </div>
        );
    }
}
