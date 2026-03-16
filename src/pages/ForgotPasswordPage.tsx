import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link } from 'react-router-dom';
import { MailIcon, CheckCircleIcon } from 'lucide-react';
import { handleLogoError, handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const AUTH_WIDTHS = [400, 640, 900];
const AUTH_SIZES = '(max-width: 768px) 0px, 45vw';

export function ForgotPasswordPage() {
  usePageMeta('Zaboravljena Lozinka', 'Resetujte lozinku za vaš KELI JEANS nalog.');

  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);

  const validateEmail = (value: string): string => {
    if (!value.trim()) return 'Email adresa je obavezna';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Unesite ispravnu email adresu';
    return '';
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (emailTouched) setEmailError(validateEmail(value));
  };

  const handleEmailBlur = () => {
    setEmailTouched(true);
    setEmailError(validateEmail(email));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    const err = validateEmail(email);
    if (err) { setEmailError(err); return; }
    setEmailError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">

      {/* ── LEFT — Editorial panel ── */}
      <div className="hidden md:flex md:w-[45%] lg:w-[40%] flex-col bg-[#0F0F10] relative overflow-hidden flex-shrink-0">
        <img
          src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&q=85"
          srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&q=85', AUTH_WIDTHS)}
          sizes={AUTH_SIZES}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-[#0F0F10]/80 to-[#0F0F10]/50" />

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

        {/* Bottom text */}
        <div className="relative z-10 mt-auto p-12 pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 mb-6">
            Sigurnost naloga
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold uppercase tracking-tighter text-white leading-[0.88] mb-8">
            RESET<br />LOZINKE
          </h2>
          <p className="text-white/60 text-sm font-light leading-relaxed max-w-xs">
            Unesite email adresu vašeg naloga i mi ćemo vam poslati link za postavljanje nove lozinke.
          </p>

          <div className="mt-12 pt-10 border-t border-white/10">
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Link za reset važi 60 minuta od trenutka slanja. Nakon toga morate zatražiti novi.
            </p>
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
          <div className="w-full max-w-[440px] mx-auto md:mx-0">

            {!submitted ? (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-4">
                  Keli Jeans — Nalog
                </p>
                <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-4">
                  ZABORAVILI<br />STE LOZINKU?
                </h1>
                <p className="text-sm text-[#7A7A7A] font-light leading-relaxed mb-10">
                  Unesite email adresu povezanu s vašim nalogom i poslaćemo vam link za reset lozinke.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                      Email Adresa
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      onBlur={handleEmailBlur}
                      placeholder="marko@email.com"
                      className={`border bg-white px-4 py-3.5 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors ${emailError ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] focus:border-[#0F0F10]'}`}
                    />
                    {emailError && <p className="text-xs text-[#D90429] font-light">{emailError}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 w-full bg-[#0F0F10] text-white py-4 text-sm font-bold uppercase tracking-[0.25em] hover:bg-[#1A1A1D] transition-colors duration-300 disabled:opacity-60 flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Šaljem...
                      </>
                    ) : 'Pošalji Reset Link'}
                  </button>
                </form>

                <div className="mt-8 flex items-center gap-4">
                  <div className="flex-1 h-px bg-[#E5E5E5]" />
                  <span className="text-xs text-[#C0C0C0] font-light uppercase tracking-widest">ili</span>
                  <div className="flex-1 h-px bg-[#E5E5E5]" />
                </div>

                <p className="mt-8 text-sm text-[#7A7A7A] font-light text-center">
                  Sjetili ste se lozinke?{' '}
                  <Link to="/login" className="text-[#0F0F10] font-bold hover:text-[#7A7A7A] transition-colors underline underline-offset-2">
                    Prijavite se
                  </Link>
                </p>
              </>
            ) : (
              /* ── Success state ── */
              <div className="flex flex-col gap-8">
                <div className="w-16 h-16 bg-[#0F0F10] flex items-center justify-center">
                  <MailIcon className="h-7 w-7 text-white" strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-4">
                    Provjerite inbox
                  </p>
                  <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-6">
                    EMAIL<br />JE POSLAN.
                  </h2>
                  <p className="text-base text-[#7A7A7A] font-light leading-relaxed max-w-sm">
                    Poslali smo link za reset lozinke na{' '}
                    <span className="text-[#0F0F10] font-bold">{email}</span>.
                    Provjerite inbox i spam folder.
                  </p>
                </div>

                <div className="flex flex-col gap-3 p-6 bg-[#F5F5F5] border border-[#E5E5E5]">
                  {[
                    'Link je valjan 60 minuta',
                    'Provjerite i spam / junk folder',
                    'Nije stigao email? Pokušajte ponovo ispod',
                  ].map((tip) => (
                    <div key={tip} className="flex items-start gap-3">
                      <CheckCircleIcon className="h-4 w-4 text-[#7A7A7A] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="text-sm text-[#7A7A7A] font-light">{tip}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/login"
                    className="flex-1 flex items-center justify-center bg-[#0F0F10] text-white py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors duration-300"
                  >
                    Nazad na Prijavu
                  </Link>
                  <button
                    onClick={() => { setSubmitted(false); setEmail(''); }}
                    className="flex-1 border border-[#E5E5E5] text-[#7A7A7A] py-4 text-sm font-bold uppercase tracking-[0.2em] hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors duration-300"
                  >
                    Pošalji Ponovo
                  </button>
                </div>
              </div>
            )}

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
