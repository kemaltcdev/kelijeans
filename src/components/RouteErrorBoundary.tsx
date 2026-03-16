import { Component, type ReactNode } from 'react';
import { AlertTriangleIcon, RefreshCwIcon, HomeIcon } from 'lucide-react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
}

export class RouteErrorBoundary extends Component<Props, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error('[RouteErrorBoundary]', error, info.componentStack);
    }

    private handleRetry = () => {
        this.setState({ hasError: false });
    };

    render() {
        if (!this.state.hasError) return this.props.children;

        return (
            <div className="min-h-[60vh] bg-white flex items-center justify-center px-6">
                <div className="max-w-sm w-full text-center">
                    <div className="w-14 h-14 border border-[#E5E5E5] flex items-center justify-center mx-auto mb-6">
                        <AlertTriangleIcon className="h-5 w-5 text-[#C0C0C0]" strokeWidth={1.5} />
                    </div>

                    <h2 className="font-heading font-bold text-base uppercase tracking-[0.2em] text-[#0F0F10] mb-2">
                        Greška pri učitavanju
                    </h2>
                    <p className="text-sm text-[#7A7A7A] font-light leading-relaxed mb-8">
                        Stranica se nije mogla učitati. Pokušajte ponovo ili se vratite na početnu.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                            onClick={this.handleRetry}
                            className="inline-flex items-center justify-center gap-2 border border-[#0F0F10] text-[#0F0F10] text-xs font-bold uppercase tracking-[0.2em] px-8 py-3.5 hover:bg-[#0F0F10] hover:text-white transition-colors duration-300"
                        >
                            <RefreshCwIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                            Pokušaj Ponovo
                        </button>
                        <a
                            href="/"
                            className="inline-flex items-center justify-center gap-2 border border-[#E5E5E5] text-[#7A7A7A] text-xs font-bold uppercase tracking-[0.2em] px-8 py-3.5 hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors duration-300"
                        >
                            <HomeIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                            Početna
                        </a>
                    </div>
                </div>
            </div>
        );
    }
}
