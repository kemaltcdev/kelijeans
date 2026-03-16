import { useState } from 'react';

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#0F0F10] text-white py-2.5 px-4 relative">
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/80 text-center pr-6">
        Besplatna dostava za narudžbe iznad 99 KM
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-1 top-1/2 -translate-y-1/2 p-3 text-white/60 hover:text-white transition-colors"
        aria-label="Zatvori"
      >
        <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
          <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      </button>
    </div>
  );
}
