import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { SlidersHorizontalIcon, XIcon, CheckIcon, ChevronDownIcon } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

const filterCategories = [
    { name: 'Veličina', options: ['28', '30', '32', '34', '36'] },
    { name: 'Boja', options: ['Crna', 'Plava', 'Siva', 'Izbijeljena'] },
    { name: 'Kroj', options: ['Slim Fit', 'Regular Fit', 'Opusteni Kroj (Relaxed)', 'Široki Kroj (Baggy)'] },
    { name: 'Cijena', options: ['Ispod 50 KM', '50 KM - 100 KM', 'Preko 100 KM'] },
    { name: 'Dostupnost', options: ['Na stanju', 'Uskoro ponovo'] },
];

const sortOptions = ['Najnovije', 'Cijena: Rastuce', 'Cijena: Opadajuce', 'Najprodavanije'];

export function FilterBar() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
    const [activeSort, setActiveSort] = useState('Najnovije');
    const [sortOpen, setSortOpen] = useState(false);
    const drawerRef = useFocusTrap(isOpen, () => setIsOpen(false));

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    // Close sort on outside click
    useEffect(() => {
        if (!sortOpen) return;
        const handler = () => setSortOpen(false);
        document.addEventListener('click', handler);
        return () => document.removeEventListener('click', handler);
    }, [sortOpen]);

    const toggleFilter = useCallback((category: string, option: string) => {
        setSelectedFilters(prev => {
            const current = prev[category] || [];
            if (current.includes(option)) {
                const updated = current.filter(o => o !== option);
                if (updated.length === 0) {
                    const { [category]: _, ...rest } = prev;
                    return rest;
                }
                return { ...prev, [category]: updated };
            }
            return { ...prev, [category]: [...current, option] };
        });
    }, []);

    const removeFilter = useCallback((category: string, option: string) => {
        setSelectedFilters(prev => {
            const current = prev[category] || [];
            const updated = current.filter(o => o !== option);
            if (updated.length === 0) {
                const { [category]: _, ...rest } = prev;
                return rest;
            }
            return { ...prev, [category]: updated };
        });
    }, []);

    const clearAllFilters = useCallback(() => {
        setSelectedFilters({});
    }, []);

    const isOptionSelected = (category: string, option: string) =>
        (selectedFilters[category] || []).includes(option);

    const activeFilterCount = Object.values(selectedFilters).reduce((sum, arr) => sum + arr.length, 0);

    const allActiveTags = Object.entries(selectedFilters).flatMap(([category, options]) =>
        options.map(option => ({ category, option }))
    );

    const drawer = createPortal(
        <div className={`fixed inset-0 z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                onClick={() => setIsOpen(false)}
            />

            <div
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                aria-label="Filteri"
                className={`absolute top-0 right-0 w-[85%] sm:w-[400px] md:w-[440px] h-full bg-white shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 md:px-8 py-6 border-b border-[#E5E5E5]">
                    <div className="flex items-center gap-3">
                        <h3 className="font-heading font-bold text-lg uppercase tracking-[0.1em] text-[#0F0F10]">
                            Filteri
                        </h3>
                        {activeFilterCount > 0 && (
                            <span className="bg-[#0F0F10] text-white text-[9px] font-bold w-5 h-5 flex items-center justify-center leading-none">
                                {activeFilterCount}
                            </span>
                        )}
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        aria-label="Zatvori filtere"
                        className="p-2 -mr-2 text-[#0F0F10] hover:text-[#7A7A7A] transition-colors focus-visible:ring-2 focus-visible:ring-[#0F0F10] focus-visible:ring-offset-2"
                    >
                        <XIcon className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                </div>

                {/* Filter Content */}
                <div className="flex-1 overflow-y-auto px-6 md:px-8 py-8 flex flex-col gap-10">
                    {filterCategories.map(category => {
                        const count = (selectedFilters[category.name] || []).length;
                        return (
                            <div key={category.name} className="flex flex-col gap-4">
                                <div className="flex items-center justify-between">
                                    <h4 className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#7A7A7A]">
                                        {category.name}
                                    </h4>
                                    {count > 0 && (
                                        <span className="text-[10px] font-bold text-[#0F0F10]">
                                            {count}
                                        </span>
                                    )}
                                </div>
                                <div className="flex flex-col gap-3.5">
                                    {category.options.map(option => (
                                        <label
                                            key={option}
                                            className="flex items-center gap-3.5 cursor-pointer group"
                                            onClick={() => toggleFilter(category.name, option)}
                                        >
                                            <div className={`w-[18px] h-[18px] border flex items-center justify-center flex-shrink-0 transition-colors ${
                                                isOptionSelected(category.name, option)
                                                    ? 'bg-[#0F0F10] border-[#0F0F10]'
                                                    : 'border-[#D0D0D0] group-hover:border-[#0F0F10]'
                                            }`}>
                                                {isOptionSelected(category.name, option) && (
                                                    <CheckIcon className="w-3 h-3 text-white" strokeWidth={2.5} />
                                                )}
                                            </div>
                                            <span className={`text-sm leading-none pt-px transition-colors ${
                                                isOptionSelected(category.name, option)
                                                    ? 'text-[#0F0F10] font-medium'
                                                    : 'text-[#0F0F10] font-light group-hover:text-[#7A7A7A]'
                                            }`}>
                                                {option}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer */}
                <div className="px-6 md:px-8 py-6 border-t border-[#E5E5E5] flex gap-4 bg-white mt-auto">
                    <button
                        onClick={clearAllFilters}
                        className="flex-1 border border-[#0F0F10] text-[#0F0F10] py-4 text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-[#F5F5F5] transition-colors"
                    >
                        Očisti
                    </button>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex-1 bg-[#0F0F10] text-white py-4 text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors"
                    >
                        Prikaži Rezultate
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    );

    return (
        <>
            {/* Inline toolbar — no separate bar, lives inside ShopPage's product count row */}
            <div className="flex items-center gap-3 md:gap-5">
                {/* Filter trigger */}
                <button
                    onClick={() => setIsOpen(true)}
                    className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-[#0F0F10] hover:text-[#7A7A7A] transition-colors"
                    aria-label="Otvori filtere"
                >
                    <SlidersHorizontalIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Filteri
                    {activeFilterCount > 0 && (
                        <span className="bg-[#0F0F10] text-white text-[9px] font-bold w-[18px] h-[18px] flex items-center justify-center leading-none">
                            {activeFilterCount}
                        </span>
                    )}
                </button>

                {/* Sort */}
                <div className="relative">
                    <button
                        onClick={(e) => { e.stopPropagation(); setSortOpen(!sortOpen); }}
                        aria-expanded={sortOpen}
                        aria-haspopup="listbox"
                        className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-[0.2em] text-[#7A7A7A] hover:text-[#0F0F10] transition-colors"
                    >
                        {activeSort}
                        <ChevronDownIcon className={`w-3 h-3 transition-transform duration-300 ${sortOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {sortOpen && (
                        <div
                            role="listbox"
                            aria-label="Sortiraj"
                            className="absolute top-[calc(100%+8px)] right-0 w-[200px] bg-white border border-[#E5E5E5] shadow-lg z-50 py-1"
                        >
                            {sortOptions.map(option => (
                                <button
                                    key={option}
                                    role="option"
                                    aria-selected={activeSort === option}
                                    onClick={() => { setActiveSort(option); setSortOpen(false); }}
                                    className={`w-full text-left px-5 py-3 text-xs transition-colors ${
                                        activeSort === option
                                            ? 'text-[#0F0F10] font-bold bg-[#F9F9F9]'
                                            : 'text-[#0F0F10] font-light hover:bg-[#F5F5F5]'
                                    }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
                <div className="flex items-center gap-2 flex-wrap mt-4">
                    {allActiveTags.map(({ category, option }) => (
                        <button
                            key={`${category}-${option}`}
                            onClick={() => removeFilter(category, option)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#E5E5E5] text-[10px] font-bold uppercase tracking-[0.1em] text-[#0F0F10] transition-colors hover:border-[#0F0F10] hover:bg-[#0F0F10] hover:text-white group"
                        >
                            {option}
                            <XIcon className="w-2.5 h-2.5 opacity-40 group-hover:opacity-100 transition-opacity" strokeWidth={2} />
                        </button>
                    ))}
                    <button
                        onClick={clearAllFilters}
                        className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#7A7A7A] underline underline-offset-4 hover:text-[#0F0F10] transition-colors ml-1"
                    >
                        Očisti
                    </button>
                </div>
            )}

            {drawer}
        </>
    );
}
