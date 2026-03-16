import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { CheckIcon, PackageIcon, TruckIcon, CreditCardIcon, ArrowRightIcon } from 'lucide-react';
import { RelatedProducts } from '../components/RelatedProducts.tsx';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';

const orderItems = [
  { name: 'Vintage Farmerke Uskog Kroja', size: '32', qty: 1, price: '89.00 KM' },
  { name: 'Isprane Crne Farmerke', size: '34', qty: 1, price: '89.00 KM' },
];

const steps = [
  { icon: <CheckIcon className="h-4 w-4" strokeWidth={2.5} />, label: 'Potvrđeno', done: true },
  { icon: <CreditCardIcon className="h-4 w-4" strokeWidth={1.5} />, label: 'Pouzeće', done: true },
  { icon: <PackageIcon className="h-4 w-4" strokeWidth={1.5} />, label: 'Pakovanje', done: false },
  { icon: <TruckIcon className="h-4 w-4" strokeWidth={1.5} />, label: 'Dostava', done: false },
];

export function OrderSuccessPage() {
  usePageMeta('Narudžba Uspješna', 'Vaša narudžba na KELI JEANS je uspješno primljena.');

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1">

        {/* ── HERO ── */}
        <section className="border-b border-[#E5E5E5] py-16 md:py-24">
          <div className="max-w-[700px] mx-auto px-6 md:px-12 text-center flex flex-col items-center">

            <div className="w-16 h-16 md:w-20 md:h-20 bg-[#0F0F10] flex items-center justify-center mb-8">
              <CheckIcon className="h-7 w-7 md:h-8 md:w-8 text-white" strokeWidth={2.5} />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-4">
              Keli Jeans — Potvrda
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.88] mb-4">
              NARUDŽBA<br />POTVRĐENA
            </h1>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#7A7A7A] mb-6">
              #KJ-2026-0842
            </p>
            <p className="text-base text-[#7A7A7A] font-light leading-relaxed max-w-md">
              Hvala Vam na narudžbi. Uskoro ćemo Vas kontaktirati za potvrdu isporuke.
            </p>
          </div>
        </section>

        {/* ── ORDER PROGRESS ── */}
        <section className="bg-[#F5F5F5] border-b border-[#E5E5E5]">
          <div className="max-w-[700px] mx-auto px-6 md:px-12 py-10">
            <div className="grid grid-cols-4 gap-0">
              {steps.map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-3 relative">
                  {i < steps.length - 1 && (
                    <div className={`absolute top-4 left-[50%] w-full h-px ${step.done ? 'bg-[#0F0F10]' : 'bg-[#E5E5E5]'}`} />
                  )}
                  <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    step.done ? 'bg-[#0F0F10] text-white' : 'bg-white border border-[#E5E5E5] text-[#C0C0C0]'
                  }`}>
                    {step.icon}
                  </div>
                  <p className={`text-[10px] md:text-xs uppercase tracking-[0.1em] leading-tight ${
                    step.done ? 'font-bold text-[#0F0F10]' : 'font-light text-[#7A7A7A]'
                  }`}>
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ORDER DETAILS ── */}
        <section className="py-16 md:py-24 border-b border-[#E5E5E5]">
          <div className="max-w-[700px] mx-auto px-6 md:px-12">

            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-6">
                Pregled Narudžbe
              </p>
              <div className="flex flex-col border-t border-[#E5E5E5]">
                {orderItems.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-5 border-b border-[#E5E5E5]">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.05em] text-[#0F0F10]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#7A7A7A] font-light mt-1">
                        Veličina: {item.size} · Kom: {item.qty}
                      </p>
                    </div>
                    <span className="text-sm font-light text-[#0F0F10] flex-shrink-0 ml-6">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              <div className="flex justify-between text-sm font-light text-[#7A7A7A]">
                <span>Međuzbir</span>
                <span>178.00 KM</span>
              </div>
              <div className="flex justify-between text-sm font-light text-[#7A7A7A]">
                <span>Isporuka</span>
                <span>Besplatno</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-lg font-bold uppercase tracking-[0.1em] border-t border-[#0F0F10] pt-6 mb-10 text-[#0F0F10]">
              <span>Ukupno</span>
              <span>178.00 KM</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E5E5E5] border border-[#E5E5E5]">
              <div className="bg-white p-6 flex flex-col gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">Isporuka</p>
                <p className="text-sm font-light text-[#0F0F10]">2–4 radna dana od potvrde</p>
              </div>
              <div className="bg-white p-6 flex flex-col gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">Plaćanje</p>
                <p className="text-sm font-light text-[#0F0F10]">Pouzećem — gotovina pri preuzimanju</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-12">
              <Link
                to="/shop"
                className="flex-1 inline-flex items-center justify-center gap-3 bg-[#0F0F10] text-white py-5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors duration-300"
              >
                Nastavi Kupovinu
                <ArrowRightIcon className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                to="/"
                className="flex-1 inline-flex items-center justify-center bg-transparent border border-[#E5E5E5] text-[#0F0F10] py-5 text-xs font-bold uppercase tracking-[0.2em] hover:border-[#0F0F10] hover:bg-[#F5F5F5] transition-colors duration-300"
              >
                Nazad na Početnu
              </Link>
            </div>

          </div>
        </section>

        {/* ── CROSS-SELLING ── */}
        <div className="pt-16 md:pt-24 pb-8">
          <div className="max-w-[1600px] mx-auto">
            <RelatedProducts />
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
