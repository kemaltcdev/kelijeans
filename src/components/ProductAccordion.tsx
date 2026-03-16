import { useState, useEffect } from 'react';
import { PlusIcon, XIcon } from 'lucide-react';

export function ProductAccordion() {
    const [openDrawer, setOpenDrawer] = useState<string | null>(null);

    const sections = [
        {
            id: 'details',
            title: 'Detalji Proizvoda',
            content: 'Dizajnirano sa pojasom srednje visine i uskim krojem duž bokova i bedara. Sadrži klasični dizajn s 5 džepova i brendirane metalne detalje. Nogavice se savršeno sužavaju kako bi prirodno padale preko patika ili čizama.'
        },
        {
            id: 'material',
            title: 'Materijal i Održavanje',
            content: '98% pamuk, 2% elastin. Prati u mašini okrenuto naopako sa sličnim bojama na niskoj temperaturi. Ne izbjeljivati. Sušiti u sušilici na niskoj temperaturi ili sušiti na zraku radi očuvanja teksasa.'
        },
        {
            id: 'delivery',
            title: 'Dostava i Povrat',
            content: 'Standardna dostava u roku od 2–4 radna dana. Zamjena veličine je moguća u roku od 7 dana od preuzimanja, za artikle u originalnom, nenošenom stanju sa pričvršćenim etiketama.'
        }
    ];

    // Prevent body scroll when drawer is open
    useEffect(() => {
        if (openDrawer) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [openDrawer]);

    return (
        <>
            <div className="flex flex-col w-full border-t border-[#E5E5E5] group/accordion">
                {sections.map((section) => (
                    <button
                        key={section.id}
                        onClick={() => setOpenDrawer(section.id)}
                        className="w-full py-6 flex justify-between items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F10] focus-visible:ring-offset-2 border-b border-[#E5E5E5]"
                    >
                        <span className="text-[10px] md:text-xs uppercase font-bold tracking-[0.2em] text-[#0F0F10] group-hover:text-[#7A7A7A] transition-colors">
                            {section.title}
                        </span>
                        <div className="text-[#0F0F10] group-hover:text-[#7A7A7A] transition-transform duration-300 group-hover:rotate-90">
                            <PlusIcon className="h-4 w-4" strokeWidth={1.5} />
                        </div>
                    </button>
                ))}
            </div>

            {/* Drawer Overlay */}
            {openDrawer && (
                <div
                    className="fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm transition-opacity"
                    onClick={() => setOpenDrawer(null)}
                />
            )}

            {/* Drawer Panel */}
            <div
                role="dialog"
                aria-modal="true"
                aria-label={sections.find(s => s.id === openDrawer)?.title ?? 'Detalji'}
                className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[101] shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${openDrawer ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {openDrawer && (
                    <div className="flex flex-col h-full">
                        <div className="flex items-center justify-between p-6 md:p-8 border-b border-[#E5E5E5]">
                            <h3 className="text-[10px] md:text-xs uppercase font-bold tracking-[0.2em] text-[#0F0F10]">
                                {sections.find(s => s.id === openDrawer)?.title}
                            </h3>
                            <button
                                onClick={() => setOpenDrawer(null)}
                                aria-label="Zatvori"
                                className="p-2 -mr-2 text-[#0F0F10] hover:rotate-90 transition-transform duration-300 focus-visible:ring-2 focus-visible:ring-[#0F0F10] focus-visible:ring-offset-2"
                            >
                                <XIcon className="h-5 w-5" strokeWidth={1.5} />
                            </button>
                        </div>
                        <div className="p-6 md:p-8 overflow-y-auto">
                            <p className="text-sm text-[#7A7A7A] font-light leading-relaxed">
                                {sections.find(s => s.id === openDrawer)?.content}
                            </p>
                        </div>

                        <div className="mt-auto p-6 md:p-8 bg-[#F5F5F5]">
                            <p className="text-xs uppercase tracking-widest text-[#7A7A7A] font-bold">
                                Imate pitanja?
                            </p>
                            <a href="#" className="text-xs text-[#0F0F10] border-b border-[#0F0F10] pb-0.5 mt-2 inline-block hover:text-[#7A7A7A] hover:border-[#7A7A7A] transition-colors font-bold uppercase tracking-widest">
                                Kontaktirajte nas
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
