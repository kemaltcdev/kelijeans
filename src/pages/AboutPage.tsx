import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { ScrollReveal } from '../components/ScrollReveal';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const HERO_WIDTHS = [640, 1024, 1440, 1920];
const FULL_WIDTHS = [640, 1024, 1440, 1920];
const HALF_WIDTHS = [400, 800, 1200];
const GRID_LARGE_WIDTHS = [400, 800, 1200];
const GRID_SMALL_WIDTHS = [400, 640, 900];

export function AboutPage() {
  usePageMeta('O Nama', 'Upoznajte KELI JEANS — brend rođen iz više od 30 godina porodične tradicije u modnoj industriji.');

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'O Nama' }]} />
      </div>

      {/* ── 1. HERO ── */}
      <section className="relative h-screen min-h-[85vh] flex items-end overflow-hidden group">
        <img
          src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1920&q=90"
          srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1920&q=90', HERO_WIDTHS)}
          sizes="100vw"
          alt="KELI JEANS campaign"
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[8000ms] group-hover:scale-[1.04]"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-20 md:pb-28">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/60 mb-6">
            O Brendu
          </p>
          <h1 className="font-heading text-5xl md:text-[7rem] lg:text-[9rem] font-bold uppercase tracking-tighter text-white leading-[0.85] mb-8">
            KELI<br />JEANS
          </h1>
          <p className="text-sm md:text-base text-white/80 font-light tracking-[0.2em] uppercase max-w-md">
            Moderan denim izgrađen na više od 30 godina porodične tradicije.
          </p>
        </div>
      </section>

      {/* ── 2. BRAND HERITAGE ── */}
      <ScrollReveal>
      <section className="py-28 md:py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-start">

            {/* Left: label */}
            <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-0">
              <span className="font-heading text-[80px] md:text-[120px] font-bold text-[#F0F0F0] leading-none select-none">
                01
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#7A7A7A] md:mt-4">
                Naša Priča
              </p>
            </div>

            {/* Right: content */}
            <div className="md:col-span-9">
              <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-12 md:mb-16">
                ROĐEN IZ<br />LJUBAVI<br />PREMA DENIMA.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                <p className="text-[#7A7A7A] text-sm md:text-base font-light leading-relaxed tracking-wide">
                  KELI JEANS je nastao iz ljubavi prema teksasu i porodične tradicije koja traje više od tri decenije.
                  Ono što je počelo kao mali porodični posao preraslo je u brend fokusiran na moderan dizajn, kvalitetnu izradu i svakodnevno samopouzdanje.
                </p>
                <p className="text-[#7A7A7A] text-sm md:text-base font-light leading-relaxed tracking-wide">
                  Više od 30 godina naša porodica je posvećena stvaranju odjeće koja se dobro nosi, izgleda čisto i odoleva testu vremena. Svaki komad nosi u sebi decenijama stečeno znanje o modi i zanatu.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      </ScrollReveal>

      {/* ── 3. FULL-WIDTH EDITORIAL IMAGE ── */}
      <div className="w-full aspect-[16/7] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1489987707023-afc827081fac?w=1920&q=85"
          srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1489987707023-afc827081fac?w=1920&q=85', FULL_WIDTHS)}
          sizes="100vw"
          alt="Denim craftsmanship"
          loading="lazy"
          className="w-full h-full object-cover object-center"
          onError={handleImageError}
        />
      </div>

      {/* ── 4. FAMILY TRADITION ── */}
      <ScrollReveal>
      <section className="py-28 md:py-40 bg-[#F5F5F5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Image */}
            <div className="relative overflow-hidden aspect-[4/5] bg-[#E5E5E5] group">
              <img
                src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1000&q=85"
                srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1000&q=85', HALF_WIDTHS)}
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Family tradition"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-[1.04]"
                onError={handleImageError}
              />
              {/* Stat overlay */}
              <div className="absolute bottom-8 left-8 bg-white px-6 py-5">
                <p className="font-heading text-4xl md:text-5xl font-bold text-[#0F0F10] leading-none">30+</p>
                <p className="text-xs uppercase tracking-[0.3em] font-bold text-[#7A7A7A] mt-1">
                  Godina Tradicije
                </p>
              </div>
            </div>

            {/* Text */}
            <div className="flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#7A7A7A] mb-8">
                02 / Porodična Tradicija
              </p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-10">
                30 GODINA<br />PORODIČNE<br />TRADICIJE
              </h2>
              <div className="space-y-6 mb-12">
                <p className="text-[#7A7A7A] text-sm md:text-base font-light leading-relaxed tracking-wide">
                  Više od 30 godina naša porodica radi u modnoj industriji, učeći svaki detalj kvalitetne odjeće i vremenskog dizajna. To iskustvo je oblikovalo KELI JEANS.
                </p>
                <p className="text-[#7A7A7A] text-sm md:text-base font-light leading-relaxed tracking-wide">
                  Svaki komad odražava decenije znanja, zanata i posvećenosti stvaranju modernih odjevnih predmeta koje ljudi zaista žele nositi svaki dan.
                </p>
              </div>
              <div className="border-t border-[#E5E5E5] pt-10 grid grid-cols-2 gap-8">
                <div>
                  <p className="font-heading text-3xl md:text-4xl font-bold text-[#0F0F10] leading-none">1994</p>
                  <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#7A7A7A] mt-2">Osnovano</p>
                </div>
                <div>
                  <p className="font-heading text-3xl md:text-4xl font-bold text-[#0F0F10] leading-none">BiH</p>
                  <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#7A7A7A] mt-2">Porijeklo</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      </ScrollReveal>

      {/* ── 5. BRAND PHILOSOPHY ── */}
      <ScrollReveal>
      <section className="py-28 md:py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 md:mb-28 gap-6">
            <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9]">
              NAŠA<br />FILOZOFIJA
            </h2>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#7A7A7A] md:text-right">
              03 / Principi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-[#E5E5E5]">

            {[
              {
                num: '01',
                title: 'Moderan Dizajn',
                desc: 'Čiste siluete i vremenski stil koji funkcioniše i u 2026. i za 10 godina.'
              },
              {
                num: '02',
                title: 'Kvalitet Prije Svega',
                desc: 'Odjeća izrađena s decenijama iskustva u zanatu i poznavanju materijala.'
              },
              {
                num: '03',
                title: 'Svakodnevno Samopouzdanje',
                desc: 'Komadi napravljeni za pravi život — bez kompromisa između stila i udobnosti.'
              }
            ].map((item) => (
              <div
                key={item.num}
                className="border-b md:border-b-0 md:border-r border-[#E5E5E5] last:border-0 py-14 md:py-16 px-0 md:px-12 first:pl-0 last:pr-0 flex flex-col gap-6 group"
              >
                <span className="font-heading text-[56px] font-bold text-[#F0F0F0] leading-none group-hover:text-[#E5E5E5] transition-colors duration-500">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-heading text-lg md:text-xl font-bold uppercase tracking-[0.1em] text-[#0F0F10] mb-4 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[#7A7A7A] text-xs md:text-sm font-light leading-relaxed tracking-wide">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      </ScrollReveal>

      {/* ── 6. LIFESTYLE EDITORIAL GRID ── */}
      <section className="bg-white pb-0">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-12 md:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#7A7A7A]">
            04 / Lifestyle
          </p>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 grid-rows-2 gap-3">

          {/* Large left image */}
          <div className="md:col-span-7 md:row-span-2 overflow-hidden aspect-[4/3] md:aspect-auto group">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=85"
              srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=85', GRID_LARGE_WIDTHS)}
              sizes="(max-width: 768px) 100vw, 58vw"
              alt="KELI JEANS lifestyle"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-[1.04]"
              onError={handleImageError}
            />
          </div>

          {/* Top right */}
          <div className="md:col-span-5 overflow-hidden aspect-[5/4] group">
            <img
              src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=85"
              srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=85', GRID_SMALL_WIDTHS)}
              sizes="(max-width: 768px) 100vw, 42vw"
              alt="KELI JEANS denim"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-[1.04]"
              onError={handleImageError}
            />
          </div>

          {/* Bottom right */}
          <div className="md:col-span-5 overflow-hidden aspect-[5/4] group">
            <img
              src="https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=900&q=85"
              srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=900&q=85', GRID_SMALL_WIDTHS)}
              sizes="(max-width: 768px) 100vw, 42vw"
              alt="KELI JEANS style"
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-[3000ms] group-hover:scale-[1.04]"
              onError={handleImageError}
            />
          </div>

        </div>
      </section>

      {/* ── 7. CALL TO ACTION ── */}
      <ScrollReveal>
      <section className="bg-[#0F0F10] py-32 md:py-48">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center flex flex-col items-center">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/60 mb-8">
            Keli Jeans — Kolekcija 2026
          </p>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-[7rem] font-bold uppercase tracking-tighter text-white leading-[0.85] mb-12 md:mb-16">
            OTKRIJ<br />KOLEKCIJU
          </h2>
          <p className="text-white/60 text-sm md:text-base font-light tracking-[0.2em] uppercase mb-14 max-w-md">
            Moderan denim i premium svakodnevni komadi — napravljeni da traju.
          </p>
          <Link
            to="/shop"
            className="bg-white text-[#0F0F10] px-16 py-6 uppercase tracking-[0.25em] font-bold text-xs hover:bg-[#E5E5E5] transition-colors duration-300"
          >
            Shop Keli Jeans
          </Link>
        </div>
      </section>
      </ScrollReveal>

      <Footer />
    </div>
  );
}
