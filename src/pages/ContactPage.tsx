import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link } from 'react-router-dom';
import {
  MailIcon, PhoneIcon, ClockIcon, MapPinIcon,
  CheckIcon, PackageIcon, MessageSquareIcon, ArrowRightIcon
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { useToast } from '../context/ToastContext.tsx';
import { ScrollReveal } from '../components/ScrollReveal.tsx';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ContactPage() {
  usePageMeta('Kontakt', 'Kontaktirajte KELI JEANS tim. Tu smo da odgovorimo na vaša pitanja o proizvodima i narudžbama.');

  const [form, setForm] = useState({ name: '', email: '', orderNumber: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const { toast } = useToast();

  const validateField = (field: string, value: string): string => {
    if (field === 'name') return !value.trim() ? 'Ime i prezime su obavezni' : '';
    if (field === 'email') {
      if (!value.trim()) return 'Email adresa je obavezna';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Unesite ispravnu email adresu';
    }
    if (field === 'message') return !value.trim() ? 'Poruka je obavezna' : '';
    return '';
  };

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
    if (touched[field]) {
      const err = validateField(field, value);
      setErrors(prev => err ? { ...prev, [field]: err } : (({ [field]: _, ...rest }) => rest)(prev));
    }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const err = validateField(field, form[field as keyof typeof form]);
    setErrors(prev => err ? { ...prev, [field]: err } : (({ [field]: _, ...rest }) => rest)(prev));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const errs: Record<string, string> = {};
    (['name', 'email', 'message'] as const).forEach(f => {
      const err = validateField(f, form[f]);
      if (err) errs[f] = err;
    });
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
    toast('Poruka uspješno poslana');
  };

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'Kontakt' }]} />
      </div>

      {/* ── HERO ── */}
      <section className="border-b border-[#E5E5E5] py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-6">
            Keli Jeans — Podrška
          </p>
          <h1 className="font-heading text-6xl md:text-[8rem] lg:text-[10rem] font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.85] mb-8">
            KONTAKT
          </h1>
          <p className="text-base md:text-lg text-[#7A7A7A] font-light max-w-lg leading-relaxed">
            Imate pitanje o našim proizvodima ili vašoj narudžbi?
            Naš tim je tu da pomogne — odgovaramo brzo.
          </p>
        </div>
      </section>

      {/* ── QUICK CONTACT OPTIONS ── */}
      <ScrollReveal>
      <section className="border-b border-[#E5E5E5] bg-[#F5F5F5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E5E5]">

            {[
              {
                icon: <MailIcon className="h-5 w-5" strokeWidth={1.5} />,
                title: 'Email Podrška',
                desc: 'Pišite nam na support@kelijeans.com. Odgovaramo u roku od 1–2 radna dana.',
              },
              {
                icon: <PackageIcon className="h-5 w-5" strokeWidth={1.5} />,
                title: 'Pomoć s Narudžbom',
                desc: 'Imate pitanje o narudžbi? Unesite broj narudžbe u formu ispod.',
              },
              {
                icon: <MessageSquareIcon className="h-5 w-5" strokeWidth={1.5} />,
                title: 'Opšta Pitanja',
                desc: 'Za pitanja o veličinama, materijalima ili kolekciji — slobodno pišite.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-5 px-0 md:px-10 py-10 first:pl-0 last:pr-0">
                <div className="w-11 h-11 border border-[#E5E5E5] bg-white flex items-center justify-center flex-shrink-0 text-[#0F0F10]">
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
      </section>
      </ScrollReveal>

      {/* ── CONTACT INFO + FORM ── */}
      <ScrollReveal>
      <section className="flex-1 py-20 md:py-32 border-b border-[#E5E5E5]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

            {/* LEFT — Contact information */}
            <div className="lg:col-span-4 flex flex-col gap-12">

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-8">
                  Kontakt Informacije
                </p>

                <div className="flex flex-col border-t border-[#E5E5E5]">
                  {[
                    {
                      icon: <MailIcon className="h-5 w-5 text-[#0F0F10]" strokeWidth={1.5} />,
                      label: 'Email',
                      value: 'support@kelijeans.com',
                      href: 'mailto:support@kelijeans.com',
                    },
                    {
                      icon: <PhoneIcon className="h-5 w-5 text-[#0F0F10]" strokeWidth={1.5} />,
                      label: 'Telefon',
                      value: '+387 XXX XXX XXX',
                      href: 'tel:+387000000000',
                    },
                    {
                      icon: <ClockIcon className="h-5 w-5 text-[#0F0F10]" strokeWidth={1.5} />,
                      label: 'Radno Vrijeme',
                      value: 'Pon – Pet, 09:00 – 18:00',
                      href: null,
                    },
                    {
                      icon: <MapPinIcon className="h-5 w-5 text-[#0F0F10]" strokeWidth={1.5} />,
                      label: 'Lokacija',
                      value: 'Bosna i Hercegovina',
                      href: null,
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-5 py-6 border-b border-[#E5E5E5]">
                      <div className="w-11 h-11 border border-[#E5E5E5] flex items-center justify-center flex-shrink-0">
                        {item.icon}
                      </div>
                      <div className="flex flex-col gap-1">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-base font-light text-[#0F0F10] hover:text-[#7A7A7A] transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-base font-light text-[#0F0F10]">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick links */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-5">
                  Brzi Linkovi
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    { label: 'Dostava & Povrati', to: '/delivery-returns' },
                    { label: 'O Nama', to: '/about' },
                    { label: 'Pogledaj Kolekciju', to: '/shop' },
                  ].map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="flex items-center justify-between py-3 px-4 border border-[#E5E5E5] hover:border-[#0F0F10] hover:bg-[#F5F5F5] transition-all duration-200 group"
                    >
                      <span className="text-sm font-light text-[#0F0F10]">{link.label}</span>
                      <ArrowRightIcon className="h-4 w-4 text-[#C0C0C0] group-hover:text-[#0F0F10] transition-colors" strokeWidth={1.5} />
                    </Link>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT — Contact form */}
            <div className="lg:col-span-8">
              <div className="bg-[#F9F9F9] border border-[#E5E5E5] p-8 md:p-12">

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-8">
                  Pošalji Poruku
                </p>

                {submitted ? (
                  /* Success state */
                  <div className="flex flex-col items-start gap-8 py-10 md:py-16">
                    <div className="w-16 h-16 bg-[#0F0F10] flex items-center justify-center">
                      <CheckIcon className="h-7 w-7 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] mb-4 leading-tight">
                        Poruka Poslana
                      </h2>
                      <p className="text-base text-[#7A7A7A] font-light leading-relaxed max-w-md">
                        Hvala što ste nas kontaktirali. Odgovorićemo u roku od 1–2 radna dana.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', orderNumber: '', message: '' });
                      }}
                      className="text-sm font-bold uppercase tracking-[0.2em] text-white bg-[#0F0F10] px-8 py-4 hover:bg-[#1A1A1D] transition-colors duration-300"
                    >
                      Pošalji Novu Poruku
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                          Ime i Prezime <span className="text-[#D90429]">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          onBlur={() => handleBlur('name')}
                          placeholder="Npr. Marko Marković"
                          className={`border bg-white px-4 py-3.5 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors ${errors.name ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] focus:border-[#0F0F10]'}`}
                        />
                        {errors.name && <p className="text-xs text-[#D90429] font-light">{errors.name}</p>}
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                          Email Adresa <span className="text-[#D90429]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          placeholder="Npr. marko@email.com"
                          className={`border bg-white px-4 py-3.5 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors ${errors.email ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] focus:border-[#0F0F10]'}`}
                        />
                        {errors.email && <p className="text-xs text-[#D90429] font-light">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Order number */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="orderNumber" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                        Broj Narudžbe{' '}
                        <span className="text-[#737373] normal-case font-light tracking-normal text-xs">
                          — opcionalno
                        </span>
                      </label>
                      <input
                        id="orderNumber"
                        type="text"
                        value={form.orderNumber}
                        onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
                        placeholder="Npr. #KJ-2026-0001"
                        className="border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none focus:border-[#0F0F10] transition-colors"
                      />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                        Poruka <span className="text-[#D90429]">*</span>
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        onBlur={() => handleBlur('message')}
                        placeholder="Opišite vaš upit..."
                        className={`border bg-white px-4 py-3.5 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors resize-none leading-relaxed ${errors.message ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] focus:border-[#0F0F10]'}`}
                      />
                      {errors.message && <p className="text-xs text-[#D90429] font-light">{errors.message}</p>}
                    </div>

                    {/* Submit */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pt-2">
                      <button
                        type="submit"
                        className="bg-[#0F0F10] text-white px-12 py-4 uppercase tracking-[0.25em] font-bold text-sm hover:bg-[#1A1A1D] transition-colors duration-300"
                      >
                        Pošalji Poruku
                      </button>
                      <p className="text-sm text-[#737373] font-light">
                        Odgovaramo u roku od 1–2 radna dana.
                      </p>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* ── TRUST MESSAGE ── */}
      <ScrollReveal>
      <section className="bg-[#F5F5F5] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">

            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-6">
                Naše Obećanje
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-8">
                30 GODINA<br />PORODIČNOG<br />POSLOVANJA
              </h2>
              <p className="text-base text-[#7A7A7A] font-light leading-relaxed max-w-sm">
                KELI JEANS je porodični posao s više od 30 godina iskustva u modnoj industriji. Cijenimo svakog kupca i pružamo brzu podršku.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-[#E5E5E5]">
              {[
                {
                  stat: '30+',
                  title: 'Godina Iskustva',
                  desc: 'Porodična tradicija u modnoj industriji od 1994. godine.'
                },
                {
                  stat: '1–2',
                  title: 'Radna Dana',
                  desc: 'Garantujemo odgovor na svaki upit u roku od 1–2 radna dana.'
                },
                {
                  stat: 'BiH',
                  title: 'Lokalni Brend',
                  desc: 'Ponosni smo na naše korijene i posvećeni domaćem tržištu.'
                },
              ].map((item) => (
                <div key={item.stat} className="border-b sm:border-b-0 sm:border-r border-[#E5E5E5] last:border-0 py-10 sm:px-8 first:pl-0 last:pr-0">
                  <span className="font-heading text-[56px] font-bold text-[#E0E0E0] leading-none block mb-3">
                    {item.stat}
                  </span>
                  <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-[#0F0F10] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#7A7A7A] font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
      </ScrollReveal>

      <Footer />
    </div>
  );
}
