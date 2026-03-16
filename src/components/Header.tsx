import { useState, useRef, useCallback, useEffect } from 'react';
import {
  SearchIcon,
  UserIcon,
  HeartIcon,
  ShoppingBagIcon,
  MenuIcon,
  XIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { handleLogoError, handleImageError } from '../utils/imageFallback';
import { unsplashSrcSet } from '../utils/responsiveImage';

const MEGA_MENU_WIDTHS = [240, 480, 600];

const navLinks = [
  { name: 'Novo', href: '/shop/novo' },
  {
    name: 'Farmerke',
    href: '/shop/farmerke',
    megaMenu: {
      categories: [
        { title: 'Krojevi', links: ['Slim Fit', 'Regular Fit', 'Opušteni Kroj', 'Široki Kroj (Baggy)'] },
        { title: 'Pranje', links: ['Svijetli Teksas', 'Srednje Plavi', 'Tamni Teksas', 'Crni Teksas'] }
      ],
      featuredImage: 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=600&q=80',
      featuredText: 'Nova Kolekcija Teksasa'
    }
  },
  {
    name: 'Majice',
    href: '/shop/majice',
    megaMenu: {
      categories: [
        { title: 'Tip', links: ['Kratki Rukav', 'Dugi Rukav', 'Polo Majice', 'Dukserice'] },
        { title: 'Kolekcije', links: ['Premium Pamuk', 'Basic', 'Grafički Print'] }
      ],
      featuredImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      featuredText: 'Premium Basics'
    }
  },
  { name: 'Pantole', href: '/shop/pantole' },
  { name: 'Dodaci', href: '/shop/dodaci' },
  { name: 'Sniženje', href: '/shop/snizenje', isAccent: true }
];

export function Header() {
  const { user } = useAuth();
  const { itemCount, openDrawer } = useCart();
  const { itemCount: wishlistCount } = useWishlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  const hasMegaMenu = activeMenu && navLinks.find(l => l.name === activeMenu)?.megaMenu;

  // Close mobile menu on Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isMobileMenuOpen]);

  /** Desktop: ArrowLeft/Right between nav items, ArrowDown opens mega menu, Escape closes */
  const handleNavKeyDown = useCallback((e: React.KeyboardEvent, index: number) => {
    const link = navLinks[index];

    switch (e.key) {
      case 'ArrowRight': {
        e.preventDefault();
        const next = (index + 1) % navLinks.length;
        navRefs.current[next]?.focus();
        break;
      }
      case 'ArrowLeft': {
        e.preventDefault();
        const prev = (index - 1 + navLinks.length) % navLinks.length;
        navRefs.current[prev]?.focus();
        break;
      }
      case 'ArrowDown': {
        if (link.megaMenu) {
          e.preventDefault();
          setActiveMenu(link.name);
          requestAnimationFrame(() => {
            const firstLink = megaMenuRef.current?.querySelector<HTMLElement>('a');
            firstLink?.focus();
          });
        }
        break;
      }
      case 'Escape': {
        setActiveMenu(null);
        break;
      }
    }
  }, []);

  /** Desktop: ArrowUp/Down inside mega menu, Escape/ArrowLeft/Right returns to nav */
  const handleMegaMenuKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!megaMenuRef.current) return;

    const links = Array.from(megaMenuRef.current.querySelectorAll<HTMLElement>('a'));
    const currentIndex = links.indexOf(document.activeElement as HTMLElement);

    switch (e.key) {
      case 'ArrowDown': {
        e.preventDefault();
        const next = currentIndex + 1 < links.length ? currentIndex + 1 : 0;
        links[next]?.focus();
        break;
      }
      case 'ArrowUp': {
        e.preventDefault();
        if (currentIndex <= 0) {
          const triggerIndex = navLinks.findIndex(l => l.name === activeMenu);
          navRefs.current[triggerIndex]?.focus();
          setActiveMenu(null);
        } else {
          links[currentIndex - 1]?.focus();
        }
        break;
      }
      case 'ArrowRight': {
        e.preventDefault();
        const triggerIdx = navLinks.findIndex(l => l.name === activeMenu);
        const next = (triggerIdx + 1) % navLinks.length;
        setActiveMenu(null);
        navRefs.current[next]?.focus();
        break;
      }
      case 'ArrowLeft': {
        e.preventDefault();
        const triggerIdx = navLinks.findIndex(l => l.name === activeMenu);
        const prev = (triggerIdx - 1 + navLinks.length) % navLinks.length;
        setActiveMenu(null);
        navRefs.current[prev]?.focus();
        break;
      }
      case 'Escape': {
        const triggerIndex = navLinks.findIndex(l => l.name === activeMenu);
        navRefs.current[triggerIndex]?.focus();
        setActiveMenu(null);
        break;
      }
    }
  }, [activeMenu]);

  return (
    <header
      className="sticky top-0 z-50 bg-white border-b border-[#E5E5E5]"
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
        <div className="flex justify-between items-center h-16 md:h-[72px]">

          {/* Mobile: Hamburger */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              className="text-[#0F0F10] p-1 -ml-1 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Zatvori meni' : 'Otvori meni'}
            >
              {isMobileMenuOpen
                ? <XIcon className="h-5 w-5" strokeWidth={1.5} />
                : <MenuIcon className="h-5 w-5" strokeWidth={1.5} />
              }
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
            <Link to="/" aria-label="KELI JEANS – Početna" className="flex items-center">
              <img
                src="/assets/kelilogo.png"
                alt="KELI JEANS"
                onError={handleLogoError}
                className="h-8 md:h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center justify-center flex-1 h-full gap-8 lg:gap-10"
            role="menubar"
            aria-label="Glavna navigacija"
          >
            {navLinks.map((link, index) => (
              <div
                key={link.name}
                className="h-full flex items-center relative"
                onMouseEnter={() => setActiveMenu(link.name)}
              >
                <Link
                  ref={(el) => { navRefs.current[index] = el; }}
                  to={link.href}
                  role="menuitem"
                  aria-haspopup={link.megaMenu ? 'true' : undefined}
                  aria-expanded={link.megaMenu && activeMenu === link.name ? true : undefined}
                  onKeyDown={(e) => handleNavKeyDown(e, index)}
                  className={`text-[13px] font-semibold uppercase tracking-widest transition-colors ${
                    link.isAccent
                      ? 'text-[#D90429] hover:text-[#b30322]'
                      : activeMenu === link.name
                        ? 'text-[#7A7A7A]'
                        : 'text-[#0F0F10] hover:text-[#7A7A7A]'
                  }`}
                >
                  {link.name}
                </Link>
                {/* Animated underline indicator */}
                {!link.isAccent && (
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#0F0F10] transition-transform duration-200 origin-center ${activeMenu === link.name ? 'scale-x-100' : 'scale-x-0'
                      }`}
                  />
                )}
              </div>
            ))}
          </nav>

          {/* Right Icons — Desktop */}
          <div className="hidden md:flex items-center gap-0.5 flex-shrink-0">
            <Link
              to="/search"
              className="text-[#0F0F10] hover:text-[#7A7A7A] transition-colors duration-200 p-2.5"
              aria-label="Pretraga"
            >
              <SearchIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
            <Link
              to={user ? '/account' : '/login'}
              className="text-[#0F0F10] hover:text-[#7A7A7A] transition-colors duration-200 p-2.5 relative"
              aria-label="Nalog"
            >
              <UserIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {user && (
                <span className="absolute top-1.5 right-1 w-2 h-2 rounded-full bg-[#0F0F10] border-2 border-white" />
              )}
            </Link>
            <Link
              to="/wishlist"
              className="text-[#0F0F10] hover:text-[#7A7A7A] transition-colors duration-200 p-2.5 relative"
              aria-label="Lista želja"
            >
              <HeartIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1 text-[8px] font-bold bg-[#D90429] text-white rounded-full w-3.5 h-3.5 flex items-center justify-center leading-none">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              className="text-[#0F0F10] hover:text-[#7A7A7A] transition-colors duration-200 p-2.5 relative"
              aria-label="Korpa"
            >
              <ShoppingBagIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {itemCount > 0 && (
                <span className="absolute top-1.5 right-1 text-[8px] font-bold bg-[#D90429] text-white rounded-full w-3.5 h-3.5 flex items-center justify-center leading-none">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile: Cart icon */}
          <div className="flex items-center md:hidden">
            <button type="button" onClick={openDrawer} className="text-[#0F0F10] p-1 relative" aria-label="Korpa">
              <ShoppingBagIcon className="h-5 w-5" strokeWidth={1.5} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 text-[8px] font-bold bg-[#D90429] text-white rounded-full w-3.5 h-3.5 flex items-center justify-center leading-none">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mega Menu */}
      <div
        ref={megaMenuRef}
        role="menu"
        aria-label={activeMenu ? `${activeMenu} podmeni` : undefined}
        aria-hidden={!hasMegaMenu}
        onKeyDown={handleMegaMenuKeyDown}
        className={`hidden md:block absolute top-full left-0 w-full bg-white border-b border-[#E5E5E5] transition-all duration-300 ease-out origin-top overflow-hidden ${hasMegaMenu
            ? 'opacity-100 max-h-[380px] shadow-[0_12px_48px_rgba(0,0,0,0.08)]'
            : 'opacity-0 max-h-0'
          }`}
      >
        {(() => {
          const activeLink = navLinks.find(l => l.name === activeMenu);
          const mega = activeLink?.megaMenu;
          if (!mega) return null;
          return (
            <div className="max-w-[1400px] mx-auto px-12 py-12 flex gap-20">
              {mega.categories.map((cat, idx) => (
                <div key={idx} className="flex flex-col min-w-[180px]">
                  <h4 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-[#0F0F10] mb-6">
                    {cat.title}
                  </h4>
                  <ul role="group" className="space-y-3.5">
                    {cat.links.map(sublink => (
                      <li key={sublink}>
                        <Link
                          to={activeLink.href}
                          role="menuitem"
                          onClick={() => setActiveMenu(null)}
                          className="text-sm text-[#7A7A7A] font-light tracking-wide hover:text-[#0F0F10] transition-colors"
                        >
                          {sublink}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Featured editorial image */}
              <Link
                to={activeLink.href}
                onClick={() => setActiveMenu(null)}
                className="ml-auto w-[240px] group relative overflow-hidden bg-[#F5F5F5] flex-shrink-0 block"
              >
                <img
                  src={mega.featuredImage}
                  srcSet={unsplashSrcSet(mega.featuredImage, MEGA_MENU_WIDTHS)}
                  sizes="240px"
                  alt={mega.featuredText}
                  onError={handleImageError}
                  className="w-full h-full object-cover transition-transform duration-[2500ms] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-end justify-start p-6">
                  <span className="text-white text-xs font-bold uppercase tracking-[0.2em] relative z-10 border-b border-white/50 pb-0.5">
                    {mega.featuredText}
                  </span>
                </div>
              </Link>
            </div>
          );
        })()}
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#E5E5E5] absolute w-full left-0 shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
          <nav className="px-6" role="menu" aria-label="Mobilna navigacija">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                role="menuitem"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-5 text-[15px] font-semibold uppercase tracking-widest border-b border-[#E5E5E5] ${link.isAccent ? 'text-[#D90429]' : 'text-[#0F0F10]'}`}
              >
                {link.name}
                <span className="text-[#C0C0C0] text-sm">→</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-6 px-6 py-6">
            <Link
              to="/search"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[#7A7A7A] hover:text-[#0F0F10] transition-colors"
              aria-label="Pretraga"
            >
              <SearchIcon className="h-5 w-5" strokeWidth={1.5} />
            </Link>
            <Link
              to={user ? '/account' : '/login'}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[#7A7A7A] hover:text-[#0F0F10] transition-colors relative"
              aria-label="Nalog"
            >
              <UserIcon className="h-5 w-5" strokeWidth={1.5} />
              {user && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#0F0F10] border-2 border-white" />
              )}
            </Link>
            <Link
              to="/wishlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[#7A7A7A] hover:text-[#0F0F10] transition-colors"
              aria-label="Lista želja"
            >
              <HeartIcon className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
