import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { RulerIcon, ArrowRightIcon } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Breadcrumbs } from '../components/Breadcrumbs';

const jeansSizes = [
  { size: '28', waist: '71–74', hip: '90–93', label: '' },
  { size: '30', waist: '76–79', hip: '95–98', label: '' },
  { size: '32', waist: '81–84', hip: '100–103', label: '' },
  { size: '34', waist: '86–89', hip: '105–108', label: '' },
  { size: '36', waist: '91–94', hip: '110–113', label: '' },
];

const tshirtSizes = [
  { size: 'S',  chest: '88–93',  shoulder: '43', length: '70' },
  { size: 'M',  chest: '94–99',  shoulder: '45', length: '72' },
  { size: 'L',  chest: '100–105', shoulder: '47', length: '74' },
  { size: 'XL', chest: '106–111', shoulder: '49', length: '76' },
  { size: 'XXL', chest: '112–117', shoulder: '51', length: '78' },
];

export function SizeGuidePage() {
  usePageMeta('Vodič za Veličine', 'KELI JEANS vodič za veličine. Izmjerite se i pronađite savršen fit za farmerke i majice.');

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'Vodič za Veličine' }]} />
      </div>

      {/* ── HERO ── */}
      <section className="border-b border-[#E5E5E5] py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-6">
            Keli Jeans — Informacije
          </p>
          <h1 className="font-heading text-6xl md:text-[8rem] lg:text-[10rem] font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.85] mb-8">
            VODIČ ZA<br />VELIČINE
          </h1>
          <p className="text-base md:text-lg text-[#7A7A7A] font-light max-w-lg leading-relaxed">
            Izmjerite se jednom i birajte svoju veličinu
            s pouzdanjem — svaki put.
          </p>
        </div>
      </section>

      {/* ── HOW TO MEASURE ── */}
      <section className="py-20 md:py-28 bg-[#F5F5F5] border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
                Korak 1
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-6">
                KAKO SE<br />IZMJERITI
              </h2>
              <p className="text-base text-[#7A7A7A] font-light leading-relaxed">
                Koristite mekanu mjernu traku. Stojte uspravno,
                ali opušteno. Za najtačnije rezultate neka vam
                neko drugi pomogne.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#E5E5E5] border border-[#E5E5E5]">
              {[
                {
                  icon: <RulerIcon className="h-6 w-6" strokeWidth={1.5} />,
                  title: 'Struk',
                  desc: 'Izmjerite oko najužeg dijela struka — obično oko 2–3 cm iznad pupka. Traka treba biti ravna i ne previše zategnuta.',
                },
                {
                  icon: <RulerIcon className="h-6 w-6" strokeWidth={1.5} />,
                  title: 'Kukovi',
                  desc: 'Stanite sa spojenim nogama. Izmjerite oko najšireg dijela kukova i zadnjice. Obično oko 20 cm ispod pojasa.',
                },
                {
                  icon: <RulerIcon className="h-6 w-6" strokeWidth={1.5} />,
                  title: 'Grudi (majice)',
                  desc: 'Izmjerite horizontalno oko najšireg dijela grudi, ispod pazuha. Traka treba biti paralelna s podom.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white p-8 flex flex-col gap-5">
                  <div className="w-12 h-12 border border-[#E5E5E5] flex items-center justify-center text-[#0F0F10]">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#0F0F10] mb-2">
                      {item.title}
                    </p>
                    <p className="text-sm text-[#7A7A7A] font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── JEANS SIZE TABLE ── */}
      <section className="py-20 md:py-32 border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            <div className="lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
                Tabela Veličina
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-6">
                FARMERKE
              </h2>
              <p className="text-base text-[#7A7A7A] font-light leading-relaxed">
                Sve mjere su u centimetrima. Ako ste između dvije veličine, preporučujemo da odaberete veću.
              </p>
            </div>

            <div className="lg:col-span-9 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#0F0F10]">
                    <th className="text-left py-4 pr-8 text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] whitespace-nowrap">
                      Veličina
                    </th>
                    <th className="text-left py-4 pr-8 text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] whitespace-nowrap">
                      Struk (cm)
                    </th>
                    <th className="text-left py-4 pr-8 text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] whitespace-nowrap">
                      Kukovi (cm)
                    </th>
                    <th className="text-left py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] whitespace-nowrap">
                      Odgovara EU
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {jeansSizes.map((row, i) => (
                    <tr
                      key={row.size}
                      className={`border-b border-[#E5E5E5] transition-colors duration-150 hover:bg-[#F9F9F9] ${i === 0 ? 'border-t border-[#E5E5E5]' : ''}`}
                    >
                      <td className="py-5 pr-8 font-heading text-2xl font-bold text-[#0F0F10] leading-none">
                        {row.size}
                      </td>
                      <td className="py-5 pr-8 text-base text-[#0F0F10] font-light">
                        {row.waist}
                      </td>
                      <td className="py-5 pr-8 text-base text-[#0F0F10] font-light">
                        {row.hip}
                      </td>
                      <td className="py-5 text-base text-[#7A7A7A] font-light">
                        {44 + i * 2}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>

      {/* ── T-SHIRTS SIZE TABLE ── */}
      <section className="py-20 md:py-32 bg-[#F5F5F5] border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            <div className="lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
                Tabela Veličina
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-6">
                MAJICE
              </h2>
              <p className="text-base text-[#7A7A7A] font-light leading-relaxed">
                Mjere odgovaraju standardnim EU veličinama.
                Za opušteniji fit, odaberite jednu veličinu više.
              </p>
            </div>

            <div className="lg:col-span-9 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#0F0F10]">
                    {['Veličina', 'Grudi (cm)', 'Ramena (cm)', 'Dužina (cm)'].map((h) => (
                      <th key={h} className="text-left py-4 pr-8 last:pr-0 text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tshirtSizes.map((row, i) => (
                    <tr
                      key={row.size}
                      className={`border-b border-[#E5E5E5] transition-colors duration-150 hover:bg-white ${i === 0 ? 'border-t border-[#E5E5E5]' : ''}`}
                    >
                      <td className="py-5 pr-8 font-heading text-2xl font-bold text-[#0F0F10] leading-none">
                        {row.size}
                      </td>
                      <td className="py-5 pr-8 text-base text-[#0F0F10] font-light">{row.chest}</td>
                      <td className="py-5 pr-8 text-base text-[#0F0F10] font-light">{row.shoulder}</td>
                      <td className="py-5 text-base text-[#0F0F10] font-light">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>

      {/* ── FIT TIPS ── */}
      <section className="py-20 md:py-32 border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">

          <div className="mb-12 md:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
              Savjeti za Fit
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9]">
              KOJI KROJ<br />ZA KOJI STAS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E5E5] border border-[#E5E5E5]">
            {[
              {
                fit: 'Slim Fit',
                best: 'Vitkiji do atletski stav',
                desc: 'Prati linije tijela bez da je pretijestan. Moderno i uredno.',
              },
              {
                fit: 'Regular Fit',
                best: 'Svaki tip tijela',
                desc: 'Klasičan kroj s dovoljno prostora za udoban svakodnevni nošenje.',
              },
              {
                fit: 'Relaxed Fit',
                best: 'Atletskiji ili širi stav',
                desc: 'Opušteni kroj s više prostora kroz bokove i bedra. Casual vibe.',
              },
              {
                fit: 'Baggy',
                best: 'Svi stavovi — oversized look',
                desc: 'Široki kroj za streetwear stil. Slagati s uskim gornjim dijelom.',
              },
            ].map((item) => (
              <div key={item.fit} className="bg-white p-8 md:p-10 flex flex-col gap-4 group hover:bg-[#F9F9F9] transition-colors">
                <p className="font-heading text-xl font-bold uppercase tracking-tight text-[#0F0F10]">
                  {item.fit}
                </p>
                <div className="w-8 h-px bg-[#E5E5E5] group-hover:bg-[#0F0F10] transition-colors duration-300" />
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#7A7A7A]">
                  Preporučeno za: {item.best}
                </p>
                <p className="text-sm text-[#7A7A7A] font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── STILL UNSURE ── */}
      <section className="bg-[#0F0F10] py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 mb-4">
              Niste sigurni?
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-white leading-[0.9]">
              MI ĆEMO VAM<br />POMOĆI.
            </h2>
            <p className="text-white/60 text-base font-light mt-6 leading-relaxed max-w-md">
              Slobodno nas kontaktirajte s pitanjem o veličinama
              — odgovaramo u roku od 1–2 radna dana.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-white text-[#0F0F10] px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#E5E5E5] transition-colors duration-300"
            >
              Kontaktirajte nas
              <ArrowRightIcon className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-3 border border-white/30 text-white px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:border-white hover:bg-white/10 transition-colors duration-300"
            >
              Pogledaj Shop
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
