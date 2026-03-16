import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Breadcrumbs } from '../components/Breadcrumbs';

const sections = [
  {
    id: 'opste',
    title: '1. Opšte Odredbe',
    content: `Ovi Uslovi korištenja ("Uslovi") regulišu vaš pristup i korištenje web stranice kelijeans.com ("Stranica"), kojom upravlja KELI JEANS d.o.o. ("mi", "naš", "kompanija") sa sjedištem u Bosni i Hercegovini.\n\nKorištenjem naše Stranice, potvrđujete da ste pročitali, razumjeli i prihvatili ove Uslove. Ako se ne slažete s bilo kojim dijelom, molimo vas da ne koristite Stranicu.`,
  },
  {
    id: 'koristenje',
    title: '2. Korištenje Stranice',
    content: `Stranica je namijenjena za ličnu, nekomercijalnu upotrebu. Korištenjem Stranice saglasni ste da:\n\n• Nećete koristiti Stranicu za bilo kakvu nezakonitu svrhu\n• Nećete pokušati neovlašteni pristup našim sistemima\n• Nećete kopirati, distribuirati ili modificirati sadržaj Stranice bez naše dozvole\n• Nećete koristiti automatizovane alate za preuzimanje podataka sa Stranice\n• Imate najmanje 16 godina ili koristite Stranicu uz nadzor roditelja/staratelja`,
  },
  {
    id: 'narudžbe',
    title: '3. Narudžbe i Kupovina',
    content: `**Naručivanje:**\nKada napravite narudžbu putem naše Stranice, to predstavlja ponudu za kupovinu. Mi zadržavamo pravo da prihvatimo ili odbijemo vašu narudžbu. Narudžba je potvrđena tek nakon što primite email potvrdu od nas.\n\n**Cijene:**\nSve cijene na Stranici su izražene u konvertibilnim markama (KM) i uključuju PDV gdje je primjenjivo. Zadržavamo pravo promjene cijena bez prethodne najave, ali promjene neće utjecati na već potvrđene narudžbe.\n\n**Plaćanje:**\nTrenutno prihvatamo plaćanje pouzećem — plaćate gotovinom dostavljaču pri preuzimanju paketa. Nema avansnog plaćanja.\n\n**Dostupnost:**\nSvi proizvodi su podložni raspoloživosti. Ako naručeni artikal nije na stanju, obavijestit ćemo vas i ponuditi alternativu ili puni povrat.`,
  },
  {
    id: 'dostava',
    title: '4. Dostava',
    content: `**Područje dostave:**\nDostavljamo na sve adrese unutar Bosne i Hercegovine.\n\n**Rok isporuke:**\nStandardna dostava traje 2–4 radna dana od potvrde narudžbe. Rokovi mogu varirati u periodu visokog prometa (praznici, akcije).\n\n**Troškovi dostave:**\nDostava je besplatna za narudžbe iznad 99 KM. Za narudžbe ispod tog iznosa, troškovi dostave se obračunavaju pri pregledu narudžbe.\n\n**Odgovornost:**\nNismo odgovorni za kašnjenja uzrokovana kurirskom službom ili okolnostima izvan naše kontrole.`,
  },
  {
    id: 'zamjena',
    title: '5. Zamjena i Povrat',
    content: `**Rok za zamjenu:**\nZahtjev za zamjenu veličine možete podnijeti unutar 7 dana od datuma preuzimanja narudžbe.\n\n**Uslovi za zamjenu:**\n• Proizvod mora biti nekorišten i neopran\n• Originalne etikete moraju biti pričvršćene\n• Proizvod mora biti u originalnoj ambalaži\n\n**Artikli koji se ne mogu zamijeniti:**\n• Proizvodi koji su nošeni, oprani ili oštećeni od strane kupca\n• Proizvodi bez originalnih etiketa\n• Artikli kupljeni na sniženju (osim u slučaju defekta)\n\n**Proces zamjene:**\nKontaktirajte nas putem emaila ili kontakt forme s brojem narudžbe. Mi ćemo vam poslati upute za povrat. Nakon što primimo artikal, šaljemo zamjenu u roku od 2–4 radna dana.\n\n**Napomena:**\nTrenutno ne nudimo povrat novca — samo zamjenu veličine.`,
  },
  {
    id: 'intelektualno',
    title: '6. Intelektualno Vlasništvo',
    content: `Sav sadržaj na Stranici — uključujući, ali ne ograničavajući se na tekst, grafiku, logotipe, fotografije, ikone, slike i softver — vlasništvo je KELI JEANS d.o.o. ili naših licencnih partnera i zaštićen je zakonima o autorskim pravima i intelektualnom vlasništvu.\n\nNije dozvoljeno kopiranje, reprodukcija, distribucija, modifikacija ili javno prikazivanje sadržaja bez naše izričite pisane dozvole.`,
  },
  {
    id: 'nalog',
    title: '7. Korisnički Nalog',
    content: `Kreiranjem naloga na Stranici, saglasni ste da:\n\n• Pružite tačne i ažurne informacije\n• Čuvate povjerljivost svoje lozinke\n• Odmah nas obavijestite o bilo kakvom neovlaštenom pristupu vašem nalogu\n• Ste odgovorni za sve aktivnosti pod vašim nalogom\n\nZadržavamo pravo suspendovanja ili brisanja naloga koji krše ove Uslove.`,
  },
  {
    id: 'odgovornost',
    title: '8. Ograničenje Odgovornosti',
    content: `Stranica se pruža "kakva jeste" i "kako je dostupna", bez ikakvih garancija, izričitih ili podrazumijevanih.\n\nKELI JEANS d.o.o. neće biti odgovoran za:\n\n• Indirektne, slučajne ili posljedične štete\n• Gubitak podataka ili prekid poslovanja\n• Nedostupnost Stranice uzrokovanu tehničkim problemima\n• Greške u sadržaju (iako se trudimo da sve informacije budu tačne)\n\nNaša ukupna odgovornost je ograničena na iznos koji ste platili za dotičnu narudžbu.`,
  },
  {
    id: 'promjene',
    title: '9. Promjene Uslova',
    content: `Zadržavamo pravo izmjene ovih Uslova u bilo kojem trenutku. Ažurirani Uslovi stupaju na snagu odmah po objavljivanju na Stranici. Nastavak korištenja Stranice nakon objave promjena smatra se prihvatanjem novih Uslova.\n\nPreporučujemo periodičnu provjeru ove stranice.\n\n**Posljednje ažuriranje:** Mart 2026.`,
  },
  {
    id: 'zakon',
    title: '10. Mjerodavno Pravo',
    content: `Ovi Uslovi se tumače i regulišu u skladu sa zakonima Bosne i Hercegovine. Za sve sporove koji proizilaze iz korištenja Stranice ili ovih Uslova nadležni su sudovi u Bosni i Hercegovini.\n\n**KELI JEANS d.o.o.**\nEmail: support@kelijeans.com\nLokacija: Bosna i Hercegovina`,
  },
];

export function TermsPage() {
  usePageMeta('Uslovi Korištenja', 'Uslovi korištenja web stranice KELI JEANS. Pravila kupovine, dostave i zamjene.');

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'Uslovi Korištenja' }]} />
      </div>

      {/* ── HERO ── */}
      <section className="border-b border-[#E5E5E5] py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-6">
            Keli Jeans — Pravno
          </p>
          <h1 className="font-heading text-5xl md:text-[7rem] lg:text-[9rem] font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.85] mb-8">
            USLOVI<br />KORIŠTENJA
          </h1>
          <p className="text-base md:text-lg text-[#7A7A7A] font-light max-w-lg leading-relaxed">
            Pravila i uslovi za korištenje naše web stranice i kupovinu proizvoda.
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
                  Imate pitanje?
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
                Trebate pomoć?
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
                Pošalji Poruku →
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center justify-center gap-3 border border-[#0F0F10] text-[#0F0F10] px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#0F0F10] hover:text-white transition-colors duration-300"
              >
                Česta Pitanja
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
