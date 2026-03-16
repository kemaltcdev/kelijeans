import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Breadcrumbs } from '../components/Breadcrumbs';

const sections = [
  {
    id: 'uvod',
    title: '1. Uvod',
    content: `KELI JEANS d.o.o. ("mi", "naš", "kompanija") posvećen je zaštiti vaše privatnosti. Ova Politika privatnosti objašnjava kako prikupljamo, koristimo, čuvamo i štitimo vaše lične podatke kada koristite našu web stranicu kelijeans.com i povezane usluge.\n\nKorištenjem naše web stranice, slažete se s praksom opisanom u ovoj politici. Molimo vas da pažljivo pročitate ovaj dokument.`,
  },
  {
    id: 'podaci',
    title: '2. Podaci Koje Prikupljamo',
    content: `Prikupljamo sljedeće kategorije podataka:\n\n**Podaci koje nam direktno dajete:**\n• Ime i prezime\n• Email adresa\n• Broj telefona\n• Adresa za dostavu\n• Podaci o narudžbi\n\n**Podaci koji se automatski prikupljaju:**\n• IP adresa i tip pretraživača\n• Stranice koje posjećujete i vrijeme provedeno na njima\n• Podaci o uređaju (tip, operativni sistem)\n• Kolačići i slične tehnologije praćenja`,
  },
  {
    id: 'svrha',
    title: '3. Svrha Obrade Podataka',
    content: `Vaše podatke koristimo isključivo za:\n\n• **Obradu narudžbi** — za potvrdu, pripremu i dostavu vaših narudžbi\n• **Komunikaciju** — odgovaranje na vaše upite putem kontakt forme ili emaila\n• **Poboljšanje usluge** — analizu korištenja stranice za unapređenje korisničkog iskustva\n• **Marketing** — slanje newslettera i promotivnih ponuda (samo uz vašu izričitu saglasnost)\n• **Zakonske obaveze** — poštivanje primjenjivih pravnih zahtjeva`,
  },
  {
    id: 'dijeljenje',
    title: '4. Dijeljenje Podataka',
    content: `Ne prodajemo, ne iznajmljujemo i ne trgujemo vašim ličnim podacima trećim stranama.\n\nVaše podatke možemo podijeliti samo sa:\n\n• **Kurirskim službama** — za isporuku narudžbi (ime, adresa, telefon)\n• **Pružateljima usluga** — hosting, analitika, email servis — koji su ugovorno obavezani da štite vaše podatke\n• **Zakonskim tijelima** — kada to zahtijeva zakon ili sudski nalog`,
  },
  {
    id: 'kolacici',
    title: '5. Kolačići',
    content: `Koristimo kolačiće kako bismo poboljšali vaše iskustvo:\n\n• **Neophodni kolačići** — omogućavaju osnovne funkcije stranice (korpa, prijava)\n• **Analitički kolačići** — pomažu nam razumjeti kako koristite stranicu\n• **Marketinški kolačići** — koriste se za prilagođavanje oglasa\n\nMožete upravljati kolačićima putem postavki vašeg pretraživača. Isključivanje nekih kolačića može utjecati na funkcionalnost stranice.`,
  },
  {
    id: 'prava',
    title: '6. Vaša Prava',
    content: `U skladu s primjenjivim zakonima, imate pravo na:\n\n• **Pristup** — zatražiti kopiju vaših ličnih podataka koje čuvamo\n• **Ispravku** — tražiti ispravku netačnih ili nepotpunih podataka\n• **Brisanje** — zatražiti brisanje vaših podataka ("pravo na zaborav")\n• **Ograničenje** — ograničiti način na koji koristimo vaše podatke\n• **Prigovor** — prigovoriti obradi vaših podataka za marketing svrhe\n• **Prenosivost** — primiti vaše podatke u strukturiranom formatu\n\nZa ostvarivanje ovih prava, kontaktirajte nas na support@kelijeans.com.`,
  },
  {
    id: 'sigurnost',
    title: '7. Sigurnost Podataka',
    content: `Primjenjujemo odgovarajuće tehničke i organizacione mjere za zaštitu vaših podataka od neovlaštenog pristupa, gubitka ili zloupotrebe. To uključuje enkripciju podataka, ograničen pristup i redovne sigurnosne preglede.\n\nIpak, nijedan sistem prijenosa podataka putem interneta nije 100% siguran. Preuzimamo odgovornost za zaštitu vaših podataka u okviru naših mogućnosti.`,
  },
  {
    id: 'zadrzavanje',
    title: '8. Zadržavanje Podataka',
    content: `Vaše podatke čuvamo samo onoliko koliko je potrebno za ispunjenje svrhe za koju su prikupljeni:\n\n• **Podaci o narudžbi** — 5 godina (zakonska obaveza)\n• **Podaci o nalogu** — dok ne zatražite brisanje naloga\n• **Marketing podaci** — dok ne povučete saglasnost\n• **Analitički podaci** — 26 mjeseci`,
  },
  {
    id: 'promjene',
    title: '9. Promjene Politike',
    content: `Zadržavamo pravo ažuriranja ove Politike privatnosti. Sve promjene će biti objavljene na ovoj stranici s ažuriranim datumom. Za značajne promjene ćemo vas obavijestiti putem emaila ili istaknutom obavijesti na stranici.\n\n**Posljednje ažuriranje:** Mart 2026.`,
  },
  {
    id: 'kontakt',
    title: '10. Kontakt',
    content: `Za sva pitanja o privatnosti i zaštiti podataka:\n\n**KELI JEANS d.o.o.**\nEmail: support@kelijeans.com\nLokacija: Bosna i Hercegovina\n\nOdgovaramo na sve upite u roku od 1–2 radna dana.`,
  },
];

export function PrivacyPolicyPage() {
  usePageMeta('Politika Privatnosti', 'Politika privatnosti KELI JEANS — kako prikupljamo, koristimo i štitimo vaše lične podatke.');

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'Politika Privatnosti' }]} />
      </div>

      {/* ── HERO ── */}
      <section className="border-b border-[#E5E5E5] py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-6">
            Keli Jeans — Pravno
          </p>
          <h1 className="font-heading text-5xl md:text-[7rem] lg:text-[9rem] font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.85] mb-8">
            POLITIKA<br />PRIVATNOSTI
          </h1>
          <p className="text-base md:text-lg text-[#7A7A7A] font-light max-w-lg leading-relaxed">
            Kako prikupljamo, koristimo i štitimo vaše lične podatke.
          </p>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="flex-1 py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

            {/* Sticky sidebar nav */}
            <div className="hidden lg:block lg:col-span-3 sticky top-32">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-6">
                Sadržaj
              </p>
              <div className="flex flex-col gap-1">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="text-sm font-light text-[#7A7A7A] hover:text-[#0F0F10] transition-colors py-2 border-l-2 border-transparent hover:border-[#0F0F10] pl-4 leading-snug"
                  >
                    {s.title}
                  </a>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-[#E5E5E5]">
                <p className="text-sm font-light text-[#7A7A7A] mb-4 leading-relaxed">
                  Imate pitanje o privatnosti?
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0F0F10] uppercase tracking-[0.1em] hover:text-[#7A7A7A] transition-colors"
                >
                  Kontaktirajte nas →
                </Link>
              </div>
            </div>

            {/* Content sections */}
            <div className="lg:col-span-9 flex flex-col gap-16">
              {sections.map((section) => (
                <div key={section.id} id={section.id}>
                  <h2 className="text-lg md:text-xl font-bold uppercase tracking-[0.05em] text-[#0F0F10] mb-6 pb-4 border-b border-[#E5E5E5]">
                    {section.title}
                  </h2>
                  <div className="text-sm md:text-base text-[#7A7A7A] font-light leading-relaxed whitespace-pre-line [&_strong]:text-[#0F0F10] [&_strong]:font-bold">
                    {section.content.split('\n').map((line, i) => {
                      const boldParsed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                      return (
                        <p
                          key={i}
                          className={line === '' ? 'h-3' : 'mb-2'}
                          dangerouslySetInnerHTML={{ __html: boldParsed }}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#F5F5F5] border-t border-[#E5E5E5] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
                Imate pitanje?
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9]">
                Kontaktirajte naš tim.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-[#0F0F10] text-white px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors duration-300 flex-shrink-0"
            >
              Pošalji Poruku →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
