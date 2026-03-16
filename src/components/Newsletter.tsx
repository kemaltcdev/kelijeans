import { useToast } from '../context/ToastContext.tsx';

export function Newsletter() {
  const { toast } = useToast();

  return (
    <section className="py-20 md:py-28 bg-[#F5F5F5] border-t border-[#E5E5E5]">
      <div className="max-w-2xl mx-auto px-6 md:px-12 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-6">
          Newsletter
        </p>
        <h2 className="font-heading text-2xl md:text-4xl uppercase tracking-tighter text-[#0F0F10] font-bold mb-6 leading-tight">
          PRVI SAZNAJ
        </h2>
        <p className="text-[#7A7A7A] mb-14 text-xs md:text-sm font-light tracking-[0.15em] uppercase leading-relaxed">
          Pretplati se i budi prvi koji saznaje za nove kolekcije i ekskluzivne ponude.
        </p>

        <form
          className="flex flex-col sm:flex-row max-w-lg mx-auto gap-0"
          onSubmit={(e) => { e.preventDefault(); toast('Uspješno ste se pretplatili!'); }}
        >
          <input
            type="email"
            placeholder="Tvoja email adresa"
            aria-label="Email adresa za newsletter"
            className="flex-1 bg-white px-6 py-5 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F10] focus-visible:ring-offset-2 transition-colors placeholder:text-[#C0C0C0] placeholder:font-light placeholder:tracking-widest border border-[#E5E5E5] focus:border-[#0F0F10] rounded-none"
            required
          />
          <button
            type="submit"
            className="bg-[#0F0F10] text-white px-10 py-5 uppercase tracking-[0.2em] font-bold text-xs hover:bg-[#1A1A1D] transition-colors duration-300 whitespace-nowrap border border-[#0F0F10]"
          >
            Pretplati Se
          </button>
        </form>

        <p className="text-xs text-[#737373] font-light tracking-wide mt-6 uppercase">
          Bez spama. Otkaži u bilo kom trenutku.
        </p>
      </div>
    </section>
  );
}
