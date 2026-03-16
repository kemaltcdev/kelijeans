import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link, useNavigate } from 'react-router-dom';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { handleLogoError, handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const AUTH_WIDTHS = [400, 640, 900];
const AUTH_SIZES = '(max-width: 768px) 0px, 45vw';

export function LoginPage() {
  usePageMeta('Prijava', 'Prijavite se na svoj KELI JEANS nalog.');

  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);

  const validateField = (field: string, value: string): string => {
    if (field === 'email') {
      if (!value.trim()) return 'Email adresa je obavezna';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Unesite ispravnu email adresu';
    }
    if (field === 'password') {
      if (!value) return 'Lozinka je obavezna';
    }
    return '';
  };

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
    if (touched[field]) {
      const err = validateField(field, value);
      setFieldErrors(prev => err ? { ...prev, [field]: err } : (({ [field]: _, ...rest }) => rest)(prev));
    }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const err = validateField(field, form[field as keyof typeof form]);
    setFieldErrors(prev => err ? { ...prev, [field]: err } : (({ [field]: _, ...rest }) => rest)(prev));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateField('email', form.email);
    const passErr = validateField('password', form.password);
    const errs: Record<string, string> = {};
    if (emailErr) errs.email = emailErr;
    if (passErr) errs.password = passErr;
    setTouched({ email: true, password: true });
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }
    setFieldErrors({});
    setError('');
    setLoading(true);

    setTimeout(() => {
      const ok = login(form.email, form.password);
      if (ok) {
        navigate('/account');
      } else {
        setError('Pogrešan email ili lozinka. Pokušajte ponovo.');
        setLoading(false);
      }
    }, 700);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">

      {/* ── LEFT — Editorial Panel ── */}
      <div className="hidden md:flex md:w-[45%] lg:w-[40%] flex-col bg-[#0F0F10] relative overflow-hidden flex-shrink-0">
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=85"
          srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=85', AUTH_WIDTHS)}
          sizes={AUTH_SIZES}
          alt=""
          onError={handleImageError}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-[#0F0F10]/70 to-transparent" />

        {/* Logo */}
        <div className="relative z-10 p-12">
          <Link to="/">
            <img
              src="/assets/kelilogo.png"
              alt="KELI JEANS"
              onError={handleLogoError}
              className="h-8 w-auto object-contain brightness-0 invert opacity-80"
            />
          </Link>
        </div>

        {/* Bottom text */}
        <div className="relative z-10 mt-auto p-12 pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 mb-6">
            Dobrodošli nazad
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold uppercase tracking-tighter text-white leading-[0.88] mb-8">
            MODERAN<br />DENIM ZA<br />SVAKI DAN.
          </h2>
          <p className="text-white/60 text-sm font-light leading-relaxed max-w-xs">
            Pristupite vašem nalogu i pratite narudžbe, upravljajte listom želja i otkrijte ekskluzivne ponude.
          </p>

          <div className="mt-12 flex flex-col gap-3">
            {[
              'Praćenje narudžbi u realnom vremenu',
              'Sačuvana lista želja',
              'Brza odjava bez ponovnog unosa',
            ].map((b) => (
              <div key={b} className="flex items-center gap-3">
                <div className="w-1 h-1 rounded-full bg-[#D90429] flex-shrink-0" />
                <span className="text-xs text-white/60 font-light">{b}</span>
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
            <img src="/assets/kelilogo.png" alt="KELI JEANS" onError={handleLogoError} className="h-7 w-auto object-contain" />
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 max-w-lg md:max-w-none md:w-full mx-auto w-full">

          <div className="w-full max-w-[440px] mx-auto md:mx-0">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-4">
              Keli Jeans — Nalog
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-10">
              PRIJAVA
            </h1>

            {error && (
              <div className="mb-6 px-4 py-3 bg-red-50 border border-[#D90429]/30 text-sm text-[#D90429] font-light">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                  Email Adresa
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="marko@email.com"
                  className={`border bg-white px-4 py-3.5 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors ${fieldErrors.email ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] focus:border-[#0F0F10]'}`}
                />
                {fieldErrors.email && <p className="text-xs text-[#D90429] font-light">{fieldErrors.email}</p>}
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="password" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                    Lozinka
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-[#7A7A7A] font-light hover:text-[#0F0F10] transition-colors underline underline-offset-2"
                  >
                    Zaboravili ste lozinku?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={form.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    onBlur={() => handleBlur('password')}
                    placeholder="••••••••"
                    className={`w-full border bg-white px-4 py-3.5 pr-12 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors ${fieldErrors.password ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] focus:border-[#0F0F10]'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C0C0C0] hover:text-[#7A7A7A] transition-colors"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword
                      ? <EyeOffIcon className="h-4 w-4" strokeWidth={1.5} />
                      : <EyeIcon className="h-4 w-4" strokeWidth={1.5} />
                    }
                  </button>
                </div>
                {fieldErrors.password && <p className="text-xs text-[#D90429] font-light">{fieldErrors.password}</p>}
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
                    Prijavljujem...
                  </>
                ) : 'Prijavi Se'}
              </button>

            </form>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-[#E5E5E5]" />
              <span className="text-xs text-[#C0C0C0] font-light uppercase tracking-widest">ili</span>
              <div className="flex-1 h-px bg-[#E5E5E5]" />
            </div>

            {/* Register link */}
            <p className="text-sm text-[#7A7A7A] font-light text-center">
              Nemate nalog?{' '}
              <Link
                to="/register"
                className="text-[#0F0F10] font-bold hover:text-[#7A7A7A] transition-colors underline underline-offset-2"
              >
                Registrujte se
              </Link>
            </p>

          </div>
        </div>

        {/* Bottom back link */}
        <div className="px-6 md:px-16 lg:px-24 py-6 border-t border-[#E5E5E5]">
          <Link
            to="/"
            className="text-xs text-[#7A7A7A] font-light hover:text-[#0F0F10] transition-colors tracking-wide flex items-center gap-2"
          >
            ← Nazad na sajt
          </Link>
        </div>

      </div>
    </div>
  );
}
