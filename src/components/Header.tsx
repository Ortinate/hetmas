import { useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyProfile';
import { buildWhatsAppUrl } from '../lib/inquiryTransport';
import { AppLink, navigate, type PageKey } from '../lib/router';
import { HetmasMark } from './HetmasMark';

interface NavItem {
  key: 'home' | 'services' | 'hseq' | 'about' | 'contact';
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'services', label: 'Services', to: '/services' },
  { key: 'hseq', label: 'HSEQ', to: '/hseq' },
  { key: 'about', label: 'About', to: '/about' },
  { key: 'contact', label: 'Contact', to: '/contact' },
];

export interface HeaderProps {
  currentPage: PageKey;
  menuOpen: boolean;
  onOpenMenu: () => void;
  onCloseMenu: () => void;
}

function isNavActive(itemKey: NavItem['key'], currentPage: PageKey): boolean {
  if (itemKey === 'services' && currentPage === 'service-detail') {
    return true;
  }
  return itemKey === currentPage;
}

export function Header({ currentPage, menuOpen, onOpenMenu, onCloseMenu }: HeaderProps) {
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);

  const handleDismissMenu = () => {
    restoreFocusRef.current = true;
    onCloseMenu();
  };

  const handleNavigateFromDrawer = () => {
    restoreFocusRef.current = false;
    onCloseMenu();
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Hetmas Company Limited, I would like to request information about your services.'
  );

  useEffect(() => {
    if (menuOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape' || e.keyCode === 27) {
          restoreFocusRef.current = true;
          onCloseMenu();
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

      const onResize = () => {
        if (window.innerWidth >= 1024) {
          restoreFocusRef.current = false;
          onCloseMenu();
        }
      };

      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('resize', onResize);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', onResize);
      };
    }

    if (restoreFocusRef.current) {
      restoreFocusRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [menuOpen, onCloseMenu]);

  return (
    <>
      <header className="sticky top-0 z-30 hetmas-header-glass border-b border-[#EBEBE8]">
        <div className="hetmas-header-safe max-w-7xl mx-auto flex items-center justify-between pb-4 min-h-[72px]">
          <AppLink
            to="/"
            aria-label="Hetmas Company Limited home"
            className="min-h-[44px] inline-flex items-center rounded-md py-1 pr-2 -my-1 shrink-0"
          >
            <HetmasMark variant="dark" />
          </AppLink>

          <div className="flex items-center">
            <nav aria-label="Primary" className="hidden lg:flex items-center mr-6">
              {NAV_ITEMS.map((item, idx) => {
                const active = isNavActive(item.key, currentPage);
                return (
                  <AppLink
                    key={item.key}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`min-h-[44px] inline-flex items-center px-3 py-2 text-sm transition-colors rounded-md ${
                      idx < NAV_ITEMS.length - 1 ? 'mr-1' : ''
                    } ${
                      active
                        ? 'text-[#111315] font-semibold'
                        : 'text-[#525866] hover:text-[#111315] font-medium'
                    }`}
                  >
                    {item.label}
                  </AppLink>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hidden sm:inline-flex min-h-[44px] pressable items-center px-5 py-2.5 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium whitespace-nowrap"
            >
              Get in touch
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={onOpenMenu}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="hetmas-mobile-drawer"
              className="lg:hidden ml-3 min-h-[44px] pressable inline-flex items-center px-4 py-2 rounded-full border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315] text-sm font-medium"
            >
              <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="ml-2">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed top-0 right-0 bottom-0 left-0 z-50 lg:hidden flex justify-end">
          <div
            className="hetmas-drawer-backdrop fixed top-0 right-0 bottom-0 left-0"
            onClick={handleDismissMenu}
            aria-hidden="true"
          />
          <aside
            id="hetmas-mobile-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="hetmas-drawer-panel hetmas-drawer-top-safe relative z-10 w-full max-w-sm h-full border-l border-[#EBEBE8] flex flex-col justify-between pl-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#EBEBE8]">
                <HetmasMark variant="dark" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleDismissMenu}
                  aria-label="Close navigation menu"
                  className="min-w-[44px] min-h-[44px] pressable flex items-center justify-center rounded-full border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item.key, currentPage);
                  return (
                    <AppLink
                      key={item.key}
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      onClick={handleNavigateFromDrawer}
                      className={`min-h-[52px] flex items-center py-3 border-b border-[#EBEBE8] text-[20px] tracking-[-0.02em] transition-colors ${
                        active
                          ? 'text-[#111315] font-semibold'
                          : 'text-[#525866] hover:text-[#111315] font-medium'
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  );
                })}
              </nav>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    handleNavigateFromDrawer();
                    navigate('/contact');
                  }}
                  className="w-full min-h-[48px] pressable inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium"
                >
                  Get in touch
                </button>
              </div>
            </div>

            <div className="hetmas-drawer-bottom-safe pt-6 mt-8 border-t border-[#EBEBE8] space-y-1 text-sm text-[#525866]">
              <a
                href={COMPANY_INFO.phoneHref}
                className="min-h-[44px] flex items-center hover:text-[#111315] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#525866] mr-2.5 shrink-0" aria-hidden="true" />
                <span className="font-mono-num">{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="min-h-[44px] flex items-center hover:text-[#111315] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#525866] mr-2.5 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavigateFromDrawer}
                className="min-h-[44px] flex items-center text-[#1B4965] font-medium hover:underline underline-offset-4"
              >
                <span>WhatsApp Business</span>
                <ArrowUpRight className="w-4 h-4 ml-1 shrink-0" aria-hidden="true" />
              </a>
              <div className="flex items-start pt-2 text-xs text-[#525866]">
                <MapPin className="w-3.5 h-3.5 text-[#525866] mr-2 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.headOffice}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
