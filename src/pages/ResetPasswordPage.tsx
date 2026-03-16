import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link, useNavigate } from 'react-router-dom';
import { EyeIcon, EyeOffIcon, CheckCircleIcon } from 'lucide-react';
import { handleLogoError, handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const AUTH_WIDTHS = [400, 640, 900];
const AUTH_SIZES = '(max-width: 768px) 0px, 45vw';

export function ResetPasswordPage() {
  usePageMeta('Nova Lozinka', 'Postavite novu lozinku za vaš KELI JEANS nalog.');

  const navigate = useNavigate();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.password.length < 8) e.password = 'Minimalno 8 karaktera';
    if (form.password !== form.confirm) e.confirm = 'Lozinke se ne poklapaju';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      setTimeout(() => navigate('/login'), 3000);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">

      {/* ── LEFT — Editorial panel ── */}
      <div className="hidden md:flex md:w-[45%] lg:w-[40%] flex-col bg-[#0F0F10] relative overflow-hidden flex-shrink-0">
        <img
          src="https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=900&q=85"
          srcSet={unsplashSrcSet('https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=900&q=85', AUTH_WIDTHS)}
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

        <div className="relative z-10 mt-auto p-12 pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 mb-6">
            Sigurnost naloga
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold uppercase tracking-tighter text-white leading-[0.88] mb-8">
            NOVA<br />LOZINKA
          </h2>
          <p className="text-white/60 text-sm font-light leading-relaxed max-w-xs">
            Odaberite sigurnu lozinku s minimalno 8 karaktera. Preporučujemo kombinaciju slova, brojeva i simbola.
          </p>

          <div className="mt-12 flex flex-col gap-3">
            {[
              'Minimalno 8 karaktera',
              'Kombinacija velikih i malih slova',
              'Broj ili specijalni karakter',
            ].map((tip) => (
              <div key={tip} className="flex items-center gap-3">
                <div className="w-1 h-1 rounded-full bg-[#D90429] flex-shrink-0" />
                <span className="text-xs text-white/60 font-light">{tip}</span>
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
          <div className="w-full max-w-[440px] mx-auto md:mx-0">

            {!done ? (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-4">
                  Keli Jeans — Nalog
                </p>
                <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-10">
                  POSTAVI NOVU<br />LOZINKU
                </h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                  {/* New password */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="password" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                      Nova Lozinka
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="new-password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        placeholder="Minimalno 8 karaktera"
                        className={`w-full border px-4 py-3.5 pr-12 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors ${errors.password ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] bg-white focus:border-[#0F0F10]'}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C0C0C0] hover:text-[#7A7A7A] transition-colors"
                        aria-label={showPassword ? 'Sakrij lozinku' : 'Prikaži lozinku'}
                      >
                        {showPassword
                          ? <EyeOffIcon className="h-4 w-4" strokeWidth={1.5} />
                          : <EyeIcon className="h-4 w-4" strokeWidth={1.5} />
                        }
                      </button>
                    </div>
                    {errors.password && <p className="text-xs text-[#D90429] font-light">{errors.password}</p>}
                  </div>

                  {/* Confirm password */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="confirm" className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">
                      Potvrda Lozinke
                    </label>
                    <input
                      id="confirm"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      value={form.confirm}
                      onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                      placeholder="Ponovite lozinku"
                      className={`w-full border px-4 py-3.5 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none transition-colors ${errors.confirm ? 'border-[#D90429] bg-red-50/50' : 'border-[#E5E5E5] bg-white focus:border-[#0F0F10]'}`}
                    />
                    {errors.confirm && <p className="text-xs text-[#D90429] font-light">{errors.confirm}</p>}
                  </div>

                  {/* Password strength indicator */}
                  {form.password.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4].map((level) => {
                          const strength =
                            form.password.length >= 12 && /[A-Z]/.test(form.password) && /[0-9]/.test(form.password) ? 4
                            : form.password.length >= 10 && /[A-Z]/.test(form.password) ? 3
                            : form.password.length >= 8 ? 2
                            : 1;
                          return (
                            <div
                              key={level}
                              className={`h-1 flex-1 transition-colors duration-300 ${level <= strength
                                ? strength === 1 ? 'bg-[#D90429]'
                                : strength === 2 ? 'bg-amber-400'
                                : strength === 3 ? 'bg-green-400'
                                : 'bg-green-600'
                                : 'bg-[#E5E5E5]'
                              }`}
                            />
                          );
                        })}
                      </div>
                      <p className="text-xs text-[#7A7A7A] font-light">
                        {form.password.length < 8 ? 'Preslaba lozinka'
                          : form.password.length < 10 ? 'Solidna lozinka'
                          : form.password.length < 12 ? 'Jaka lozinka'
                          : 'Odlična lozinka'}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 w-full bg-[#0F0F10] text-white py-4 text-sm font-bold uppercase tracking-[0.25em] hover:bg-[#1A1A1D] transition-colors duration-300 disabled:opacity-60 flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Spreman...
                      </>
                    ) : 'Postavi Lozinku'}
                  </button>

                </form>
              </>
            ) : (
              /* ── Success state ── */
              <div className="flex flex-col gap-8">
                <div className="w-16 h-16 bg-[#0F0F10] flex items-center justify-center">
                  <CheckCircleIcon className="h-7 w-7 text-white" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-4">
                    Uspješno
                  </p>
                  <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.9] mb-6">
                    LOZINKA<br />PROMIJENJENA.
                  </h2>
                  <p className="text-base text-[#7A7A7A] font-light leading-relaxed">
                    Vaša lozinka je uspješno promijenjena. Za nekoliko sekundi bit ćete preusmjereni na stranicu za prijavu.
                  </p>
                </div>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center bg-[#0F0F10] text-white py-4 px-10 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors duration-300"
                >
                  Prijavi Se
                </Link>
              </div>
            )}

          </div>
        </div>

        {/* Bottom back link */}
        <div className="px-6 md:px-16 lg:px-24 py-6 border-t border-[#E5E5E5]">
          <Link to="/login" className="text-xs text-[#7A7A7A] font-light hover:text-[#0F0F10] transition-colors">
            ← Nazad na prijavu
          </Link>
        </div>

      </div>
    </div>
  );
}
