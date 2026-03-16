import { useState } from 'react';
import { LinkIcon, CheckIcon } from 'lucide-react';

export function SocialShare() {
    const [copied, setCopied] = useState(false);

    const url = typeof window !== 'undefined' ? window.location.href : '';
    const text = 'Pogledajte ovaj proizvod na KELI JEANS!';

    const share = (platform: string) => {
        const encoded = encodeURIComponent(url);
        const encodedText = encodeURIComponent(text);

        const urls: Record<string, string> = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
            whatsapp: `https://wa.me/?text=${encodedText}%20${encoded}`,
            viber: `viber://forward?text=${encodedText}%20${encoded}`,
        };

        window.open(urls[platform], '_blank', 'noopener,noreferrer,width=600,height=400');
    };

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback
            const input = document.createElement('input');
            input.value = url;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            document.body.removeChild(input);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="mb-12">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#0F0F10] block mb-4">
                Podijeli
            </span>
            <div className="flex items-center gap-2">
                {/* Facebook */}
                <button
                    onClick={() => share('facebook')}
                    className="w-10 h-10 border border-[#E5E5E5] flex items-center justify-center text-[#7A7A7A] hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors"
                    aria-label="Podijeli na Facebooku"
                >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 1.09.044 1.541.11v3.254h-1.108c-1.375 0-1.804.652-1.804 1.87v2.324h3.86l-.663 3.667h-3.197v8.35C18.62 22.642 22 17.735 22 12.069 22 6.272 17.627 1.5 12 1.5S2 6.272 2 12.069c0 4.956 3.088 9.186 7.101 11.622z" />
                    </svg>
                </button>

                {/* WhatsApp */}
                <button
                    onClick={() => share('whatsapp')}
                    className="w-10 h-10 border border-[#E5E5E5] flex items-center justify-center text-[#7A7A7A] hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors"
                    aria-label="Podijeli na WhatsAppu"
                >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                </button>

                {/* Viber */}
                <button
                    onClick={() => share('viber')}
                    className="w-10 h-10 border border-[#E5E5E5] flex items-center justify-center text-[#7A7A7A] hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors"
                    aria-label="Podijeli na Viberu"
                >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.541 6.749.448 9.882.355 13.016.17 18.907 5.65 20.464h.005l-.005 2.324s-.037.94.584 1.132c.75.232 1.19-.482 1.907-1.253.394-.425.936-1.049 1.347-1.527 3.716.313 6.57-.4 6.895-.51.75-.256 4.99-.786 5.683-6.42.712-5.803-.337-9.467-2.224-11.13l-.001-.002c-.532-.54-2.674-2.06-7.096-2.112 0 0-.344-.01-.795-.004zM11.457 1.4h.662c3.74.045 5.655 1.3 6.095 1.756 1.613 1.42 2.512 4.717 1.887 9.837-.577 4.684-4.093 5.088-4.733 5.306-.27.09-2.736.71-5.884.488 0 0-2.33 2.81-3.058 3.547-.114.115-.249.162-.338.139-.124-.032-.158-.183-.156-.405l.026-3.848C1.797 16.855 1.78 12.14 1.852 9.76c.076-2.669.718-4.864 2.162-6.302 1.96-1.812 5.584-2.09 7.443-2.057zM12.2 4.32c-.14 0-.255.113-.256.256 0 .142.112.258.255.258 1.064.01 2.088.432 2.87 1.196.783.764 1.227 1.802 1.246 2.91.003.142.119.255.261.253.142-.002.256-.12.253-.262-.022-1.228-.513-2.378-1.381-3.224A4.589 4.589 0 0012.2 4.32zm-3.578.8c-.208-.012-.411.07-.573.239l-.762.73c-.316.315-.461.766-.393 1.19.226 1.49.773 2.922 1.582 4.183.836 1.497 1.951 2.82 3.283 3.911 1.261.898 2.687 1.54 4.2 1.878.335.08.688-.019.936-.268l.72-.7c.294-.283.335-.758.096-1.088l-1.593-2.12c-.22-.293-.635-.356-.94-.15l-1.185.804a.36.36 0 01-.376.032 11.763 11.763 0 01-2.165-1.628c-.578-.535-1.095-1.136-1.533-1.792a.348.348 0 01.003-.39l.755-1.17c.185-.3.152-.687-.083-.95L9.228 5.4a.728.728 0 00-.606-.28zm5.882.56c-.144-.003-.262.11-.265.252-.003.142.11.26.252.263.737.014 1.428.31 1.948.836.519.525.806 1.22.806 1.958a.258.258 0 00.256.257h.003a.258.258 0 00.254-.26 3.294 3.294 0 00-.973-2.367 3.26 3.26 0 00-2.28-1.002zm.258 1.204c-.14-.007-.26.1-.27.24-.01.142.1.264.24.274.4.03.764.2 1.03.48.267.28.416.643.42 1.023 0 .143.118.257.26.256a.257.257 0 00.254-.263 2.33 2.33 0 00-.598-1.46 2.307 2.307 0 00-1.466-.683c-.025-.001-.048-.001-.07.002z" />
                    </svg>
                </button>

                {/* Copy Link */}
                <button
                    onClick={copyLink}
                    className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 ${copied
                        ? 'border-[#0F0F10] text-[#0F0F10] bg-[#F5F5F5]'
                        : 'border-[#E5E5E5] text-[#7A7A7A] hover:border-[#0F0F10] hover:text-[#0F0F10]'
                    }`}
                    aria-label={copied ? 'Link kopiran' : 'Kopiraj link'}
                >
                    {copied
                        ? <CheckIcon className="w-4 h-4" strokeWidth={2} />
                        : <LinkIcon className="w-4 h-4" strokeWidth={1.5} />
                    }
                </button>

                {copied && (
                    <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#7A7A7A] ml-1 animate-slide-up">
                        Kopirano!
                    </span>
                )}
            </div>
        </div>
    );
}
