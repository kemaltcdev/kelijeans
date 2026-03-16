import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  TruckIcon,
  MapPinIcon,
  BanknoteIcon,
  TagIcon,
  RotateCcwIcon,
  MessageSquareIcon,
  PackageIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  ClockIcon,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function DeliveryReturnsPage() {
  usePageMeta('Dostava i Zamjena', 'Informacije o dostavi, rokovima isporuke i procesu zamjene na KELI JEANS.');

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'Dostava i Zamjena' }]} />
      </div>

      {/* ── HERO ── */}
      <section className="border-b border-[#E5E5E5] py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-6">
            Keli Jeans — Informacije
          </p>
          <h1 className="font-heading text-6xl md:text-[8rem] lg:text-[10rem] font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.85] mb-10">
            DOSTAVA<br />&amp; POVRATI
          </h1>
          <p className="text-base md:text-lg text-[#7A7A7A] font-light max-w-xl leading-relaxed">
            Sve što trebate znati o dostavi, rokovima isporuke
            i jednostavnom procesu povrata robe.
          </p>
        </div>
      </section>

      {/* ── QUICK FACTS BAR ── */}
      <section className="bg-[#0F0F10] border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {[
              { icon: <TruckIcon className="h-4 w-4" strokeWidth={1.5} />, text: 'Dostava 2–4 radna dana' },
              { icon: <TagIcon className="h-4 w-4" strokeWidth={1.5} />, text: 'Besplatna dostava iznad 99 KM' },
              { icon: <RotateCcwIcon className="h-4 w-4" strokeWidth={1.5} />, text: 'Zamjena unutar 7 dana' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3 py-5 px-0 sm:px-8 first:pl-0 last:pr-0 text-white/70">
                {item.icon}
                <span className="text-sm font-light tracking-wide">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOSTAVA ── */}
      <section className="py-20 md:py-32 border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

            {/* Left label */}
            <div className="lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
                01 — Isporuka
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9]">
                DOSTAVA
              </h2>
            </div>

            {/* Cards */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E5E5E5] border border-[#E5E5E5]">
              {[
                {
                  icon: <TruckIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  label: 'Rok Isporuke',
                  value: '2–4 radna dana',
                  sub: 'Od potvrde narudžbe do vaših vrata. Pratite pošiljku putem linka koji dobijate emailom.',
                },
                {
                  icon: <MapPinIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  label: 'Područje Dostave',
                  value: 'Bosna i Hercegovina',
                  sub: 'Dostavljamo na sve adrese unutar BiH putem pouzdanih kurirskih službi.',
                },
                {
                  icon: <BanknoteIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  label: 'Način Plaćanja',
                  value: 'Pouzeće — gotovina',
                  sub: 'Plaćate dostavljaču pri preuzimanju paketa. Nema avansnog plaćanja.',
                },
                {
                  icon: <TagIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  label: 'Besplatna Dostava',
                  value: 'Narudžbe iznad 99 KM',
                  sub: 'Za narudžbe ispod 99 KM troškovi dostave se obračunavaju pri plaćanju.',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white p-8 md:p-10 flex flex-col gap-6 group hover:bg-[#F9F9F9] transition-colors duration-200"
                >
                  <div className="w-12 h-12 border border-[#E5E5E5] flex items-center justify-center flex-shrink-0 group-hover:border-[#0F0F10] transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                      {item.label}
                    </p>
                    <p className="text-xl font-bold text-[#0F0F10] tracking-tight leading-snug">
                      {item.value}
                    </p>
                    <p className="text-sm text-[#7A7A7A] font-light leading-relaxed">
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── POVRATI & ZAMJENA ── */}
      <section className="py-20 md:py-32 bg-[#F5F5F5] border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

            {/* Left label */}
            <div className="lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
                02 — Zamjena
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9]">
                POVRATI<br />&amp; ZAMJENA
              </h2>
            </div>

            {/* Rows */}
            <div className="lg:col-span-9 flex flex-col border-t border-[#E5E5E5]">
              {[
                {
                  icon: <ClockIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  title: 'Rok za zamjenu — 7 dana',
                  desc: 'Zahtjev za zamjenu veličine možete podnijeti unutar 7 dana od datuma preuzimanja narudžbe. Nakon tog roka zamjena nije moguća.',
                },
                {
                  icon: <CheckCircleIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  title: 'Stanje proizvoda',
                  desc: 'Proizvod mora biti nekorišten, neopran, s originalnim etiketama i u originalnoj ambalaži. Artikli koji ne zadovoljavaju ove uvjete neće biti prihvaćeni za zamjenu.',
                },
                {
                  icon: <ShieldCheckIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  title: 'Naš tim je tu za vas',
                  desc: 'Naš tim će vam pomoći s brzim i jednostavnim procesom zamjene bez komplikacija. Kontaktirajte nas putem emaila ili kontakt forme i mi se brinemo o ostatku.',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-8 py-10 border-b border-[#E5E5E5]"
                >
                  <div className="w-12 h-12 bg-white border border-[#E5E5E5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#0F0F10]">
                      {item.title}
                    </p>
                    <p className="text-sm text-[#7A7A7A] font-light leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── KAKO FUNKCIONIŠE ── */}
      <section className="py-20 md:py-32 border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

            {/* Left label */}
            <div className="lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
                03 — Proces
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9]">
                KAKO<br />FUNKCIONIŠE
              </h2>
            </div>

            {/* Steps */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E5E5E5] border border-[#E5E5E5]">
              {[
                {
                  step: '01',
                  icon: <MessageSquareIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  title: 'Kontaktirajte nas',
                  desc: 'Pošaljite nam poruku putem kontakt forme ili emaila s brojem narudžbe i razlogom zamjene.',
                },
                {
                  step: '02',
                  icon: <PackageIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  title: 'Pošaljite proizvod',
                  desc: 'Pakujte artikal u originalnu ambalažu i pošaljite ga na našu adresu — detalje šaljemo emailom.',
                },
                {
                  step: '03',
                  icon: <TruckIcon className="h-6 w-6 text-[#0F0F10]" strokeWidth={1.5} />,
                  title: 'Primite zamjenu',
                  desc: 'Nakon što primimo vaš paket, šaljemo zamjenski artikal u roku od 2–4 radna dana.',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white p-8 md:p-10 flex flex-col gap-8 group hover:bg-[#F9F9F9] transition-colors duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 border border-[#E5E5E5] flex items-center justify-center group-hover:border-[#0F0F10] transition-colors duration-300">
                      {item.icon}
                    </div>
                    <span className="font-heading text-[64px] font-bold text-[#F0F0F0] leading-none select-none group-hover:text-[#E8E8E8] transition-colors duration-500">
                      {item.step}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#0F0F10]">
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

          {/* CTA */}
          <div className="mt-16 pt-16 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-base font-light text-[#7A7A7A] mb-1">Imate pitanje o vašoj narudžbi?</p>
              <p className="text-sm text-[#737373] font-light">Naš tim odgovara u roku od 1–2 radna dana.</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#0F0F10] text-white px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors duration-300 flex-shrink-0"
            >
              Kontaktirajte nas
              <ArrowRightIcon className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

        </div>
      </section>

      {/* ── TRUST MESSAGE ── */}
      <section className="bg-[#0F0F10] py-24 md:py-36">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-center">

            <div className="md:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 mb-8">
                Naše Obećanje
              </p>
              <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter text-white leading-[0.88] mb-10">
                30+ GODINA<br />POVJERENJA
              </h2>
              <p className="text-white/60 text-base font-light leading-relaxed max-w-lg mb-3">
                S više od 30 godina porodične tradicije u modnoj industriji, KELI JEANS je posvećen pouzdanoj usluzi i kvalitetnim proizvodima.
              </p>
              <p className="text-white/60 text-sm font-light leading-relaxed max-w-lg">
                Zadovoljstvo kupaca je naš prioritet.
              </p>
            </div>

            <div className="md:col-span-5 flex flex-col border-t border-white/10">
              {[
                { stat: '30+', label: 'Godina iskustva u modi' },
                { stat: '7',   label: 'Dana za povrat ili zamjenu' },
                { stat: '2–4', label: 'Radna dana do vaših vrata' },
              ].map((item) => (
                <div key={item.stat} className="py-8 border-b border-white/10 flex items-center gap-8">
                  <span className="font-heading text-5xl font-bold text-white leading-none w-24 flex-shrink-0">
                    {item.stat}
                  </span>
                  <p className="text-sm font-light text-white/50 leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
