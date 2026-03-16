import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useNavigate } from 'react-router-dom';
import { LockIcon, ShieldCheckIcon, TruckIcon, PackageIcon } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCart } from '../context/CartContext';
import { handleImageError } from '../utils/imageFallback';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zip: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

// Cart items now come from CartContext

function getEstimatedDelivery(): { from: string; to: string } {
  const dayNames = ['ned', 'pon', 'uto', 'sri', 'čet', 'pet', 'sub'];
  const monthNames = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

  const addBusinessDays = (date: Date, count: number): Date => {
    const result = new Date(date);
    let added = 0;
    while (added < count) {
      result.setDate(result.getDate() + 1);
      const day = result.getDay();
      if (day !== 0 && day !== 6) added++;
    }
    return result;
  };

  const format = (d: Date) =>
    `${dayNames[d.getDay()]}. ${d.getDate()}. ${monthNames[d.getMonth()]}.`;

  const today = new Date();
  return { from: format(addBusinessDays(today, 2)), to: format(addBusinessDays(today, 5)) };
}

function validate(form: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!form.fullName.trim()) {
    errors.fullName = 'Ime i prezime su obavezni';
  } else if (form.fullName.trim().split(' ').length < 2) {
    errors.fullName = 'Unesite i ime i prezime';
  }

  if (!form.email.trim()) {
    errors.email = 'Email adresa je obavezna';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Unesite ispravnu email adresu';
  }

  if (!form.phone.trim()) {
    errors.phone = 'Broj telefona je obavezan';
  } else if (!/^[\d\s\+\-\(\)]{6,}$/.test(form.phone)) {
    errors.phone = 'Unesite ispravan broj telefona';
  }

  if (!form.address.trim()) {
    errors.address = 'Ulica i broj su obavezni';
  }

  if (!form.city.trim()) {
    errors.city = 'Grad je obavezan';
  }

  if (!form.zip.trim()) {
    errors.zip = 'Poštanski broj je obavezan';
  } else if (!/^\d{5}$/.test(form.zip.trim())) {
    errors.zip = 'Poštanski broj mora imati 5 cifara';
  }

  return errors;
}

function TrustBadges() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 text-[#7A7A7A]">
        <TruckIcon className="w-4 h-4 stroke-[1.5]" />
        <span className="text-xs uppercase tracking-[0.1em]">Besplatna dostava iznad 99 KM</span>
      </div>
      <div className="flex items-center gap-3 text-[#7A7A7A]">
        <ShieldCheckIcon className="w-4 h-4 stroke-[1.5]" />
        <span className="text-xs uppercase tracking-[0.1em]">Zamjena unutar 7 dana</span>
      </div>
      <div className="flex items-center gap-3 text-[#7A7A7A]">
        <LockIcon className="w-4 h-4 stroke-[1.5]" />
        <span className="text-xs uppercase tracking-[0.1em]">Sigurna obrada podataka</span>
      </div>
    </div>
  );
}

export function CheckoutPage() {
  usePageMeta('Plaćanje', 'Završite vašu narudžbu na KELI JEANS. Sigurna kupovina i brza dostava.');

  const navigate = useNavigate();
  const { items: cartItems, subtotalDisplay, subtotal, clearCart } = useCart();

  const [form, setForm] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});

  const validateField = (field: keyof FormData, currentForm: FormData): string | undefined => {
    const partial = validate({ ...currentForm });
    return partial[field];
  };

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...form, [field]: e.target.value };
    setForm(next);
    if (touched[field]) {
      const err = validateField(field, next);
      setErrors((prev) => ({ ...prev, [field]: err }));
    } else if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Scroll to first error
      const firstErrorField = Object.keys(errs)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }
    setLoading(true);
    setTimeout(() => { clearCart(); navigate('/success'); }, 1000);
  };

  const inputClass = (field: keyof FormData) =>
    `w-full border-b pb-2 text-sm bg-transparent focus:outline-none transition-colors rounded-none placeholder-[#D4D4D4] ${
      errors[field]
        ? 'border-[#D90429] text-[#D90429] focus:border-[#D90429]'
        : 'border-[#E5E5E5] focus:border-[#0F0F10]'
    }`;

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1 w-full max-w-[700px] lg:max-w-[1200px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="hidden md:block mb-8">
          <Breadcrumbs items={[{ label: 'Korpa', to: '/cart' }, { label: 'Plaćanje' }]} />
        </div>

        {/* Page Header */}
        <div className="mb-14 max-w-[600px] border-b border-[#E5E5E5] pb-10">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#7A7A7A] mb-4">
            Keli Jeans — Narudžba
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] mb-4 leading-tight">
            Plaćanje
          </h1>
          <p className="text-[#7A7A7A] text-sm font-light tracking-wide">
            Unesite podatke kako biste završili narudžbu.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative items-start">

          {/* ── LEFT: Form ── */}
          <div className="w-full lg:flex-1 max-w-[600px]">
            <form onSubmit={handleSubmit} noValidate className="space-y-16">

              {/* 1. Podaci o kupcu */}
              <section>
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F0F10] mb-8 pb-4 border-b border-[#E5E5E5]">
                  1. Podaci o kupcu
                </h2>
                <div className="space-y-6">

                  <div>
                    <label htmlFor="fullName" className="block text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A] mb-2">
                      Ime i Prezime
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={set('fullName')}
                      onBlur={() => handleBlur('fullName')}
                      placeholder="Npr. Marko Marković"
                      className={inputClass('fullName')}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#D90429] font-light">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A] mb-2">
                      Email Adresa
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      onBlur={() => handleBlur('email')}
                      placeholder="Npr. marko@email.com"
                      className={inputClass('email')}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#D90429] font-light">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A] mb-2">
                      Broj Telefona
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      onBlur={() => handleBlur('phone')}
                      placeholder="Npr. 061 234 567"
                      className={inputClass('phone')}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#D90429] font-light">{errors.phone}</p>
                    )}
                  </div>

                </div>
              </section>

              {/* 2. Adresa Isporuke */}
              <section>
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F0F10] mb-8 pb-4 border-b border-[#E5E5E5]">
                  2. Adresa Isporuke
                </h2>
                <div className="space-y-6">

                  <div>
                    <label htmlFor="address" className="block text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A] mb-2">
                      Ulica i Broj
                    </label>
                    <input
                      id="address"
                      type="text"
                      value={form.address}
                      onChange={set('address')}
                      onBlur={() => handleBlur('address')}
                      placeholder="Npr. Titova 15"
                      className={inputClass('address')}
                    />
                    {errors.address && (
                      <p className="mt-1.5 text-xs text-[#D90429] font-light">{errors.address}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="city" className="block text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A] mb-2">
                        Grad
                      </label>
                      <input
                        id="city"
                        type="text"
                        value={form.city}
                        onChange={set('city')}
                        onBlur={() => handleBlur('city')}
                        placeholder="Npr. Sarajevo"
                        className={inputClass('city')}
                      />
                      {errors.city && (
                        <p className="mt-1.5 text-xs text-[#D90429] font-light">{errors.city}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="zip" className="block text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A] mb-2">
                        Poštanski Broj
                      </label>
                      <input
                        id="zip"
                        type="text"
                        value={form.zip}
                        onChange={set('zip')}
                        onBlur={() => handleBlur('zip')}
                        placeholder="Npr. 71000"
                        maxLength={5}
                        className={inputClass('zip')}
                      />
                      {errors.zip && (
                        <p className="mt-1.5 text-xs text-[#D90429] font-light">{errors.zip}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="country" className="flex items-center gap-1.5 text-xs uppercase font-bold tracking-[0.2em] text-[#7A7A7A] mb-2">
                      Država
                      <LockIcon className="w-3 h-3 text-[#737373]" strokeWidth={2} />
                    </label>
                    <input
                      id="country"
                      type="text"
                      value="Bosna i Hercegovina"
                      readOnly
                      className="w-full border-b border-[#E5E5E5] pb-2 text-sm bg-transparent text-[#7A7A7A] cursor-not-allowed rounded-none"
                    />
                  </div>

                </div>
              </section>

              {/* 3. Način Plaćanja */}
              <section>
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#0F0F10] mb-8 pb-4 border-b border-[#E5E5E5]">
                  3. Način Plaćanja
                </h2>
                <div className="border border-[#0F0F10] bg-[#FAFAFA] p-6 relative">
                  <div className="absolute top-6 right-6 w-5 h-5 rounded-full border-4 border-[#0F0F10] bg-white flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#0F0F10]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0F0F10] mb-2">Plaćanje Pouzećem</h3>
                  <p className="text-xs text-[#7A7A7A] font-light max-w-[85%] leading-relaxed">
                    Svoju narudžbu ćete platiti gotovinom kuriru tek prilikom preuzimanja paketa na vašoj adresi. Bez skrivenih troškova.
                  </p>
                </div>
              </section>

              {/* Mobile CTA */}
              <div className="block lg:hidden pt-8">

                {/* Estimated delivery — mobile */}
                {(() => {
                  const est = getEstimatedDelivery();
                  return (
                    <div className="bg-[#F9F9F9] border border-[#E5E5E5] p-5 mb-8 flex items-start gap-4">
                      <PackageIcon className="w-5 h-5 text-[#0F0F10] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                      <div>
                        <p className="text-xs uppercase font-bold tracking-[0.15em] text-[#0F0F10] mb-1">
                          Procjenjena dostava
                        </p>
                        <p className="text-sm font-light text-[#7A7A7A] capitalize">
                          {est.from} — {est.to}
                        </p>
                      </div>
                    </div>
                  );
                })()}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0F0F10] text-white py-5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors mb-6 flex items-center justify-center gap-3 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Obrađujem...
                    </>
                  ) : 'Završi Narudžbu'}
                </button>
                <TrustBadges />
              </div>

            </form>
          </div>

          {/* ── RIGHT: Order Summary (sticky) ── */}
          <div className="hidden lg:block w-[400px] xl:w-[450px] flex-shrink-0 sticky top-[40px]">
            <div className="bg-[#F9F9F9] p-10">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b border-[#E5E5E5] text-[#0F0F10]">
                Vaša Narudžba
              </h2>

              <div className="space-y-6 mb-8 border-b border-[#E5E5E5] pb-8">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 bg-white flex-shrink-0 relative">
                      <img src={item.image} alt={item.name} loading="lazy" onError={handleImageError} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 bg-[#0F0F10] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#0F0F10] truncate max-w-[180px]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#7A7A7A] uppercase mt-1">Vel: {item.size}</p>
                    </div>
                    <div className="pt-1 text-right">
                      <p className="text-xs font-light text-[#0F0F10]">{item.priceDisplay}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 mb-8">
                <div className="flex justify-between text-sm font-light text-[#7A7A7A]">
                  <span>Međuzbir</span>
                  <span>{subtotalDisplay}</span>
                </div>
                <div className="flex justify-between text-sm font-light text-[#7A7A7A]">
                  <span>Isporuka</span>
                  <span>{subtotal >= 99 ? 'Besplatno' : 'Obračunava se'}</span>
                </div>
              </div>

              {/* Estimated delivery */}
              {(() => {
                const est = getEstimatedDelivery();
                return (
                  <div className="bg-white border border-[#E5E5E5] p-5 mb-8 flex items-start gap-4">
                    <PackageIcon className="w-5 h-5 text-[#0F0F10] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs uppercase font-bold tracking-[0.15em] text-[#0F0F10] mb-1">
                        Procjenjena dostava
                      </p>
                      <p className="text-sm font-light text-[#7A7A7A] capitalize">
                        {est.from} — {est.to}
                      </p>
                    </div>
                  </div>
                );
              })()}

              <div className="flex justify-between items-center text-lg font-bold uppercase tracking-[0.1em] border-t border-[#0F0F10] pt-6 mb-10 text-[#0F0F10]">
                <span>Ukupno</span>
                <span>{subtotalDisplay}</span>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={loading}
                onClick={handleSubmit}
                className="w-full bg-[#0F0F10] text-white py-6 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors mb-8 flex items-center justify-center gap-3 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Obrađujem...
                  </>
                ) : 'Završi Narudžbu'}
              </button>

              <TrustBadges />
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
