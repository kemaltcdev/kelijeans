import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link, useNavigate } from 'react-router-dom';
import { EyeIcon, EyeOffIcon, CheckIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { handleLogoError, handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const AUTH_WIDTHS = [400, 640, 900];
const AUTH_SIZES = '(max-width: 768px) 0px, 45vw';

const benefits = [
  { title: 'Pratite narudžbe', desc: 'Uvid u status svake narudžbe u realnom vremenu.' },
  { title: 'Lista Želja', desc: 'Sačuvajte omiljene artikle i ne propustite ih.' },
  { title: 'Brža odjava', desc: 'Adresa i podaci sačuvani — kupujte u jednom kliku.' },
  { title: 'Ekskluzivni pristup', desc: 'Prve informacije o novim kolekcijama i sniženjima.' },
];

export function RegisterPage() {
  usePageMeta('Registracija', 'Kreirajte KELI JEANS nalog i uživajte u bržoj kupovini.');

  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);

  const validateField = (id: string, currentForm: typeof form): string => {
    switch (id) {
      case 'firstName': return !currentForm.firstName.trim() ? 'Obavezno polje' : '';
      case 'lastName': return !currentForm.lastName.trim() ? 'Obavezno polje' : '';
      case 'email':
        if (!currentForm.email.trim()) return 'Obavezno polje';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentForm.email)) return 'Unesite ispravnu email adresu';
        return '';
      case 'password': return currentForm.password.length < 8 ? 'Minimalno 8 karaktera' : '';
      case 'confirmPassword': return currentForm.password !== currentForm.confirmPassword ? 'Lozinke se ne poklapaju' : '';
      default: return '';
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    (['firstName', 'lastName', 'email', 'password', 'confirmPassword'] as const).forEach(id => {
      const err = validateField(id, form);
      if (err) e[id] = err;
    });
    if (!form.agree) e.agree = 'Potrebna saglasnost';
    return e;
  };

  const handleFieldChange = (id: string, value: string) => {
    const next = { ...form, [id]: value };
    setForm(next);
    if (touched[id]) {
      const err = validateField(id, next);
      setErrors(prev => err ? { ...prev, [id]: err } : (({ [id]: _, ...rest }) => rest)(prev));
    }
    // Also re-validate confirmPassword when password changes
    if (id === 'password' && touched.confirmPassword) {
      const cpErr = validateField('confirmPassword', next);
      setErrors(prev => cpErr ? { ...prev, confirmPassword: cpErr } : (({ confirmPassword: _, ...rest }) => rest)(prev));
    }
  };

  const handleFieldBlur = (id: string) => {
    setTouched(prev => ({ ...prev, [id]: true }));
    const err = validateField(id, form);
    setErrors(prev => err ? { ...prev, [id]: err } : (({ [id]: _, ...rest }) => rest)(prev));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ firstName: true, lastName: true, email: true, password: true, confirmPassword: true, agree: true });
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      register({ firstName: form.firstName, lastName: form.lastName, email: form.email, password: form.password });
      navigate('/account');
    }, 700);
  };

  const field = (id: string, label: string, type: string, placeholder: string, value: string, autoComplete?: string) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
        {label} <span className="text-[#D90429]">*</span>
      </label>
      <div className="relative">
        <input
          id={id}
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          required
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => handleFieldChange(id, e.target.value)}
          onBlur={() => handleFieldBlur(id)}
          placeholder={placeholder}
          className={`w-full border px-4 py-3.5 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors ${errors[id] ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] bg-white focus:border-[#0F0F10]'} ${type === 'password' ? 'pr-12' : ''}`}
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C0C0C0] hover:text-[#7A7A7A] transition-colors"
            aria-label={showPassword ? 'Sakrij lozinku' : 'Prikaži lozinku'}
          >
            {showPassword ? <EyeOffIcon className="h-4 w-4" strokeWidth={1.5} /> : <EyeIcon className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        )}
      </div>
      {errors[id] && <p className="text-xs text-[#D90429] font-light">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">

      {/* ── LEFT — Benefits panel ── */}
      <div className="hidden md:flex md:w-[45%] lg:w-[40%] flex-col bg-[#0F0F10] relative overflow-hidden flex-shrink-0">
        <img
          src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=900&q=85"
          srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=900&q=85', AUTH_WIDTHS)}
          sizes={AUTH_SIZES}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-[#0F0F10]/80 to-[#0F0F10]/60" />

        {/* Logo */}
        <div className="relative z-10 p-12">
          <Link to="/">
            <img
              src="/assets/kelilogo.png"
              alt="KELI JEANS"
              className="h-8 w-auto object-contain brightness-0 invert opacity-80"
              onError={handleLogoError}
            />
          </Link>
        </div>

        {/* Content */}
        <div className="relative z-10 mt-auto p-12 pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 mb-6">
            Prednosti naloga
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold uppercase tracking-tighter text-white leading-[0.88] mb-12">
            SVE NA<br />JEDNOM<br />MJESTU.
          </h2>

          <div className="flex flex-col gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-5 h-5 border border-white/20 bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckIcon className="h-3 w-3 text-white/70" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white/90 mb-0.5">{b.title}</p>
                  <p className="text-xs text-white/60 font-light leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT — Form ── */}
      <div className="flex-1 flex flex-col min-h-screen md:min-h-0">

        {/* Mobile logo */}
        <div className="flex items-center justify-between px-6 py-6 md:hidden border-b border-[#E5E5E5]">
          <Link to="/">
            <img src="/assets/kelilogo.png" alt="KELI JEANS" className="h-7 w-auto object-contain" onError={handleLogoError} />
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 w-full">
          <div className="w-full max-w-[480px] mx-auto md:mx-0">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-4">
              Keli Jeans — Novi Nalog
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-10">
              REGISTRACIJA
            </h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Name row */}
              <div className="grid grid-cols-2 gap-4">
                {field('firstName', 'Ime', 'text', 'Marko', form.firstName, 'given-name')}
                {field('lastName', 'Prezime', 'text', 'Marković', form.lastName, 'family-name')}
              </div>

              {field('email', 'Email Adresa', 'email', 'marko@email.com', form.email, 'email')}
              {field('password', 'Lozinka', 'password', '8+ karaktera', form.password, 'new-password')}
              {field('confirmPassword', 'Potvrda Lozinke', 'password', 'Ponovite lozinku', form.confirmPassword, 'new-password')}

              {/* Terms */}
              <div className="flex flex-col gap-1">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div
                    onClick={() => setForm({ ...form, agree: !form.agree })}
                    className={`w-5 h-5 border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors cursor-pointer ${form.agree ? 'bg-[#0F0F10] border-[#0F0F10]' : errors.agree ? 'border-[#D90429]' : 'border-[#E5E5E5] group-hover:border-[#0F0F10]'}`}
                  >
                    {form.agree && <CheckIcon className="h-3 w-3 text-white" strokeWidth={3} />}
                  </div>
                  <span className="text-sm text-[#7A7A7A] font-light leading-relaxed">
                    Prihvatam{' '}
                    <Link to="/terms" className="text-[#0F0F10] font-bold underline underline-offset-2 hover:text-[#7A7A7A] transition-colors">
                      Uslove Korištenja
                    </Link>{' '}
                    i{' '}
                    <Link to="/privacy-policy" className="text-[#0F0F10] font-bold underline underline-offset-2 hover:text-[#7A7A7A] transition-colors">
                      Politiku Privatnosti
                    </Link>
                  </span>
                </label>
                {errors.agree && <p className="text-xs text-[#D90429] font-light ml-8">{errors.agree}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full bg-[#0F0F10] text-white py-4 text-sm font-bold uppercase tracking-[0.25em] hover:bg-[#1A1A1D] transition-colors duration-300 disabled:opacity-60 flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Kreiram nalog...
                  </>
                ) : 'Kreiraj Nalog'}
              </button>

            </form>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-[#E5E5E5]" />
              <span className="text-xs text-[#C0C0C0] font-light uppercase tracking-widest">ili</span>
              <div className="flex-1 h-px bg-[#E5E5E5]" />
            </div>

            {/* Login link */}
            <p className="text-sm text-[#7A7A7A] font-light text-center">
              Već imate nalog?{' '}
              <Link to="/login" className="text-[#0F0F10] font-bold hover:text-[#7A7A7A] transition-colors underline underline-offset-2">
                Prijavite se
              </Link>
            </p>

          </div>
        </div>

        {/* Bottom back link */}
        <div className="px-6 md:px-16 lg:px-24 py-6 border-t border-[#E5E5E5]">
          <Link to="/" className="text-xs text-[#7A7A7A] font-light hover:text-[#0F0F10] transition-colors">
            ← Nazad na sajt
          </Link>
        </div>

      </div>
    </div>
  );
}
