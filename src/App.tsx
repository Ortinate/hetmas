import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  HardHat,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';

interface Milestone {
  id: string;
  title: string;
  state: 'done' | 'active' | 'upcoming';
  stateLabel: string;
  detail: string;
}

const MILESTONES: Milestone[] = [
  {
    id: 'plan',
    title: 'Site Plan & Structure',
    state: 'done',
    stateLabel: 'Done',
    detail: 'Company profile, page architecture, and navigation finalized.',
  },
  {
    id: 'design',
    title: 'Brand & UI Design',
    state: 'active',
    stateLabel: 'In progress',
    detail: 'Crafting the engineering visual system and responsive page layouts.',
  },
  {
    id: 'pages',
    title: 'Service & Project Pages',
    state: 'upcoming',
    stateLabel: 'Up next',
    detail: 'Building engineering, SMPP, oil & gas, HSEQ, and logistics pages.',
  },
  {
    id: 'launch',
    title: 'Testing & Launch',
    state: 'upcoming',
    stateLabel: 'Up next',
    detail: 'Final cross-device checks and going live at www.hetmas.com.',
  },
];

const NAV_ACTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'progress', label: 'Build Progress' },
  { id: 'notify', label: 'Get Notified' },
] as const;

type NavActionId = (typeof NAV_ACTIONS)[number]['id'];

function safeScrollToTop() {
  try {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch {
    window.scrollTo(0, 0);
  }
}

function safeScrollIntoView(el: HTMLElement | null) {
  if (!el) return;
  try {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } catch {
    el.scrollIntoView(true);
  }
}

function legacyCopyText(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('design');
  const [highlightProgress, setHighlightProgress] = useState(false);

  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const emailInputRef = useRef<HTMLInputElement>(null);
  const progressPanelRef = useRef<HTMLElement>(null);

  const activeMilestone =
    MILESTONES.find((m) => m.id === activeMilestoneId) || MILESTONES[1];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Escape' || e.keyCode === 27) && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!highlightProgress) return;
    const timer = window.setTimeout(() => setHighlightProgress(false), 900);
    return () => window.clearTimeout(timer);
  }, [highlightProgress]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleNavAction = (id: NavActionId) => {
    setMenuOpen(false);
    if (id === 'notify') {
      if (formState === 'submitted') {
        setFormState('idle');
      }
      window.setTimeout(() => {
        if (emailInputRef.current) emailInputRef.current.focus();
      }, 60);
      return;
    }
    if (id === 'progress') {
      setHighlightProgress(true);
      safeScrollIntoView(progressPanelRef.current);
      return;
    }
    safeScrollToTop();
  };

  const handleNotifySubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setFormError('Enter a valid email address so we can send your launch notice.');
      if (emailInputRef.current) emailInputRef.current.focus();
      return;
    }

    setFormError(null);
    setFormState('submitting');

    window.setTimeout(() => {
      setSubmittedEmail(cleaned);
      setEmail('');
      setFormState('submitted');
    }, 300);
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(url)
        .then(() => setCopied(true))
        .catch(() => {
          if (legacyCopyText(url)) setCopied(true);
        });
      return;
    }
    if (legacyCopyText(url)) setCopied(true);
  };

  return (
    <div className="hetmas-blueprint-canvas hetmas-shell relative w-full flex flex-col">
      {/* Architectural Blueprint Drafting Grid */}
      <div
        aria-hidden="true"
        className="hetmas-blueprint-grid pointer-events-none absolute top-0 right-0 bottom-0 left-0"
      />

      {/* Subtle architectural background wordmark */}
      <div
        aria-hidden="true"
        className="hetmas-watermark-mask pointer-events-none select-none absolute top-0 right-0 bottom-0 left-0 flex items-center justify-center overflow-hidden"
      >
        <span className="hetmas-watermark-text font-display font-extrabold tracking-[-0.04em] leading-none whitespace-nowrap">
          HETMAS
        </span>
      </div>

      {/* Navigation Bar */}
      <header className="hetmas-header-safe relative z-20 flex items-center justify-between px-5 sm:px-8 md:px-12 pb-5 border-b border-white/10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavAction('overview');
          }}
          className="inline-flex items-baseline rounded-md focus:outline focus:outline-2 focus:outline-offset-4"
        >
          <span className="font-display text-white font-extrabold text-[22px] tracking-[0.04em] uppercase">
            Hetmas
          </span>
          <span className="hidden sm:inline ml-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#A9C4DF]">
            Company Limited
          </span>
        </a>

        <div className="flex items-center">
          <nav aria-label="Primary" className="hidden md:flex items-center mr-2">
            {NAV_ACTIONS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavAction(item.id)}
                className={`pressable px-4 py-1.5 rounded-lg text-sm font-medium text-[#D6E6F5] hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 focus:outline focus:outline-2 focus:outline-offset-2 ${
                  idx > 0 ? 'ml-1.5' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="pressable hover-lift inline-flex items-center px-4 py-2 sm:px-5 sm:py-2 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0E1D30] text-sm font-bold shadow-[0_10px_24px_-8px_rgba(6,13,22,0.55)] focus:outline focus:outline-2 focus:outline-offset-2"
          >
            <Menu className="w-4 h-4 stroke-[2.25]" />
            <span className="hidden sm:inline ml-2">Menu</span>
          </button>
        </div>
      </header>

      {/* Main Content Stage — Universal Flexbox layout (Android 5+ / Chrome 49+ safe) */}
      <main className="relative z-10 flex-1 flex items-center px-5 sm:px-8 md:px-12 py-8 lg:py-0">
        <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row lg:items-center">
          {/* Left Hero Column */}
          <section className="w-full lg:w-[57%] lg:pr-12 animate-stage-reveal">
            <h1 className="hetmas-hero-title font-display font-extrabold text-white tracking-[-0.03em] [text-wrap:balance]">
              Our new website is under construction.
            </h1>

            <p className="mt-5 text-[#C7DCEF] text-base sm:text-lg leading-relaxed max-w-[44ch]">
              Hetmas Company Limited — engineering, construction, industrial support, and logistics
              in Atuabo, Ghana. We remain in full operation while our new site is being built.
            </p>

            {/* Launch Notify Form */}
            <div className="mt-7 max-w-[470px] animate-stage-reveal animate-stage-delay-1">
              {formState === 'submitted' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-[#F8F9FA] text-[#101D2C] rounded-xl px-5 py-4 shadow-[0_24px_56px_-14px_rgba(6,13,22,0.55)] flex flex-col sm:flex-row sm:items-center justify-between"
                >
                  <div className="flex items-start sm:items-center min-w-0 sm:mr-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1F4E79] shrink-0 mt-0.5 sm:mt-0 mr-3" />
                    <p className="text-sm font-medium text-[#101D2C] leading-snug truncate">
                      You&apos;re on the list —{' '}
                      <span className="text-[#1F4E79] font-semibold">{submittedEmail}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFormState('idle');
                      window.setTimeout(() => {
                        if (emailInputRef.current) emailInputRef.current.focus();
                      }, 40);
                    }}
                    className="pressable mt-2.5 sm:mt-0 text-xs font-semibold text-[#1F4E79] hover:text-[#0E1D30] underline underline-offset-4 shrink-0 self-start sm:self-center"
                  >
                    Add another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} noValidate>
                  <label htmlFor="notify-email" className="sr-only">
                    Email address for website launch notification
                  </label>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center p-1.5 bg-[#F8F9FA] rounded-xl shadow-[0_24px_56px_-14px_rgba(6,13,22,0.55)] focus-within:ring-2 focus-within:ring-[#F4B41A] transition-shadow duration-200">
                    <div className="flex items-center flex-1 min-w-0 pl-3.5 pr-2 py-2 sm:py-0">
                      <Mail className="w-4 h-4 text-[#4B6075] shrink-0 mr-2.5" aria-hidden="true" />
                      <input
                        ref={emailInputRef}
                        id="notify-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        enterKeyHint="send"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(formError)}
                        aria-describedby={formError ? 'notify-email-error' : undefined}
                        className="w-full min-w-0 bg-transparent text-base text-[#101D2C] placeholder:text-[#4B6075]/80 caret-[#1F4E79] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="pressable hover-lift mt-2 sm:mt-0 sm:ml-2 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] disabled:opacity-75 text-[#0E1D30] text-sm font-bold shrink-0 focus:outline focus:outline-2 focus:outline-offset-2"
                    >
                      {formState === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          <span>Saving</span>
                        </>
                      ) : (
                        <>
                          <span>Notify Me</span>
                          <ArrowRight className="w-4 h-4 stroke-[2.25] ml-2" />
                        </>
                      )}
                    </button>
                  </div>

                  {formError && (
                    <p
                      id="notify-email-error"
                      role="alert"
                      className="mt-2.5 text-sm text-[#FDE68A] font-medium pl-1"
                    >
                      {formError}
                    </p>
                  )}
                </form>
              )}

              {/* Compact Contact Row — margin-based spacing for Chrome < 84 / Safari < 14.1 */}
              <div className="mt-5 flex flex-wrap items-center text-sm text-[#DCEAF7]">
                <a
                  href="tel:+233244207992"
                  className="inline-flex items-center mr-5 mb-2 hover:text-[#F4B41A] transition-colors font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F4B41A] mr-1.5" aria-hidden="true" />
                  <span className="font-mono-num">0244 207 992</span>
                </a>
                <a
                  href="mailto:info@hetmas.com"
                  className="inline-flex items-center mr-5 mb-2 hover:text-[#F4B41A] transition-colors font-medium"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F4B41A] mr-1.5" aria-hidden="true" />
                  <span>info@hetmas.com</span>
                </a>
                <span className="inline-flex items-center mb-2 text-[#A9C4DF]">
                  <MapPin className="w-3.5 h-3.5 text-[#F4B41A] mr-1.5" aria-hidden="true" />
                  <span>Atuabo, Ghana</span>
                </span>
              </div>
            </div>
          </section>

          {/* Right Companion Website Build Progress Sheet */}
          <aside
            ref={progressPanelRef}
            aria-label="Website build progress"
            className={`w-full lg:w-[43%] mt-10 lg:mt-0 animate-stage-reveal animate-stage-delay-2 bg-[#F8F9FA] text-[#101D2C] rounded-xl overflow-hidden shadow-[0_32px_72px_-16px_rgba(6,13,22,0.62)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              highlightProgress ? 'scale-[1.015]' : 'scale-100'
            }`}
          >
            {/* Precision 6px Construction Hazard Accent Strip */}
            <div className="hetmas-hazard-bar h-1.5 w-full" aria-hidden="true" />

            <div className="p-6 sm:p-7">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="pr-4">
                  <h2 className="font-display font-bold text-xl tracking-[-0.02em] text-[#101D2C]">
                    Website Build
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#4B6075]">
                    Phase 2 of 4 — In progress
                  </p>
                </div>

                <span className="font-mono-num text-sm font-semibold text-[#101D2C] bg-[#FEF3C7] px-2.5 py-1 rounded-md shrink-0">
                  25%
                </span>
              </div>

              {/* Progress Bar */}
              <div
                role="progressbar"
                aria-valuenow={25}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Overall website build completion"
                className="mt-5 h-2.5 w-full rounded-sm bg-[#E4EBF2] overflow-hidden"
              >
                <div className="progress-sheen relative h-full w-[25%] rounded-sm bg-[#F4B41A] overflow-hidden" />
              </div>

              {/* Interactive Build Milestones */}
              <div className="mt-6 space-y-1.5" role="list">
                {MILESTONES.map((milestone) => {
                  const isSelected = milestone.id === activeMilestone.id;
                  return (
                    <button
                      key={milestone.id}
                      type="button"
                      onClick={() => setActiveMilestoneId(milestone.id)}
                      aria-pressed={isSelected}
                      className={`pressable w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left focus:outline focus:outline-2 focus:outline-[#1F4E79] ${
                        isSelected
                          ? 'bg-[#E9F0F8] text-[#101D2C]'
                          : 'bg-transparent hover:bg-[#EFF4FA] text-[#101D2C]/85'
                      }`}
                    >
                      <span className="flex items-center min-w-0 mr-3">
                        {milestone.state === 'done' && (
                          <span
                            className="w-5 h-5 rounded-md bg-[#1F4E79]/10 text-[#1F4E79] flex items-center justify-center shrink-0 mr-3"
                            aria-hidden="true"
                          >
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </span>
                        )}
                        {milestone.state === 'active' && (
                          <span
                            className="w-5 h-5 rounded-md bg-[#F4B41A]/25 text-[#926200] flex items-center justify-center shrink-0 mr-3"
                            aria-hidden="true"
                          >
                            <HardHat className="w-3.5 h-3.5 stroke-[2.25]" />
                          </span>
                        )}
                        {milestone.state === 'upcoming' && (
                          <Circle
                            className="w-5 h-5 text-[#B8C7D9] shrink-0 mr-3"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-sm font-semibold text-[#101D2C] truncate">
                          {milestone.title}
                        </span>
                      </span>

                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          milestone.state === 'active'
                            ? 'text-[#926200]'
                            : milestone.state === 'done'
                              ? 'text-[#1F4E79]'
                              : 'text-[#5A6D80]'
                        }`}
                      >
                        {milestone.stateLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Milestone Note & Share */}
              <div className="mt-5 pt-4 border-t border-[#DDE5EE] flex items-end justify-between">
                <p className="text-xs sm:text-[13px] text-[#4B6075] leading-relaxed pr-4">
                  {activeMilestone.detail}
                </p>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="pressable inline-flex items-center px-3 py-1.5 rounded-lg bg-[#E9F0F8] hover:bg-[#DCE7F4] text-[#101D2C] text-xs font-semibold shrink-0 focus:outline focus:outline-2 focus:outline-[#1F4E79]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1F4E79] mr-1.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 mr-1.5" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer Strip */}
      <footer className="hetmas-footer-safe relative z-20 px-5 sm:px-8 md:px-12 pt-4 sm:pt-5 border-t border-white/10 flex flex-wrap items-center justify-between text-xs sm:text-sm text-[#A9C4DF]">
        <span className="mr-4">© {new Date().getFullYear()} Hetmas Company Limited · Est. 2019</span>
        <span className="font-mono-num text-xs text-[#9BB8D4]">www.hetmas.com</span>
      </footer>

      {/* Slide-in Menu Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed top-0 right-0 bottom-0 left-0 z-50 transition-[visibility] duration-300 ${
          menuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`hetmas-drawer-backdrop absolute top-0 right-0 bottom-0 left-0 transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Slide-in Blueprint Steel Panel */}
        <aside
          aria-label="Mobile Navigation"
          className={`hetmas-drawer-panel absolute top-0 right-0 h-full w-full sm:w-[360px] border-l border-white/10 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-2xl flex flex-col overflow-y-auto ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="hetmas-header-safe flex items-center justify-between px-6 pb-5 border-b border-white/10">
            <div>
              <span className="font-display text-white font-extrabold text-[22px] tracking-[0.04em] uppercase block leading-none">
                Hetmas
              </span>
              <span className="text-[11px] uppercase tracking-[0.12em] text-[#9BB8D4] mt-1 block">
                Company Limited
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="pressable w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center focus:outline focus:outline-2 focus:outline-offset-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col space-y-2.5 px-6 pt-5">
            {NAV_ACTIONS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavAction(item.id)}
                style={{
                  transitionDelay: menuOpen ? `${80 + i * 45}ms` : '0ms',
                }}
                className={`pressable w-full text-left px-5 py-4 text-base font-semibold text-white rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 transition-[opacity,transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Compact Contact Info */}
          <div className="px-6 pt-6 mt-2 space-y-2.5 text-sm text-[#C7DCEF]">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#9BB8D4]">
              Atuabo, Western Region, Ghana
            </p>
            <a
              href="tel:+233244207992"
              className="flex items-center text-white hover:text-[#F4B41A] transition-colors font-medium"
            >
              <Phone className="w-4 h-4 text-[#F4B41A] mr-2" aria-hidden="true" />
              <span className="font-mono-num">0244 207 992</span>
            </a>
            <a
              href="mailto:info@hetmas.com"
              className="flex items-center text-white hover:text-[#F4B41A] transition-colors font-medium"
            >
              <Mail className="w-4 h-4 text-[#F4B41A] mr-2" aria-hidden="true" />
              <span>info@hetmas.com</span>
            </a>
          </div>

          <div
            style={{
              transitionDelay: menuOpen ? '220ms' : '0ms',
            }}
            className={`hetmas-drawer-bottom-safe mt-auto px-6 pt-6 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            <button
              type="button"
              onClick={() => handleNavAction('notify')}
              className="pressable hover-lift w-full py-3.5 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0E1D30] font-bold text-sm inline-flex items-center justify-center shadow-lg"
            >
              <Bell className="w-4 h-4 stroke-[2.25] mr-2" />
              <span>Notify Me at Launch</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
