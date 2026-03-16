import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import {
  PackageIcon, UserIcon, MapPinIcon, HeartIcon,
  LogOutIcon, ChevronRightIcon, TruckIcon, CheckCircleIcon,
  ClockIcon, EditIcon, SaveIcon
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { useToast } from '../context/ToastContext.tsx';
import { Breadcrumbs } from '../components/Breadcrumbs';

// ── Mock Data ──────────────────────────────────────────────
const mockOrders = [
  {
    id: 'KJ-2026-0042',
    date: '14. 02. 2026.',
    status: 'delivered' as const,
    total: '134.00 KM',
    items: [
      { name: 'Vintage Farmerke Uskog Kroja', size: '32', qty: 1, price: '89.00 KM' },
      { name: 'Oversize Majica', size: 'L', qty: 1, price: '45.00 KM' },
    ],
  },
  {
    id: 'KJ-2026-0041',
    date: '07. 03. 2026.',
    status: 'transit' as const,
    total: '95.00 KM',
    items: [
      { name: 'Tamne Farmerke Uskog Kroja', size: '34', qty: 1, price: '95.00 KM' },
    ],
  },
  {
    id: 'KJ-2026-0038',
    date: '09. 03. 2026.',
    status: 'processing' as const,
    total: '168.00 KM',
    items: [
      { name: 'Premium Dukserica', size: 'XL', qty: 1, price: '129.00 KM' },
      { name: 'Klasični Kožni Kaiš', size: 'M', qty: 1, price: '39.00 KM' },
    ],
  },
];

const statusMap = {
  delivered:  { label: 'Dostavljeno',  color: 'bg-green-50 text-green-700 border-green-200', icon: <CheckCircleIcon className="h-3.5 w-3.5" strokeWidth={2} /> },
  transit:    { label: 'U Tranzitu',   color: 'bg-blue-50 text-blue-700 border-blue-200',    icon: <TruckIcon className="h-3.5 w-3.5" strokeWidth={2} /> },
  processing: { label: 'Obrađuje se', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: <ClockIcon className="h-3.5 w-3.5" strokeWidth={2} /> },
};

type Tab = 'orders' | 'profile' | 'addresses';

// ── Sub-panels ─────────────────────────────────────────────

function OrdersPanel() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-1">Historija</p>
        <h2 className="font-heading text-3xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-tight">
          Moje Narudžbe
        </h2>
      </div>

      {mockOrders.length === 0 ? (
        <div className="py-20 flex flex-col items-center gap-4 text-center">
          <PackageIcon className="h-10 w-10 text-[#E5E5E5]" strokeWidth={1} />
          <p className="text-base text-[#7A7A7A] font-light">Još nema narudžbi.</p>
          <Link to="/shop" className="mt-2 text-sm font-bold text-white bg-[#0F0F10] px-8 py-3 hover:bg-[#1A1A1D] transition-colors uppercase tracking-[0.2em]">
            Idi u Shop
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-px bg-[#E5E5E5] border border-[#E5E5E5]">
          {mockOrders.map((order) => {
            const s = statusMap[order.status];
            const isOpen = expanded === order.id;
            return (
              <div key={order.id} className="bg-white">
                {/* Order row */}
                <button
                  onClick={() => setExpanded(isOpen ? null : order.id)}
                  className="w-full flex items-center gap-4 p-5 md:p-6 text-left group hover:bg-[#F9F9F9] transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-1.5">
                      <span className="font-heading text-base font-bold text-[#0F0F10] tracking-tight">
                        #{order.id}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] border rounded-none ${s.color}`}>
                        {s.icon}{s.label}
                      </span>
                    </div>
                    <p className="text-xs text-[#7A7A7A] font-light">
                      {order.date} · {order.items.length} {order.items.length === 1 ? 'artikal' : 'artikla'}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span className="text-base font-bold text-[#0F0F10] hidden sm:block">{order.total}</span>
                    <ChevronRightIcon
                      className={`h-4 w-4 text-[#7A7A7A] transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
                      strokeWidth={2}
                    />
                  </div>
                </button>

                {/* Expanded items */}
                {isOpen && (
                  <div className="border-t border-[#E5E5E5] px-5 md:px-6 py-5 bg-[#F9F9F9]">
                    <div className="flex flex-col gap-3 mb-5">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-sm font-light text-[#0F0F10]">{item.name}</p>
                            <p className="text-xs text-[#7A7A7A] font-light mt-0.5">
                              Veličina: {item.size} · Kom: {item.qty}
                            </p>
                          </div>
                          <span className="text-sm font-light text-[#0F0F10] flex-shrink-0">{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5]">
                      <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#7A7A7A]">Ukupno</span>
                      <span className="text-base font-bold text-[#0F0F10]">{order.total}</span>
                    </div>
                    {order.status !== 'delivered' && (
                      <div className="mt-4">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 text-xs font-bold text-[#7A7A7A] hover:text-[#0F0F10] transition-colors uppercase tracking-[0.15em]"
                        >
                          Pitanje o narudžbi? Kontaktirajte nas →
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ProfilePanel() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
  });
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    setEditing(false);
    toast('Profil uspješno sačuvan');
  };

  return (
    <div>
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-1">Postavke</p>
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-tight">
            Moj Profil
          </h2>
        </div>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] hover:text-[#0F0F10] transition-colors border border-[#E5E5E5] hover:border-[#0F0F10] px-4 py-2.5 mt-1"
          >
            <EditIcon className="h-3.5 w-3.5" strokeWidth={2} />
            Uredi
          </button>
        )}
      </div>

      <form onSubmit={handleSave} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            { id: 'firstName', label: 'Ime', value: form.firstName, auto: 'given-name' },
            { id: 'lastName', label: 'Prezime', value: form.lastName, auto: 'family-name' },
          ].map((f) => (
            <div key={f.id} className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">{f.label}</label>
              {editing ? (
                <input
                  type="text"
                  autoComplete={f.auto}
                  value={f.value}
                  onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                  className="border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm text-[#0F0F10] font-light focus:outline-none focus:border-[#0F0F10] transition-colors"
                />
              ) : (
                <p className="text-base font-light text-[#0F0F10] px-4 py-3.5 bg-[#F9F9F9] border border-[#E5E5E5]">
                  {f.value || <span className="text-[#C0C0C0]">—</span>}
                </p>
              )}
            </div>
          ))}
        </div>

        {[
          { id: 'email', label: 'Email Adresa', value: form.email, type: 'email', auto: 'email' },
          { id: 'phone', label: 'Telefon', value: form.phone, type: 'tel', auto: 'tel' },
        ].map((f) => (
          <div key={f.id} className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">{f.label}</label>
            {editing ? (
              <input
                type={f.type}
                autoComplete={f.auto}
                value={f.value}
                onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                className="border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm text-[#0F0F10] font-light focus:outline-none focus:border-[#0F0F10] transition-colors"
              />
            ) : (
              <p className="text-base font-light text-[#0F0F10] px-4 py-3.5 bg-[#F9F9F9] border border-[#E5E5E5]">
                {f.value || <span className="text-[#C0C0C0]">—</span>}
              </p>
            )}
          </div>
        ))}

        {editing && (
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex items-center gap-2 bg-[#0F0F10] text-white px-8 py-3.5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors"
            >
              <SaveIcon className="h-4 w-4" strokeWidth={2} />
              Sačuvaj
            </button>
            <button
              type="button"
              onClick={() => { setEditing(false); setForm({ firstName: user?.firstName ?? '', lastName: user?.lastName ?? '', email: user?.email ?? '', phone: user?.phone ?? '' }); }}
              className="px-8 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-[#7A7A7A] border border-[#E5E5E5] hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors"
            >
              Odustani
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

function AddressesPanel() {
  const [adding, setAdding] = useState(false);
  const { toast } = useToast();
  const [addresses] = useState([
    { id: 1, label: 'Kućna adresa', name: 'Marko Marković', street: 'Ulica Bosanska 14', city: 'Sarajevo', zip: '71000', country: 'Bosna i Hercegovina', isDefault: true },
  ]);

  return (
    <div>
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-1">Dostava</p>
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-tight">
            Moje Adrese
          </h2>
        </div>
        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A] hover:text-[#0F0F10] border border-[#E5E5E5] hover:border-[#0F0F10] px-4 py-2.5 mt-1 transition-colors"
          >
            + Dodaj Adresu
          </button>
        )}
      </div>

      <div className="flex flex-col gap-4 mb-8">
        {addresses.map((addr) => (
          <div key={addr.id} className="border border-[#E5E5E5] p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#0F0F10]">{addr.label}</p>
                {addr.isDefault && (
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] bg-[#0F0F10] text-white px-2.5 py-1">
                    Primarna
                  </span>
                )}
              </div>
              <button className="text-xs text-[#7A7A7A] font-light hover:text-[#0F0F10] transition-colors underline underline-offset-2 flex-shrink-0">
                Uredi
              </button>
            </div>
            <div className="text-sm text-[#7A7A7A] font-light leading-relaxed">
              <p className="text-[#0F0F10] font-light mb-0.5">{addr.name}</p>
              <p>{addr.street}</p>
              <p>{addr.zip} {addr.city}</p>
              <p>{addr.country}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add address form */}
      {adding && (
        <div className="border border-[#E5E5E5] p-6 bg-[#F9F9F9]">
          <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#0F0F10] mb-6">Nova Adresa</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setAdding(false);
              toast('Adresa uspješno sačuvana');
            }}
            className="flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Ime', placeholder: 'Marko', auto: 'given-name' },
                { label: 'Prezime', placeholder: 'Marković', auto: 'family-name' },
              ].map((f) => (
                <div key={f.label} className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">{f.label}</label>
                  <input autoComplete={f.auto} placeholder={f.placeholder} className="border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none focus:border-[#0F0F10] transition-colors" />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">Ulica i Broj</label>
              <input autoComplete="street-address" placeholder="Ulica Bosanska 14" className="border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none focus:border-[#0F0F10] transition-colors" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: 'Poštanski Broj', placeholder: '71000', auto: 'postal-code' },
                { label: 'Grad', placeholder: 'Sarajevo', auto: 'address-level2' },
                { label: 'Zemlja', placeholder: 'BiH', auto: 'country-name' },
              ].map((f) => (
                <div key={f.label} className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A7A7A]">{f.label}</label>
                  <input autoComplete={f.auto} placeholder={f.placeholder} className="border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#0F0F10] font-light placeholder:text-[#C0C0C0] focus:outline-none focus:border-[#0F0F10] transition-colors" />
                </div>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="bg-[#0F0F10] text-white px-8 py-3.5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#1A1A1D] transition-colors">
                Sačuvaj Adresu
              </button>
              <button type="button" onClick={() => setAdding(false)} className="px-8 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-[#7A7A7A] border border-[#E5E5E5] hover:border-[#0F0F10] hover:text-[#0F0F10] transition-colors">
                Odustani
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

// ── Main AccountPage ────────────────────────────────────────

export function AccountPage() {
  usePageMeta('Moj Nalog', 'Upravljajte svojim KELI JEANS nalogom — narudžbe, profil i adrese.');

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('orders');

  if (!user) return <Navigate to="/login" replace />;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'orders',    label: 'Narudžbe',  icon: <PackageIcon className="h-4 w-4" strokeWidth={1.5} /> },
    { id: 'profile',   label: 'Profil',    icon: <UserIcon className="h-4 w-4" strokeWidth={1.5} /> },
    { id: 'addresses', label: 'Adrese',    icon: <MapPinIcon className="h-4 w-4" strokeWidth={1.5} /> },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="hidden md:block max-w-[1400px] mx-auto px-6 md:px-12 pt-6">
        <Breadcrumbs items={[{ label: 'Moj Nalog' }]} />
      </div>

      {/* ── PAGE HEADER ── */}
      <section className="border-b border-[#E5E5E5] py-12 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7A7A7A] mb-3">
            Moj Nalog
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold uppercase tracking-tighter text-[#0F0F10] leading-[0.88]">
            Zdravo, {user.firstName}.
          </h1>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="flex-1 py-12 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

            {/* ── Sidebar ── */}
            <aside className="lg:col-span-3">

              {/* User info card */}
              <div className="bg-[#F5F5F5] border border-[#E5E5E5] p-5 mb-6">
                <div className="w-12 h-12 bg-[#0F0F10] flex items-center justify-center mb-4">
                  <span className="font-heading text-base font-bold text-white uppercase tracking-widest">
                    {user.firstName[0]}{user.lastName[0]}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#0F0F10] mb-0.5">{user.firstName} {user.lastName}</p>
                <p className="text-xs text-[#7A7A7A] font-light truncate">{user.email}</p>
              </div>

              {/* Navigation */}
              <nav className="flex flex-col border-t border-[#E5E5E5]">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-3 py-4 border-b border-[#E5E5E5] text-left transition-colors group ${activeTab === item.id ? 'text-[#0F0F10]' : 'text-[#7A7A7A] hover:text-[#0F0F10]'}`}
                  >
                    <span className={`transition-colors ${activeTab === item.id ? 'text-[#0F0F10]' : 'text-[#7A7A7A] group-hover:text-[#0F0F10]'}`}>
                      {item.icon}
                    </span>
                    <span className={`text-sm font-bold uppercase tracking-[0.1em] flex-1 ${activeTab === item.id ? '' : 'font-light'}`}>
                      {item.label}
                    </span>
                    {activeTab === item.id && (
                      <div className="w-1 h-4 bg-[#0F0F10]" />
                    )}
                  </button>
                ))}

                {/* Wishlist shortcut */}
                <Link
                  to="/wishlist"
                  className="flex items-center gap-3 py-4 border-b border-[#E5E5E5] text-[#7A7A7A] hover:text-[#0F0F10] transition-colors group"
                >
                  <HeartIcon className="h-4 w-4 text-[#7A7A7A] group-hover:text-[#0F0F10] transition-colors" strokeWidth={1.5} />
                  <span className="text-sm font-light uppercase tracking-[0.1em] flex-1">Lista Želja</span>
                  <ChevronRightIcon className="h-3.5 w-3.5 text-[#7A7A7A]" strokeWidth={2} />
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 py-4 text-[#7A7A7A] hover:text-[#D90429] transition-colors group mt-2"
                >
                  <LogOutIcon className="h-4 w-4 text-[#7A7A7A] group-hover:text-[#D90429] transition-colors" strokeWidth={1.5} />
                  <span className="text-sm font-light uppercase tracking-[0.1em]">Odjava</span>
                </button>
              </nav>
            </aside>

            {/* ── Panel content ── */}
            <main id="main-content" className="lg:col-span-9">
              {activeTab === 'orders'    && <OrdersPanel />}
              {activeTab === 'profile'   && <ProfilePanel />}
              {activeTab === 'addresses' && <AddressesPanel />}
            </main>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
