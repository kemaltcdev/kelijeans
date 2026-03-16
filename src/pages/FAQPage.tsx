import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link } from 'react-router-dom';
import { PlusIcon, MinusIcon, ArrowRightIcon } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Breadcrumbs } from '../components/Breadcrumbs';

const faqGroups = [
  {
    group: 'Dostava',
    items: [
      {
        q: 'Koliko traje dostava?',
        a: 'Narudžbe se isporučuju u roku od 2–4 radna dana od potvrde narudžbe. Nakon slanja primit ćete email s informacijama o praćenju pošiljke.',
      },
      {
        q: 'Koliko košta dostava?',
        a: 'Dostava je besplatna za sve narudžbe iznad 99 KM. Za narudžbe ispod tog iznosa troškovi dostave se obračunavaju pri pregledu narudžbe.',
      },
      {
        q: 'Da li dostavljate izvan BiH?',
        a: 'Trenutno dostavljamo samo na adrese unutar Bosne i Hercegovine. Pratite nas za informacije o međunarodnoj dostavi u budućnosti.',
      },
      {
        q: 'Kako mogu pratiti svoju narudžbu?',
        a: 'Nakon što vaša pošiljka bude predata kuriru, primit ćete email s brojem za praćenje. Putem tog broja možete pratiti status dostave direktno na web stranici kurirske službe.',
      },
    ],
  },
  {
    group: 'Plaćanje',
    items: [
      {
        q: 'Koji načini plaćanja su dostupni?',
        a: 'Trenutno prihvatamo plaćanje pouzećem — plaćate gotovinom dostavljaču pri preuzimanju paketa. Nema avansnog plaćanja ni unosa podataka kartice.',
      },
      {
        q: 'Da li mogu platiti karticom?',
        a: 'Trenutno nudi samo plaćanje pouzećem. Plaćanje karticom planiramo uvesti u narednom periodu.',
      },
    ],
  },
  {
    group: 'Zamjena i Povrat',
    items: [
      {
        q: 'Mogu li zamijeniti veličinu ako mi ne odgovara?',
        a: 'Da. Zahtjev za zamjenu možete podnijeti unutar 7 dana od preuzimanja narudžbe. Proizvod mora biti nekorišten, s originalnim etiketama i u originalnoj ambalaži. Kontaktirajte nas putem emaila ili kontakt forme s brojem narudžbe.',
      },
      {
        q: 'Kako funkcioniše proces zamjene?',
        a: 'Kontaktirajte nas s brojem narudžbe i navedite željenu veličinu. Mi ćemo vam poslati upute za povrat artikla. Nakon što primimo vaš paket, šaljemo zamjenski artikal u roku od 2–4 radna dana.',
      },
      {
        q: 'Šta ako artikal stigne oštećen ili pogrešan?',
        a: 'Ukoliko ste primili pogrešan ili oštećen artikal, odmah nas kontaktirajte s fotografijom i brojem narudžbe. Riješit ćemo problem bez dodatnih troškova.',
      },
    ],
  },
  {
    group: 'Proizvodi i Veličine',
    items: [
      {
        q: 'Kako da znam koja veličina mi odgovara?',
        a: 'Pogledajte naš Vodič za Veličine gdje ćete naći detaljnu tabelu mjerenja. Preporučujemo da se izmjerite i usporedite s navedenim mjerama za najpreciznije pristajanje.',
      },
      {
        q: 'Od čega su izrađeni vaši proizvodi?',
        a: 'Naše farmerke su izrađene od premium teksasa — uglavnom 98% pamuk i 2% elastin za udobnost i pokretljivost. Detalji o materijalima navedeni su na stranici svakog proizvoda.',
      },
      {
        q: 'Da li će doći novih veličina na stanje?',
        a: 'Da. Ako željena veličina trenutno nije dostupna, možete nas kontaktirati i mi ćemo vas obavijestiti čim bude ponovo na stanju.',
      },
    ],
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap(group =>
    group.items.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    }))
  ),
};

export function FAQPage() {
  usePageMeta('Česta Pitanja', 'Odgovori na najčešća pitanja o dostavi, plaćanju, zamjeni i narudžbama na KELI JEANS.', {
    jsonLd: faqJsonLd,
  });

  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpenItem(openItem === key ? null : key);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'Česta Pitanja' }]} />
      </div>

      {/* ── HERO ── */}
      <section className="border-b border-[#E5E5E5] py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-6">
            Keli Jeans — Podrška
          </p>
          <h1 className="font-heading text-6xl md:text-[8rem] lg:text-[10rem] font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.85] mb-8">
            ČESTA<br />PITANJA
          </h1>
          <p className="text-base md:text-lg text-[#7A7A7A] font-light max-w-lg leading-relaxed">
            Odgovori na najčešća pitanja o dostavi, plaćanju,
            zamjeni i našim proizvodima.
          </p>
        </div>
      </section>

      {/* ── FAQ ACCORDION ── */}
      <section className="flex-1 py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

            {/* Left — sticky nav on desktop */}
            <div className="hidden lg:block lg:col-span-3 sticky top-32">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-6">
                Kategorije
              </p>
              <div className="flex flex-col gap-1">
                {faqGroups.map((g) => (
                  <a
                    key={g.group}
                    href={`#${g.group}`}
                    className="text-sm font-light text-[#7A7A7A] hover:text-[#0F0F10] transition-colors py-2 border-l-2 border-transparent hover:border-[#0F0F10] pl-4 leading-none"
                  >
                    {g.group}
                  </a>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-[#E5E5E5]">
                <p className="text-sm font-light text-[#7A7A7A] mb-4 leading-relaxed">
                  Niste pronašli odgovor?
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0F0F10] uppercase tracking-[0.1em] hover:text-[#7A7A7A] transition-colors"
                >
                  Kontaktirajte nas
                  <ArrowRightIcon className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>
            </div>

            {/* Right — accordion groups */}
            <div className="lg:col-span-9 flex flex-col gap-16">
              {faqGroups.map((group) => (
                <div key={group.group} id={group.group}>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-6">
                    {group.group}
                  </p>
                  <div className="flex flex-col border-t border-[#E5E5E5]">
                    {group.items.map((item, idx) => {
                      const key = `${group.group}-${idx}`;
                      const isOpen = openItem === key;
                      return (
                        <div key={key} className="border-b border-[#E5E5E5]">
                          <button
                            onClick={() => toggle(key)}
                            className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                            aria-expanded={isOpen}
                          >
                            <span className={`text-sm md:text-base font-light leading-snug transition-colors duration-200 ${isOpen ? 'text-[#0F0F10]' : 'text-[#0F0F10] group-hover:text-[#7A7A7A]'}`}>
                              {item.q}
                            </span>
                            <span className="flex-shrink-0 mt-0.5 text-[#0F0F10] transition-colors duration-200 group-hover:text-[#7A7A7A]">
                              {isOpen
                                ? <MinusIcon className="h-4 w-4" strokeWidth={1.5} />
                                : <PlusIcon className="h-4 w-4" strokeWidth={1.5} />
                              }
                            </span>
                          </button>

                          <div
                            className={`overflow-hidden transition-all duration-300 ease-out ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}
                          >
                            <p className="text-sm md:text-base text-[#7A7A7A] font-light leading-relaxed max-w-2xl">
                              {item.a}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── STILL NEED HELP ── */}
      <section className="bg-[#F5F5F5] border-t border-[#E5E5E5] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
                Još uvijek trebate pomoć?
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9]">
                Naš tim je tu za vas.
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 bg-[#0F0F10] text-white px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors duration-300"
              >
                Pošalji Poruku
                <ArrowRightIcon className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                to="/delivery-returns"
                className="inline-flex items-center justify-center gap-3 border border-[#0F0F10] text-[#0F0F10] px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#0F0F10] hover:text-white transition-colors duration-300"
              >
                Dostava &amp; Povrati
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
