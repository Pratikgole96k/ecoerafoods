import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { COMPANY, NAV_LINKS } from '../data/company';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const useSolidHeader = scrolled || !isHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useSolidHeader
          ? 'border-b border-[#DCE7D8]/90 bg-[#FFFFFF]/98 py-3 shadow-[0_6px_24px_-14px_rgba(23,61,43,0.16)]'
          : 'bg-gradient-to-b from-[#102B1E]/80 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          aria-label="ECOERA ENTERPRISES Home"
          className="shrink-0 focus-visible:rounded-lg"
        >
          <BrandLogo variant={useSolidHeader ? 'dark' : 'light'} />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors ${
                  useSolidHeader
                    ? isActive
                      ? 'text-[#173D2B]'
                      : 'text-[#252A27]/80 hover:text-[#173D2B]'
                    : isActive
                      ? 'text-[#DEC38A]'
                      : 'text-[#F7F5ED]/90 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-[#C6A15B]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-3 xl:flex">
          <Link
            to="/contact#enquiry-form"
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
              useSolidHeader
                ? 'bg-[#173D2B] text-[#FFFFFF] shadow-sm hover:bg-[#102B1E]'
                : 'bg-[#C6A15B] text-[#173D2B] hover:bg-[#DEC38A]'
            }`}
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link
            to="/contact#enquiry-form"
            className={`hidden items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold sm:inline-flex ${
              useSolidHeader
                ? 'bg-[#173D2B] text-white'
                : 'bg-[#C6A15B] text-[#173D2B]'
            }`}
          >
            Get a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              useSolidHeader
                ? 'border-[#DCE7D8] bg-[#F7F5ED] text-[#173D2B] hover:bg-[#DCE7D8]'
                : 'border-white/25 bg-[#173D2B]/40 text-white hover:bg-[#173D2B]/70'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 top-0 z-40 bg-[#102B1E]/60 xl:hidden"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-[85%] max-w-sm flex-col bg-[#F7F5ED] shadow-2xl xl:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-[#DCE7D8] px-6 py-5">
                <BrandLogo variant="dark" />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE7D8] bg-white text-[#173D2B]"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-6">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.path}>
                      <NavLink
                        to={link.path}
                        end={link.path === '/'}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-[#173D2B] text-white'
                              : 'text-[#252A27] hover:bg-[#DCE7D8]/60'
                          }`
                        }
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 px-2">
                  <Link
                    to="/contact#enquiry-form"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C6A15B] px-5 py-3.5 text-sm font-semibold text-[#173D2B] shadow-sm transition-colors hover:bg-[#DEC38A]"
                  >
                    <span>Get a Quote</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </nav>

              <div className="space-y-2.5 border-t border-[#DCE7D8] bg-[#FFFFFF] px-6 py-5 text-sm text-[#5A635D]">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-2.5 font-medium text-[#173D2B] hover:text-[#47784D]"
                >
                  <Phone className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-2.5 break-all hover:text-[#173D2B]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
