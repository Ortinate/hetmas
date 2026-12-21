import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  COMMERCIAL_VENTURES,
  COMPANY_INFO,
  INDUSTRIAL_DIVISIONS,
  SERVICE_DIVISIONS,
} from '../data/companyProfile';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  type FormValues,
  type InquiryResult,
  submitInquiry,
  validateFormValues,
} from '../lib/inquiryTransport';

export interface ContactFormProps {
  preselectedService?: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmissionOutcome {
  values: FormValues;
  result: InquiryResult;
}

function resolveServiceTitle(input?: string): string {
  const fallback = INDUSTRIAL_DIVISIONS[0]?.title ?? SERVICE_DIVISIONS[0]?.title ?? '';
  if (!input) return fallback;
  const match = SERVICE_DIVISIONS.find(
    (div) => div.id === input.trim().toLowerCase() || div.id === input || div.title === input
  );
  return match ? match.title : fallback;
}

function formatWhatsAppInquiry(values: FormValues): string {
  const lines = [
    'Hello Hetmas Company Limited,',
    '',
    'I would like to request a quote or technical consultation:',
    `Service Division: ${values.service}`,
    `Name: ${values.fullName}`,
  ];
  if (values.company.trim()) {
    lines.push(`Organisation: ${values.company.trim()}`);
  }
  if (values.phone.trim()) {
    lines.push(`Phone: ${values.phone.trim()}`);
  }
  lines.push(`Email: ${values.email}`);
  lines.push('');
  lines.push(`Project Scope:\n${values.message}`);
  return lines.join('\n');
}

export function ContactForm({ preselectedService }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(() => ({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    service: resolveServiceTitle(preselectedService),
    message: '',
  }));
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [formBannerError, setFormBannerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmissionOutcome | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusNameRef = useRef(false);
  const prevPreselectedRef = useRef<string | undefined>(preselectedService);

  useEffect(() => {
    if (prevPreselectedRef.current !== preselectedService) {
      prevPreselectedRef.current = preselectedService;
      if (preselectedService) {
        setValues((prev) => ({
          ...prev,
          service: resolveServiceTitle(preselectedService),
        }));
      }
      setOutcome(null);
      setFormBannerError(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (outcome) {
      resultHeadingRef.current?.focus();
    } else if (shouldFocusNameRef.current) {
      shouldFocusNameRef.current = false;
      nameRef.current?.focus();
    }
  }, [outcome]);

  const handleBlur = (field: keyof FormValues) => {
    const fieldErrors = validateFormValues(values);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formBannerError) {
      setFormBannerError(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateFormValues(values);
    setErrors(nextErrors);
    setFormBannerError(null);

    if (nextErrors.fullName) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const snapshot: FormValues = {
      fullName: values.fullName.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      service: values.service,
      message: values.message.trim(),
    };

    setIsSubmitting(true);
    try {
      const result = await submitInquiry({ ...snapshot, website: honeypot });
      if (!result.ok && result.code === 'VALIDATION_ERROR') {
        setFormBannerError(result.message);
        return;
      }
      setOutcome({ values: snapshot, result });
    } catch {
      setOutcome({
        values: snapshot,
        result: {
          ok: false,
          code: 'NETWORK_ERROR',
          message:
            'We could not reach the inquiry server. Please send your inquiry via email or WhatsApp below.',
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartAnother = () => {
    setOutcome(null);
    setFormBannerError(null);
    setErrors({});
    setHoneypot('');
    setValues((prev) => ({ ...prev, message: '' }));
    shouldFocusNameRef.current = true;
  };

  const handleEditInquiry = () => {
    setOutcome(null);
    setFormBannerError(null);
    shouldFocusNameRef.current = true;
  };

  if (outcome) {
    const whatsappUrl = buildWhatsAppUrl(formatWhatsAppInquiry(outcome.values));

    if (outcome.result.ok) {
      return (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#FFFFFF] text-[#111315] border border-[#E6E6E2] rounded-2xl p-5 sm:p-9"
        >
          <div className="flex items-start">
            <CheckCircle2
              className="w-6 h-6 text-[#157A42] shrink-0 mt-0.5 mr-3.5"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h2
                ref={resultHeadingRef}
                tabIndex={-1}
                className="font-display font-semibold text-2xl tracking-[-0.02em] text-[#111315] rounded-sm"
              >
                Inquiry sent
              </h2>
              <p className="mt-2 text-sm text-[#525866] leading-relaxed break-words [overflow-wrap:anywhere]">
                Thank you, <span className="font-medium text-[#111315]">{outcome.values.fullName}</span>.
                Your inquiry regarding{' '}
                <span className="font-medium text-[#111315]">{outcome.values.service}</span> has
                been delivered to {COMPANY_INFO.shortName}. We will respond to{' '}
                <span className="font-medium text-[#111315]">{outcome.values.email}</span> or call{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono-num font-medium text-[#1B4965] hover:underline underline-offset-4"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="mt-7 pt-6 border-t border-[#E6E6E2] flex flex-col sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handleStartAnother}
              className="w-full sm:w-auto min-h-[48px] pressable sm:mr-3 mb-3 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium"
            >
              Submit another inquiry
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] pressable mb-3 inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315] text-sm font-medium"
            >
              <MessageCircle className="w-4 h-4 mr-2 shrink-0" aria-hidden="true" />
              <span>Follow up on WhatsApp</span>
            </a>
          </div>
        </div>
      );
    }

    const isUnconfigured = outcome.result.code === 'TRANSPORT_UNCONFIGURED';
    const mailtoUrl = buildMailtoUrl(outcome.values);

    return (
      <div
        role="alert"
        aria-live="assertive"
        className="bg-[#FFFFFF] text-[#111315] border border-[#E6E6E2] rounded-2xl p-5 sm:p-9"
      >
        <div
          className={`rounded-xl border p-4 sm:p-5 flex items-start ${
            isUnconfigured
              ? 'bg-[#F7F7F5] border-[#E6E6E2] text-[#111315]'
              : 'bg-[#FEF3F2] border-[#E5A9A3] text-[#8E1B12]'
          }`}
        >
          {isUnconfigured ? (
            <AlertCircle
              className="w-5 h-5 text-[#525866] shrink-0 mt-0.5 mr-3"
              aria-hidden="true"
            />
          ) : (
            <AlertTriangle
              className="w-5 h-5 text-[#B42318] shrink-0 mt-0.5 mr-3"
              aria-hidden="true"
            />
          )}
          <div className="min-w-0 flex-1">
            <h2
              ref={resultHeadingRef}
              tabIndex={-1}
              className="font-display font-semibold text-xl tracking-[-0.02em] rounded-sm"
            >
              {isUnconfigured
                ? 'Online delivery is not active yet'
                : 'Inquiry could not be sent automatically'}
            </h2>
            <p
              className={`mt-1.5 text-sm leading-relaxed ${
                isUnconfigured ? 'text-[#525866]' : 'text-[#8E1B12]'
              }`}
            >
              {isUnconfigured
                ? 'Your inquiry was not sent automatically because the email relay is not configured on this environment. Send your prefilled details directly using email or WhatsApp below.'
                : outcome.result.message ||
                  'A network issue prevented delivery. Your inquiry was not sent—use either option below to dispatch your prefilled details directly.'}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-[#F7F7F5] border border-[#E6E6E2] p-4 sm:p-5 text-sm text-[#525866] break-words [overflow-wrap:anywhere]">
          <p className="font-medium text-[#111315]">Prepared inquiry summary</p>
          <p className="mt-1.5">
            <span className="font-medium text-[#111315]">Division:</span> {outcome.values.service}
          </p>
          <p className="mt-0.5">
            <span className="font-medium text-[#111315]">From:</span> {outcome.values.fullName} (
            {outcome.values.email})
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={mailtoUrl}
            className="w-full sm:w-auto min-h-[48px] pressable sm:mr-3 mb-3 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium"
          >
            <Mail className="w-4 h-4 mr-2 shrink-0" aria-hidden="true" />
            <span>Open prefilled email</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] pressable sm:mr-3 mb-3 inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315] text-sm font-medium"
          >
            <MessageCircle className="w-4 h-4 mr-2 shrink-0" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleEditInquiry}
            className="w-full sm:w-auto min-h-[48px] pressable mb-3 inline-flex items-center justify-center px-4 py-3 rounded-full text-[#525866] hover:text-[#111315] hover:bg-[#F7F7F5] text-sm font-medium"
          >
            Edit inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="bg-[#FFFFFF] text-[#111315] border border-[#E6E6E2] rounded-2xl p-5 sm:p-9"
    >
      <div className="hetmas-honeypot" aria-hidden="true">
        <label htmlFor="rfq-website">Website</label>
        <input
          id="rfq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="pb-6 border-b border-[#E6E6E2]">
        <h2
          id="contact-form-heading"
          className="font-display font-semibold text-2xl tracking-[-0.02em] text-[#111315]"
        >
          Send an inquiry
        </h2>
        <p className="mt-1.5 text-sm text-[#525866]">
          Share your scope, site location, or timeline. Required fields are marked{' '}
          <span aria-hidden="true">*</span>
          <span className="sr-only">with an asterisk</span>.
        </p>
      </div>

      {formBannerError && (
        <div
          role="alert"
          className="mt-6 rounded-xl bg-[#FEF3F2] border border-[#E5A9A3] px-4 py-3 flex items-start text-sm text-[#8E1B12]"
        >
          <AlertTriangle
            className="w-4 h-4 text-[#B42318] shrink-0 mt-0.5 mr-2.5"
            aria-hidden="true"
          />
          <span>{formBannerError}</span>
        </div>
      )}

      <div className="mt-6 space-y-5">
        <div className="flex flex-col sm:flex-row">
          <div className="w-full sm:w-1/2 sm:pr-2.5 mb-5 sm:mb-0">
            <label htmlFor="rfq-name" className="block text-sm font-medium text-[#111315] mb-2">
              Full name <span className="text-[#525866]" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="rfq-name"
              name="fullName"
              type="text"
              required
              maxLength={200}
              autoComplete="name"
              enterKeyHint="next"
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              onBlur={() => handleBlur('fullName')}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'rfq-name-error' : undefined}
              placeholder="Kwame Mensah"
              className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#FFFFFF] border text-[#111315] text-base transition-colors ${
                errors.fullName ? 'border-[#B42318]' : 'border-[#757D8A]'
              }`}
            />
            {errors.fullName && (
              <p
                id="rfq-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#B42318]"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="w-full sm:w-1/2 sm:pl-2.5">
            <label htmlFor="rfq-company" className="block text-sm font-medium text-[#111315] mb-2">
              Company / organisation
            </label>
            <input
              id="rfq-company"
              name="company"
              type="text"
              maxLength={200}
              autoComplete="organization"
              enterKeyHint="next"
              value={values.company}
              onChange={(e) => handleChange('company', e.target.value)}
              placeholder="Optional"
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#757D8A] text-[#111315] text-base transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row">
          <div className="w-full sm:w-1/2 sm:pr-2.5 mb-5 sm:mb-0">
            <label htmlFor="rfq-email" className="block text-sm font-medium text-[#111315] mb-2">
              Email address <span className="text-[#525866]" aria-hidden="true">*</span>
            </label>
            <input
              ref={emailRef}
              id="rfq-email"
              name="email"
              type="email"
              required
              maxLength={254}
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="next"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'rfq-email-error' : undefined}
              placeholder="name@company.com"
              className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#FFFFFF] border text-[#111315] text-base transition-colors ${
                errors.email ? 'border-[#B42318]' : 'border-[#757D8A]'
              }`}
            />
            {errors.email && (
              <p
                id="rfq-email-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#B42318]"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div className="w-full sm:w-1/2 sm:pl-2.5">
            <label htmlFor="rfq-phone" className="block text-sm font-medium text-[#111315] mb-2">
              Phone / WhatsApp
            </label>
            <input
              ref={phoneRef}
              id="rfq-phone"
              name="phone"
              type="tel"
              maxLength={40}
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'rfq-phone-error' : undefined}
              placeholder="+233 24 000 0000"
              className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#FFFFFF] border text-[#111315] text-base transition-colors ${
                errors.phone ? 'border-[#B42318]' : 'border-[#757D8A]'
              }`}
            />
            {errors.phone && (
              <p
                id="rfq-phone-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#B42318]"
              >
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="rfq-service" className="block text-sm font-medium text-[#111315] mb-2">
            Service division
          </label>
          <select
            id="rfq-service"
            name="service"
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className="w-full min-h-[48px] pl-4 pr-10 py-3 rounded-xl bg-[#FFFFFF] border border-[#757D8A] text-[#111315] text-base transition-colors"
          >
            <optgroup label="Industrial & Engineering">
              {INDUSTRIAL_DIVISIONS.map((div) => (
                <option key={div.id} value={div.title}>
                  {div.code} — {div.shortTitle}
                </option>
              ))}
            </optgroup>
            <optgroup label="Commercial Ventures">
              {COMMERCIAL_VENTURES.map((div) => (
                <option key={div.id} value={div.title}>
                  {div.code} — {div.shortTitle}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div>
          <label htmlFor="rfq-message" className="block text-sm font-medium text-[#111315] mb-2">
            Project scope &amp; requirements{' '}
            <span className="text-[#525866]" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            ref={messageRef}
            id="rfq-message"
            name="message"
            rows={4}
            required
            maxLength={5000}
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'rfq-message-error' : undefined}
            placeholder="Describe your site location, scope of work, timeline, or tender requirements..."
            className={`w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border text-[#111315] text-base transition-colors ${
              errors.message ? 'border-[#B42318]' : 'border-[#757D8A]'
            }`}
          />
          {errors.message && (
            <p
              id="rfq-message-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#B42318]"
            >
              {errors.message}
            </p>
          )}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`min-h-[48px] pressable w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium mb-3 sm:mb-0 ${
              isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2
                  className="w-4 h-4 mr-2 animate-spin motion-reduce:animate-none shrink-0"
                  aria-hidden="true"
                />
                <span>Sending inquiry...</span>
              </>
            ) : (
              <span>Send inquiry</span>
            )}
          </button>

          <a
            href={buildWhatsAppUrl(
              'Hello Hetmas Company Limited, I would like to discuss a project requirement.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center sm:justify-end text-sm font-medium text-[#1B4965] hover:underline underline-offset-4 rounded-sm px-1"
          >
            <MessageCircle className="w-4 h-4 mr-1.5 shrink-0" aria-hidden="true" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </div>
    </form>
  );
}
