import { useEffect, useRef } from 'react';
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyProfile';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'industries', label: 'Industries', href: '#industries' },
  { id: 'hseq', label: 'HSEQ & Delivery', href: '#hseq' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface HeaderProps {
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
  onRequestQuote: () => void;
}

export function Header({ menuOpen, onMenuOpenChange, onRequestQuote }: HeaderProps) {
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onMenuOpenChange(false);
          return;
        }
        if (e.key === 'Tab' && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [menuOpen, onMenuOpenChange]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0D1C2E]/90 backdrop-blur-md">
        <div className="hetmas-header-safe max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-12 pb-4">
          <a
            href="#top"
            className="inline-flex items-baseline rounded-md focus:outline focus:outline-2 focus:outline-offset-4"
          >
            <span className="font-display text-white font-extrabold text-[22px] tracking-[0.04em] uppercase">
              {COMPANY_INFO.shortName}
            </span>
            <span className="hidden sm:inline ml-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#A9C4DF]">
              Company Limited
            </span>
          </a>

          <div className="flex items-center">
            <nav aria-label="Primary" className="hidden lg:flex items-center mr-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#D6E6F5] hover:text-white hover:bg-white/10 transition-colors focus:outline focus:outline-2 focus:outline-offset-2"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onRequestQuote}
              className="hidden sm:inline-flex min-h-[44px] pressable hover-lift items-center px-4 py-2 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0E1D30] text-sm font-bold shadow-[0_10px_24px_-8px_rgba(6,13,22,0.55)] focus:outline focus:outline-2 focus:outline-offset-2"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4 stroke-[2.25] ml-1.5" aria-hidden="true" />
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => onMenuOpenChange(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="lg:hidden ml-2.5 min-h-[44px] pressable inline-flex items-center px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-semibold focus:outline focus:outline-2 focus:outline-offset-2"
            >
              <Menu className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
              <span className="ml-2">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="hetmas-drawer-backdrop fixed inset-0"
            onClick={() => onMenuOpenChange(false)}
            aria-hidden="true"
          />
          <aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="hetmas-drawer-panel hetmas-drawer-top-safe relative z-10 w-full max-w-xs h-full border-l border-white/15 flex flex-col justify-between px-6 pb-6 overflow-y-auto overscroll-contain"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <span className="font-display text-white font-extrabold text-lg tracking-[0.04em] uppercase">
                  {COMPANY_INFO.shortName}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => onMenuOpenChange(false)}
                  aria-label="Close navigation menu"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white focus:outline focus:outline-2"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6 flex flex-col space-y-1.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => onMenuOpenChange(false)}
                    className="min-h-[44px] flex items-center px-4 py-2.5 rounded-lg text-base font-medium text-[#DCEAF7] hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  onMenuOpenChange(false);
                  onRequestQuote();
                }}
                className="mt-6 w-full pressable inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0E1D30] text-sm font-bold"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 stroke-[2.25] ml-2" aria-hidden="true" />
              </button>
            </div>

            <div className="hetmas-drawer-bottom-safe pt-6 mt-6 border-t border-white/10 space-y-1 text-sm text-[#A9C4DF]">
              <a
                href={COMPANY_INFO.phoneHref}
                className="min-h-[44px] flex items-center hover:text-[#F4B41A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F4B41A] mr-2.5 shrink-0" aria-hidden="true" />
                <span className="font-mono-num">{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="min-h-[44px] flex items-center hover:text-[#F4B41A] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#F4B41A] mr-2.5 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start">
                <MapPin className="w-4 h-4 text-[#F4B41A] mr-2.5 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.headOffice}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
