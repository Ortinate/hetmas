import { type FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Copy, Mail, MessageSquare } from 'lucide-react';
import { COMPANY_INFO, SERVICE_DIVISIONS } from '../data/companyProfile';

interface ContactFormProps {
  preselectedService: string;
  selectionNonce?: number;
}

const QUOTE_ENDPOINT = import.meta.env.VITE_QUOTE_ENDPOINT?.trim() || '';
const WHATSAPP_NUMBER = '233244207992';

interface FormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactForm({ preselectedService, selectionNonce }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    service: preselectedService || SERVICE_DIVISIONS[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sentViaApi, setSentViaApi] = useState(false);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (selectionNonce === undefined || selectionNonce === 0) return;
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
    setSubmittedData(null);
    setSubmitError(null);
    setSentViaApi(false);
  }, [preselectedService, selectionNonce]);

  const validateField = (field: keyof FormValues, val: string): string | undefined => {
    const trimmed = val.trim();
    if (field === 'fullName' && !trimmed) {
      return 'Please enter your full name.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Enter a valid email address (e.g. name@company.com).';
      }
    }
    if (field === 'message' && trimmed.length < 10) {
      return 'Please provide brief project or service details (at least 10 characters).';
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormValues) => {
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const nextErrors: FormErrors = {
      fullName: validateField('fullName', values.fullName),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };

    setErrors(nextErrors);

    if (nextErrors.fullName) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const payload = { ...values };

    if (QUOTE_ENDPOINT) {
      setIsSubmitting(true);
      try {
        const res = await fetch(QUOTE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            fullName: payload.fullName.trim(),
            company: payload.company.trim() || 'N/A',
            email: payload.email.trim(),
            phone: payload.phone.trim() || 'N/A',
            service: payload.service,
            message: payload.message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`);
        }
        setSentViaApi(true);
        setSubmittedData(payload);
      } catch {
        setSubmitError(
          `Direct submission is temporarily unavailable. You can send your request via Email or WhatsApp below.`
        );
        setSentViaApi(false);
        setSubmittedData(payload);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setSentViaApi(false);
    setSubmittedData(payload);
  };

  if (submittedData) {
    const formattedSummary = [
      `HETMAS Quote / Consultation Request`,
      `Name: ${submittedData.fullName}`,
      `Organisation: ${submittedData.company || 'N/A'}`,
      `Phone: ${submittedData.phone || 'N/A'}`,
      `Email: ${submittedData.email}`,
      `Service Division: ${submittedData.service}`,
      ``,
      `Project Details:`,
      submittedData.message,
    ].join('\n');

    const mailtoSubject = encodeURIComponent(
      `Project Inquiry: ${submittedData.service} — ${submittedData.company || submittedData.fullName}`
    );
    const mailtoBody = encodeURIComponent(formattedSummary);
    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      COMPANY_INFO.email
    )}&su=${mailtoSubject}&body=${mailtoBody}`;
    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedSummary)}`;

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(formattedSummary);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } catch {
        // Ignore clipboard permission errors on older browsers
      }
    };

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-[#F8F9FA] text-[#101D2C] rounded-2xl p-6 sm:p-8 border border-[#DCE6F0] shadow-[0_24px_56px_-14px_rgba(6,13,22,0.45)]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display font-bold text-xl text-[#101D2C]">
              {sentViaApi
                ? `Quote Request Sent to ${COMPANY_INFO.shortName}`
                : `Quote Request Ready for ${COMPANY_INFO.shortName}`}
            </h3>
            <p className="mt-2 text-sm text-[#2D4258] leading-relaxed">
              {sentViaApi ? (
                <>
                  Thank you, <span className="font-semibold">{submittedData.fullName}</span>. Your
                  inquiry for <span className="font-semibold">{submittedData.service}</span> has been
                  received. Our team will respond shortly, or you can reach us directly on{' '}
                </>
              ) : (
                <>
                  Thank you, <span className="font-semibold">{submittedData.fullName}</span>. Your
                  inquiry for <span className="font-semibold">{submittedData.service}</span> is
                  formatted below. Send it via Email or WhatsApp, copy the text, or call us on{' '}
                </>
              )}
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-mono-num font-semibold text-[#1F4E79] underline underline-offset-2"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              .
            </p>
            {submitError && (
              <p className="mt-2 text-xs font-medium text-[#B45309]">{submitError}</p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] pressable hover-lift inline-flex items-center px-5 py-2.5 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0E1D30] text-sm font-bold"
          >
            <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
            <span>Send via Gmail</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] pressable hover-lift inline-flex items-center px-5 py-2.5 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white text-sm font-bold"
          >
            <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
          <a
            href={`mailto:${COMPANY_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="min-h-[44px] pressable inline-flex items-center px-4 py-2.5 rounded-lg border border-[#C6D5E4] bg-white text-sm font-semibold text-[#2D4258] hover:bg-[#EFF4FA]"
          >
            <Mail className="w-4 h-4 mr-1.5" aria-hidden="true" />
            <span>Mail App</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] pressable inline-flex items-center px-4 py-2.5 rounded-lg border border-[#C6D5E4] bg-white text-sm font-semibold text-[#2D4258] hover:bg-[#EFF4FA]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-1.5 text-[#166534]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-1.5" aria-hidden="true" />
                <span>Copy Details</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setSentViaApi(false);
              setSubmitError(null);
              setValues((prev) => ({ ...prev, message: '' }));
            }}
            className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#C6D5E4] text-sm font-semibold text-[#2D4258] hover:bg-[#EFF4FA]"
          >
            New Inquiry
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
      className="bg-[#F8F9FA] text-[#101D2C] rounded-2xl overflow-hidden shadow-[0_24px_56px_-14px_rgba(6,13,22,0.5)]"
    >
      <div className="hetmas-hazard-bar h-1.5 w-full" aria-hidden="true" />
      <div className="p-6 sm:p-8 space-y-5">
        <div>
          <h3 id="contact-form-heading" className="font-display font-bold text-xl text-[#101D2C]">
            Request a Quote or Technical Consultation
          </h3>
          <p className="mt-1 text-sm text-[#4B6075]">
            Fields marked with <span aria-hidden="true">*</span> are required.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="rfq-name" className="block text-sm font-semibold text-[#101D2C] mb-1.5">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="rfq-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              onBlur={() => handleBlur('fullName')}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'rfq-name-error' : undefined}
              placeholder="Kwame Mensah"
              className="hetmas-field w-full min-h-[48px] px-3.5 py-2.5 rounded-lg bg-white border border-[#BCCCE0] text-[#101D2C] placeholder:text-[#6B7F94] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
            />
            {errors.fullName && (
              <p id="rfq-name-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="rfq-company" className="block text-sm font-semibold text-[#101D2C] mb-1.5">
              Company / Organisation
            </label>
            <input
              id="rfq-company"
              name="company"
              type="text"
              autoComplete="organization"
              enterKeyHint="next"
              value={values.company}
              onChange={(e) => handleChange('company', e.target.value)}
              placeholder="Optional"
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg bg-white border border-[#BCCCE0] text-[#101D2C] placeholder:text-[#6B7F94] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="rfq-email" className="block text-sm font-semibold text-[#101D2C] mb-1.5">
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              ref={emailRef}
              id="rfq-email"
              name="email"
              type="email"
              required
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
              placeholder="you@company.com"
              className="hetmas-field w-full min-h-[48px] px-3.5 py-2.5 rounded-lg bg-white border border-[#BCCCE0] text-[#101D2C] placeholder:text-[#6B7F94] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
            />
            {errors.email && (
              <p id="rfq-email-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="rfq-phone" className="block text-sm font-semibold text-[#101D2C] mb-1.5">
              Phone Number
            </label>
            <input
              id="rfq-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+233 24 000 0000"
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg bg-white border border-[#BCCCE0] text-[#101D2C] placeholder:text-[#6B7F94] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="rfq-service" className="block text-sm font-semibold text-[#101D2C] mb-1.5">
            Service Division
          </label>
          <select
            id="rfq-service"
            name="service"
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg bg-white border border-[#BCCCE0] text-[#101D2C] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
          >
            {SERVICE_DIVISIONS.map((div) => (
              <option key={div.id} value={div.title}>
                {div.code} — {div.shortTitle}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rfq-message" className="block text-sm font-semibold text-[#101D2C] mb-1.5">
            Project Scope / Requirements <span aria-hidden="true">*</span>
          </label>
          <textarea
            ref={messageRef}
            id="rfq-message"
            name="message"
            rows={4}
            required
            enterKeyHint="send"
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'rfq-message-error' : undefined}
            placeholder="Describe your site location, scope of work, timeline, or tender requirements..."
            className="hetmas-field w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#BCCCE0] text-[#101D2C] placeholder:text-[#6B7F94] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
          />
          {errors.message && (
            <p id="rfq-message-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-[44px] pressable hover-lift w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] disabled:opacity-60 text-[#0E1D30] text-sm font-bold shadow-[0_12px_28px_-10px_rgba(14,29,48,0.45)] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
        >
          <span>{isSubmitting ? 'Sending Inquiry...' : 'Submit Quote Request'}</span>
          <ArrowRight className="w-4 h-4 stroke-[2.25] ml-2" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
