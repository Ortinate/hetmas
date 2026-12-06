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
  Menu,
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
    id: 'blueprint',
    title: 'Site Survey & Blueprint',
    state: 'done',
    stateLabel: 'Complete',
    detail: 'Brand structure, site map, and technical architecture approved.',
  },
  {
    id: 'framework',
    title: 'Structural Framework',
    state: 'done',
    stateLabel: 'Complete',
    detail: 'Design system, blueprint grid, and responsive layout built.',
  },
  {
    id: 'fitout',
    title: 'Interior Fit-Out',
    state: 'active',
    stateLabel: 'Active',
    detail: 'Assembling project showcase, service pages, and inquiry flows.',
  },
  {
    id: 'handover',
    title: 'Inspection & Handover',
    state: 'upcoming',
    stateLabel: 'Next',
    detail: 'Final quality inspection, performance checks, and public launch.',
  },
];

const NAV_ACTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'schedule', label: 'Site Schedule' },
  { id: 'notify', label: 'Get Notified' },
] as const;

type NavActionId = (typeof NAV_ACTIONS)[number]['id'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('fitout');
  const [highlightSchedule, setHighlightSchedule] = useState(false);

  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const emailInputRef = useRef<HTMLInputElement>(null);
  const schedulePanelRef = useRef<HTMLElement>(null);

  const activeMilestone =
    MILESTONES.find((m) => m.id === activeMilestoneId) ?? MILESTONES[2];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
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
    if (!highlightSchedule) return;
    const timer = window.setTimeout(() => setHighlightSchedule(false), 900);
    return () => window.clearTimeout(timer);
  }, [highlightSchedule]);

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
      window.setTimeout(() => emailInputRef.current?.focus(), 60);
      return;
    }
    if (id === 'schedule') {
      setHighlightSchedule(true);
      schedulePanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNotifySubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setFormError('Enter a valid email address so we can send your launch note.');
      emailInputRef.current?.focus();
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

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="hetmas-blueprint-canvas relative min-h-screen lg:h-screen w-full lg:overflow-hidden flex flex-col">
      {/* Architectural Blueprint Drafting Grid */}
      <div
        aria-hidden="true"
        className="hetmas-blueprint-grid pointer-events-none absolute inset-0"
      />

      {/* Subtle architectural background wordmark */}
      <div
        aria-hidden="true"
        className="hetmas-watermark-mask pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <span
          className="font-display font-extrabold text-white/[0.05] tracking-[-0.04em] leading-none whitespace-nowrap"
          style={{
            fontSize: 'clamp(190px, 31vw, 520px)',
            transform: 'translateY(-4%)',
          }}
        >
          HETMAS
        </span>
      </div>

      {/* Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between px-5 sm:px-8 md:px-12 py-5 border-b border-white/10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavAction('overview');
          }}
          className="font-display text-white font-extrabold text-[22px] tracking-[0.04em] uppercase rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Hetmas
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1.5">
            {NAV_ACTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavAction(item.id)}
                className="pressable px-4 py-1.5 rounded-lg text-sm font-medium text-[#D6E4F2] hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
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
            className="pressable hover-lift inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0F1D2E] text-sm font-bold shadow-[0_10px_24px_-8px_rgba(6,13,22,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Menu className="w-4 h-4 stroke-[2.25]" />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-10 flex-1 flex items-center px-5 sm:px-8 md:px-12 py-8 lg:py-0">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Column */}
          <section className="lg:col-span-7 animate-stage-reveal">
            <h1 className="font-display font-extrabold text-white text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.98] tracking-[-0.03em] [text-wrap:balance]">
              Hetmas is under construction.
            </h1>

            <p className="mt-5 text-[#C3D5E8] text-base sm:text-lg leading-relaxed max-w-[44ch]">
              We build enduring spaces — and right now, we&apos;re constructing our new digital
              home. Leave your email and we&apos;ll send a single notice the day we open.
            </p>

            {/* Launch Notify Form */}
            <div className="mt-8 max-w-[470px] animate-stage-reveal animate-stage-delay-1">
              {formState === 'submitted' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-[#F8F9FA] text-[#111C28] rounded-xl px-5 py-4 shadow-[0_24px_56px_-14px_rgba(6,13,22,0.55)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-[#1B4B82] shrink-0 mt-0.5 sm:mt-0" />
                    <p className="text-sm font-medium text-[#111C28] leading-snug truncate">
                      You&apos;re on the list —{' '}
                      <span className="text-[#1B4B82] font-semibold">{submittedEmail}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFormState('idle');
                      window.setTimeout(() => emailInputRef.current?.focus(), 40);
                    }}
                    className="pressable text-xs font-semibold text-[#1B4B82] hover:text-[#0F1D2E] underline underline-offset-4 shrink-0 self-start sm:self-center"
                  >
                    Add another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} noValidate>
                  <label htmlFor="notify-email" className="sr-only">
                    Email address for launch notification
                  </label>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 bg-[#F8F9FA] rounded-xl shadow-[0_24px_56px_-14px_rgba(6,13,22,0.55)] focus-within:ring-2 focus-within:ring-[#F4B41A] transition-shadow duration-200">
                    <div className="flex items-center gap-2.5 flex-1 min-w-0 pl-3.5 pr-2 py-2 sm:py-0">
                      <Mail className="w-4 h-4 text-[#4E6073] shrink-0" aria-hidden="true" />
                      <input
                        ref={emailInputRef}
                        id="notify-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(formError)}
                        aria-describedby={formError ? 'notify-email-error' : undefined}
                        className="w-full min-w-0 bg-transparent text-[15px] text-[#111C28] placeholder:text-[#4E6073]/80 caret-[#1B4B82] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="pressable hover-lift inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] disabled:opacity-75 text-[#0F1D2E] text-sm font-bold shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {formState === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Saving</span>
                        </>
                      ) : (
                        <>
                          <span>Notify Me</span>
                          <ArrowRight className="w-4 h-4 stroke-[2.25]" />
                        </>
                      )}
                    </button>
                  </div>

                  {formError ? (
                    <p
                      id="notify-email-error"
                      role="alert"
                      className="mt-2.5 text-sm text-[#FDE68A] font-medium pl-1"
                    >
                      {formError}
                    </p>
                  ) : (
                    <p className="mt-3 text-xs text-[#9BB4CE] pl-1">
                      One launch notice only. No spam, no newsletters.
                    </p>
                  )}
                </form>
              )}
            </div>
          </section>

          {/* Right Companion Architectural Site Schedule Sheet */}
          <aside
            ref={schedulePanelRef}
            aria-label="Site build schedule"
            className={`lg:col-span-5 animate-stage-reveal animate-stage-delay-2 bg-[#F8F9FA] text-[#111C28] rounded-xl overflow-hidden shadow-[0_32px_72px_-16px_rgba(6,13,22,0.6)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              highlightSchedule ? 'scale-[1.015]' : 'scale-100'
            }`}
          >
            {/* Precision 6px Construction Hazard Accent Strip */}
            <div className="hetmas-hazard-bar h-1.5 w-full" aria-hidden="true" />

            <div className="p-6 sm:p-7">
              {/* Sheet Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-xl tracking-[-0.02em] text-[#111C28]">
                    Site Schedule
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#4E6073]">
                    Phase 3 of 4 — Active construction
                  </p>
                </div>

                <span className="font-mono-num text-sm font-semibold text-[#111C28] bg-[#FEF3C7] px-2.5 py-1 rounded-md">
                  72%
                </span>
              </div>

              {/* Structural Progress Bar */}
              <div
                role="progressbar"
                aria-valuenow={72}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Overall site completion"
                className="mt-5 h-2.5 w-full rounded-sm bg-[#E4E9EF] overflow-hidden"
              >
                <div className="progress-sheen relative h-full w-[72%] rounded-sm bg-[#F4B41A] overflow-hidden" />
              </div>

              {/* Interactive Construction Milestones */}
              <div className="mt-6 space-y-1.5" role="list">
                {MILESTONES.map((milestone) => {
                  const isSelected = milestone.id === activeMilestone.id;
                  return (
                    <button
                      key={milestone.id}
                      type="button"
                      onClick={() => setActiveMilestoneId(milestone.id)}
                      aria-pressed={isSelected}
                      className={`pressable w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B4B82] ${
                        isSelected
                          ? 'bg-[#E9EFF6] text-[#111C28]'
                          : 'bg-transparent hover:bg-[#EFF4F9] text-[#111C28]/85'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        {milestone.state === 'done' && (
                          <span
                            className="w-5 h-5 rounded-md bg-[#1B4B82]/10 text-[#1B4B82] flex items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </span>
                        )}
                        {milestone.state === 'active' && (
                          <span
                            className="w-5 h-5 rounded-md bg-[#F4B41A]/25 text-[#926200] flex items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            <HardHat className="w-3.5 h-3.5 stroke-[2.25]" />
                          </span>
                        )}
                        {milestone.state === 'upcoming' && (
                          <Circle
                            className="w-5 h-5 text-[#BAC7D6] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-sm font-semibold text-[#111C28] truncate">
                          {milestone.title}
                        </span>
                      </span>

                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          milestone.state === 'active'
                            ? 'text-[#926200]'
                            : milestone.state === 'done'
                              ? 'text-[#1B4B82]'
                              : 'text-[#5A6D80]'
                        }`}
                      >
                        {milestone.stateLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Phase Note & Copy Link */}
              <div className="mt-5 pt-4 border-t border-[#DDE4EC] flex items-end justify-between gap-4">
                <p className="text-xs sm:text-[13px] text-[#4E6073] leading-relaxed">
                  {activeMilestone.detail}
                </p>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="pressable inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E9EFF6] hover:bg-[#DCE5F0] text-[#111C28] text-xs font-semibold shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B4B82]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B4B82]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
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
      <footer className="relative z-20 px-5 sm:px-8 md:px-12 py-4 sm:py-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#A8BFD6]">
        <span>© {new Date().getFullYear()} Hetmas Construction</span>
        <span className="font-mono-num text-xs tracking-wide uppercase text-[#9BB4CE]">
          Launching Soon
        </span>
      </footer>

      {/* Slide-in Menu Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 transition-[visibility] duration-300 ${
          menuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-[#07101B]/60 backdrop-blur-sm transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Slide-in Blueprint Steel Panel */}
        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 h-full w-full sm:w-[360px] border-l border-white/10 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-2xl ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            background: 'linear-gradient(155deg, #0D1826 0%, #172B42 100%)',
          }}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <span className="font-display text-white font-extrabold text-[22px] tracking-[0.04em] uppercase">
              Hetmas
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="pressable w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-2.5 px-6 pt-5">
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

          <div
            style={{
              transitionDelay: menuOpen ? '220ms' : '0ms',
            }}
            className={`absolute bottom-0 left-0 right-0 p-6 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            <button
              type="button"
              onClick={() => handleNavAction('notify')}
              className="pressable hover-lift w-full py-3.5 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0F1D2E] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg"
            >
              <Bell className="w-4 h-4 stroke-[2.25]" />
              <span>Notify Me at Launch</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
