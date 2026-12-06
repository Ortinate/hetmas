import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  Circle,
  Copy,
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
    id: 'foundation',
    title: 'Foundation & Architecture',
    state: 'done',
    stateLabel: 'Done',
    detail: 'Core repository, routing structure, and deployment pipeline are in place.',
  },
  {
    id: 'design',
    title: 'Visual System & Layout',
    state: 'done',
    stateLabel: 'Done',
    detail: 'Cool cobalt palette, typography scale, and responsive components finalized.',
  },
  {
    id: 'experience',
    title: 'Core Pages & Experience',
    state: 'active',
    stateLabel: 'In progress',
    detail: 'Currently building out the primary pages, content, and interactive flows.',
  },
  {
    id: 'launch',
    title: 'Final QA & Public Launch',
    state: 'upcoming',
    stateLabel: 'Up next',
    detail: 'Cross-device verification, performance pass, and opening the doors.',
  },
];

const NAV_ACTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'progress', label: 'Build Status' },
  { id: 'notify', label: 'Get Notified' },
] as const;

type NavActionId = (typeof NAV_ACTIONS)[number]['id'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('experience');
  const [highlightProgress, setHighlightProgress] = useState(false);

  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const emailInputRef = useRef<HTMLInputElement>(null);
  const progressPanelRef = useRef<HTMLElement>(null);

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
      window.setTimeout(() => emailInputRef.current?.focus(), 60);
      return;
    }
    if (id === 'progress') {
      setHighlightProgress(true);
      progressPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
    <div className="hetmas-canvas relative min-h-screen lg:h-screen w-full lg:overflow-hidden flex flex-col">
      {/* Subtle architectural background wordmark */}
      <div
        aria-hidden="true"
        className="hetmas-watermark-mask pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <span
          className="font-display font-extrabold text-white/[0.08] tracking-[-0.04em] leading-none whitespace-nowrap"
          style={{
            fontSize: 'clamp(190px, 31vw, 520px)',
            transform: 'translateY(-4%)',
          }}
        >
          HETMAS
        </span>
      </div>

      {/* Navigation Bar */}
      <header className="relative z-20 flex items-center justify-between px-5 sm:px-8 md:px-12 py-5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavAction('overview');
          }}
          className="inline-flex items-center gap-2.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-white" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-glacier" />
          </span>
          <span className="font-display text-white font-bold text-xl tracking-[-0.02em]">
            Hetmas
          </span>
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1.5">
            {NAV_ACTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavAction(item.id)}
                className="pressable px-4 py-1.5 rounded-full text-sm font-medium text-white bg-white/15 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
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
            className="pressable hover-lift inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-cobalt-900 hover:bg-cobalt-950 text-white text-sm font-semibold shadow-[0_10px_24px_-8px_rgba(7,24,62,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Menu className="w-4 h-4" />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-10 flex-1 flex items-center px-5 sm:px-8 md:px-12 py-8 lg:py-0">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Column */}
          <section className="lg:col-span-7 animate-stage-reveal">
            <h1 className="font-display font-bold text-white text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.98] tracking-[-0.03em] [text-wrap:balance]">
              Hetmas is under construction.
            </h1>

            <p className="mt-5 text-cobalt-100 text-base sm:text-lg leading-relaxed max-w-[44ch]">
              We&apos;re building the new Hetmas site from the ground up with care and precision.
              Leave your email and we&apos;ll send a single note when we open the doors.
            </p>

            {/* Launch Notify Form */}
            <div className="mt-8 max-w-[470px] animate-stage-reveal animate-stage-delay-1">
              {formState === 'submitted' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-white text-cobalt-900 rounded-2xl px-5 py-4 shadow-[0_24px_56px_-14px_rgba(7,24,62,0.42)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5 sm:mt-0" />
                    <p className="text-sm font-medium text-cobalt-900 leading-snug truncate">
                      You&apos;re on the list —{' '}
                      <span className="text-cobalt-700 font-semibold">{submittedEmail}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFormState('idle');
                      window.setTimeout(() => emailInputRef.current?.focus(), 40);
                    }}
                    className="pressable text-xs font-semibold text-cobalt-700 hover:text-cobalt-900 underline underline-offset-4 shrink-0 self-start sm:self-center"
                  >
                    Add another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} noValidate>
                  <label htmlFor="notify-email" className="sr-only">
                    Email address for launch notification
                  </label>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 bg-white rounded-2xl shadow-[0_24px_56px_-14px_rgba(7,24,62,0.42)] focus-within:ring-2 focus-within:ring-sky-200/90 transition-shadow duration-200">
                    <div className="flex items-center gap-2.5 flex-1 min-w-0 pl-3.5 pr-2 py-2 sm:py-0">
                      <Mail className="w-4 h-4 text-slateink/70 shrink-0" aria-hidden="true" />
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
                        className="w-full min-w-0 bg-transparent text-[15px] text-cobalt-900 placeholder:text-slateink/75 caret-cobalt-700 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="pressable hover-lift inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cobalt-900 hover:bg-cobalt-800 disabled:opacity-75 text-white text-sm font-semibold shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {formState === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Saving</span>
                        </>
                      ) : (
                        <>
                          <span>Notify Me</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  {formError ? (
                    <p
                      id="notify-email-error"
                      role="alert"
                      className="mt-2.5 text-sm text-white font-medium pl-1"
                    >
                      {formError}
                    </p>
                  ) : (
                    <p className="mt-3 text-xs text-cobalt-200/90 pl-1">
                      One launch email only. No spam, no newsletters.
                    </p>
                  )}
                </form>
              )}
            </div>
          </section>

          {/* Right Companion Build Console */}
          <aside
            ref={progressPanelRef}
            aria-label="Site build progress"
            className={`lg:col-span-5 animate-stage-reveal animate-stage-delay-2 bg-white text-cobalt-900 rounded-2xl p-6 sm:p-7 shadow-[0_32px_72px_-16px_rgba(7,24,62,0.44)] transition-transform duration-300 ease-out-expo ${
              highlightProgress ? 'scale-[1.015]' : 'scale-100'
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-xl tracking-[-0.02em] text-cobalt-900">
                  Site Build
                </h2>
                <div className="mt-1 inline-flex items-center gap-2 text-xs font-medium text-teal-700">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
                  </span>
                  <span>Actively in progress</span>
                </div>
              </div>

              <span className="font-mono text-sm font-semibold tabular-nums text-cobalt-700 bg-cobalt-50 px-3 py-1 rounded-lg">
                72%
              </span>
            </div>

            {/* Progress Bar */}
            <div
              role="progressbar"
              aria-valuenow={72}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Overall site completion"
              className="mt-5 h-2 w-full rounded-full bg-cobalt-50 overflow-hidden"
            >
              <div className="progress-sheen relative h-full w-[72%] rounded-full bg-gradient-to-r from-cobalt-700 to-cobalt-500 overflow-hidden" />
            </div>

            {/* Interactive Milestone List */}
            <div className="mt-6 space-y-1" role="list">
              {MILESTONES.map((milestone) => {
                const isSelected = milestone.id === activeMilestone.id;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() => setActiveMilestoneId(milestone.id)}
                    aria-pressed={isSelected}
                    className={`pressable w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt-600 ${
                      isSelected
                        ? 'bg-cobalt-50 text-cobalt-900'
                        : 'bg-transparent hover:bg-cobalt-50/60 text-cobalt-900/85'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      {milestone.state === 'done' && (
                        <span
                          className="w-5 h-5 rounded-full bg-cobalt-700/10 text-cobalt-700 flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                      )}
                      {milestone.state === 'active' && (
                        <span
                          className="w-5 h-5 rounded-full bg-teal-500/15 flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <span className="w-2 h-2 rounded-full bg-teal-600" />
                        </span>
                      )}
                      {milestone.state === 'upcoming' && (
                        <Circle
                          className="w-5 h-5 text-cobalt-200 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-sm font-semibold truncate">{milestone.title}</span>
                    </span>

                    <span
                      className={`text-xs font-medium shrink-0 ${
                        milestone.state === 'active'
                          ? 'text-teal-700'
                          : milestone.state === 'done'
                            ? 'text-cobalt-700'
                            : 'text-slateink'
                      }`}
                    >
                      {milestone.stateLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Detail & Quick Copy */}
            <div className="mt-5 pt-4 border-t border-cobalt-100/90 flex items-end justify-between gap-4">
              <p className="text-xs sm:text-[13px] text-slateink leading-relaxed">
                {activeMilestone.detail}
              </p>

              <button
                type="button"
                onClick={handleCopyLink}
                className="pressable inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cobalt-50 hover:bg-cobalt-100 text-cobalt-800 text-xs font-semibold shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt-600"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-teal-600" />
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
          </aside>
        </div>
      </main>

      {/* Footer Strip */}
      <footer className="relative z-20 px-5 sm:px-8 md:px-12 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-cobalt-100/90">
        <span>© {new Date().getFullYear()} Hetmas</span>
        <span className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-glacier" aria-hidden="true" />
          <span>Launching soon</span>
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
          className={`absolute inset-0 bg-cobalt-950/50 backdrop-blur-sm transition-opacity duration-300 ease-out-expo ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Slide-in Cool Cobalt Panel */}
        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 h-full w-full sm:w-[360px] transition-transform duration-300 ease-drawer shadow-2xl ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            background: 'linear-gradient(150deg, #091E4A 0%, #123B8E 100%)',
          }}
        >
          <div className="flex items-center justify-between px-6 py-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-glacier" />
              </span>
              <span className="font-display text-white font-bold text-xl tracking-[-0.02em]">
                Hetmas
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="pressable w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-2.5 px-6 pt-4">
            {NAV_ACTIONS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavAction(item.id)}
                style={{
                  transitionDelay: menuOpen ? `${80 + i * 45}ms` : '0ms',
                }}
                className={`pressable w-full text-left px-5 py-4 text-base font-semibold text-white rounded-xl bg-white/10 hover:bg-white/20 transition-[opacity,transform,background-color] duration-200 ease-out-expo ${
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
            className={`absolute bottom-0 left-0 right-0 p-6 transition-[opacity,transform] duration-200 ease-out-expo ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            <button
              type="button"
              onClick={() => handleNavAction('notify')}
              className="pressable hover-lift w-full py-3.5 rounded-full bg-white text-cobalt-900 font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg"
            >
              <Bell className="w-4 h-4 text-cobalt-700" />
              <span>Notify Me at Launch</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
