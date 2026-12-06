import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Bell, Check, Menu, Sparkles, X } from 'lucide-react';
import { ConstructionScene } from './components/ConstructionScene';

const NAV_ITEMS = [
  { label: 'Overview', info: 'Hetmas is currently in active development.' },
  { label: 'Roadmap', info: 'Core platform & interactive experience launching soon.' },
  { label: 'Updates', info: 'Sign up below to get notified as soon as we go live.' },
  { label: 'Contact', info: 'Questions? Reach out once our launch doors open.' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scaleY, setScaleY] = useState(1);
  const [notifyMode, setNotifyMode] = useState<'idle' | 'input' | 'submitted'>('idle');
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const updateScale = () => {
      if (textRef.current && textRef.current.offsetHeight > 0) {
        setScaleY(window.innerHeight / textRef.current.offsetHeight);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateScale);
    }

    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (notifyMode === 'input') {
      emailInputRef.current?.focus();
    }
  }, [notifyMode]);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const handleNavClick = (info: string) => {
    setMenuOpen(false);
    setStatusMessage(info);
  };

  const handleNotifySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNotifyMode('submitted');
    setEmail('');
  };

  return (
    <div
      className="relative w-full h-screen overflow-hidden flex flex-col select-none"
      style={{
        background: 'linear-gradient(180deg, #FF8233 0%, #FDAC55 100%)',
      }}
    >
      {/* Background Stretched "SOON" + Oval Effect */}
      <div
        className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
        style={{
          opacity: 0.8,
          maskImage: 'linear-gradient(to bottom, black 40%, transparent 95%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 95%)',
        }}
      >
        <div className="relative flex items-center justify-center w-full h-full">
          <span
            ref={textRef}
            aria-hidden="true"
            className="text-white font-black leading-none tracking-tighter whitespace-nowrap"
            style={{
              fontSize: 'clamp(170px, 38vw, 680px)',
              transform: `scale(1.15, ${scaleY * 1.4})`,
              transformOrigin: 'center',
            }}
          >
            SOON
          </span>

          <div
            aria-hidden="true"
            className="absolute rounded-full bg-white h-[22vh] sm:h-[26vh] md:h-[50vh]"
            style={{
              width: 'clamp(120px, 20vw, 400px)',
              transform: `scaleY(${scaleY})`,
              transformOrigin: 'center',
            }}
          />
        </div>
      </div>

      {/* Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 sm:py-5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setStatusMessage('Hetmas — Crafting something new.');
          }}
          className="inline-flex items-center gap-2 focus:outline-none"
        >
          <span className="grid grid-cols-2 gap-0.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full" />
          </span>
          <span className="text-white font-bold text-lg sm:text-xl ml-1 tracking-tight">
            Hetmas
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.info)}
                className="px-4 py-1.5 text-sm font-medium rounded-full bg-white text-[#F16524] hover:opacity-90 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-white bg-[#F16524] hover:opacity-90 transition-colors"
          >
            <Menu className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">Menu</span>
          </button>
        </div>
      </header>

      {/* Subtle floating status toast when nav pills are clicked */}
      {statusMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 px-5 py-2.5 rounded-full bg-white/95 text-[#F16524] text-sm font-medium shadow-lg backdrop-blur-md flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Center Interactive 3D Under-Construction Stage */}
      <main
        className="absolute inset-0 z-10 flex items-center justify-center"
        style={{ marginTop: 'calc(-6vh - 40px)' }}
      >
        <div className="w-[100vw] h-[76vh] sm:w-[74vw] sm:h-[72vh] md:w-[64vw] md:h-[78vh]">
          <ConstructionScene />
        </div>
      </main>

      {/* Bottom Content */}
      <footer className="relative z-30 mt-auto pb-8 sm:pb-14 flex flex-col items-center text-center px-4 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs sm:text-sm font-medium mb-3">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>Under Construction · Drag 3D Scene</span>
        </div>

        <h1 className="text-white text-lg sm:text-xl md:text-2xl font-medium mb-3 sm:mb-4 drop-shadow-sm">
          We&apos;re building something awesome!
        </h1>

        <div className="pointer-events-auto">
          {notifyMode === 'idle' && (
            <button
              type="button"
              onClick={() => setNotifyMode('input')}
              className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-full text-white font-semibold text-sm sm:text-base bg-[#F16524] hover:scale-105 hover:shadow-lg transition-all"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Notify Me at Launch</span>
            </button>
          )}

          {notifyMode === 'input' && (
            <form
              onSubmit={handleNotifySubmit}
              className="flex items-center gap-1.5 p-1.5 pl-4 rounded-full bg-white shadow-xl max-w-[92vw] sm:w-[380px]"
            >
              <input
                ref={emailInputRef}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                className="flex-1 min-w-0 bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none select-text"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#F16524] text-white text-sm font-semibold hover:opacity-95 transition-opacity shrink-0"
              >
                Notify Me
              </button>
            </form>
          )}

          {notifyMode === 'submitted' && (
            <div className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-full bg-white text-[#F16524] font-semibold text-sm sm:text-base shadow-lg">
              <Check className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>You&apos;re on the launch list!</span>
            </div>
          )}
        </div>
      </footer>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Slide-in Panel */}
        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 h-full w-full sm:w-[380px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            background: 'linear-gradient(135deg, #FF6B1A 0%, #FF9642 100%)',
          }}
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between px-6 py-5">
            <div className="inline-flex items-center gap-2">
              <span className="grid grid-cols-2 gap-0.5" aria-hidden="true">
                <span className="w-3 h-3 bg-white rounded-full" />
                <span className="w-3 h-3 bg-white rounded-full" />
                <span className="w-3 h-3 bg-white rounded-full" />
                <span className="w-3 h-3 bg-white rounded-full" />
              </span>
              <span className="text-white font-bold text-xl ml-1 tracking-tight">
                Hetmas
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Staggered Menu Items */}
          <nav className="flex flex-col gap-3 px-6 pt-4">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.info)}
                style={{
                  transitionDelay: menuOpen ? `${150 + i * 60}ms` : '0ms',
                }}
                className={`w-full text-left px-6 py-4 text-lg font-semibold text-white rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 ${
                  menuOpen
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Bottom CTA */}
          <div
            style={{
              transitionDelay: menuOpen ? '450ms' : '0ms',
            }}
            className={`absolute bottom-0 left-0 right-0 p-6 transition-all duration-300 ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setNotifyMode('input');
              }}
              className="w-full py-4 rounded-full bg-white font-semibold text-base text-[#F16524] hover:scale-[1.02] transition-transform inline-flex items-center justify-center gap-2 shadow-md"
            >
              <Bell className="w-5 h-5" />
              <span>Notify Me at Launch</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
