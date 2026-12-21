import { COMPANY_INFO } from '../data/companyProfile.ts';

export interface FormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface InquirySubmitPayload extends FormValues {
  website?: string;
}

export type InquiryResult =
  | { ok: true; provider: string; message: string }
  | {
      ok: false;
      code: 'VALIDATION_ERROR' | 'TRANSPORT_UNCONFIGURED' | 'NETWORK_ERROR';
      message: string;
    };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const UNCONFIGURED_FALLBACK_MESSAGE =
  'Online inquiry relay is awaiting mail key setup. Use the prefilled email or WhatsApp button below to reach Hetmas directly.';

const NETWORK_FALLBACK_MESSAGE =
  'Unable to reach the online inquiry relay. Please use the prefilled email or WhatsApp button below to reach Hetmas directly.';

export function validateFormValues(
  values: FormValues
): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address (e.g. name@company.com).';
  }

  const phone = values.phone.trim();
  if (phone) {
    const digitCount = phone.replace(/\D/g, '').length;
    if (digitCount < 7) {
      errors.phone = 'Enter a valid phone number (at least 7 digits).';
    }
  }

  if (values.message.trim().length < 10) {
    errors.message =
      'Please provide brief project or service details (at least 10 characters).';
  }

  return errors;
}

export function buildMailtoUrl(values: FormValues): string {
  const serviceLabel = values.service.trim() || 'General Inquiry';
  const senderLabel =
    values.company.trim() || values.fullName.trim() || 'Website Visitor';
  const subject = `Project Inquiry: ${serviceLabel} - ${senderLabel}`;
  const body = [
    `Name: ${values.fullName.trim()}`,
    `Organisation: ${values.company.trim() || 'N/A'}`,
    `Phone: ${values.phone.trim() || 'N/A'}`,
    `Email: ${values.email.trim()}`,
    `Service Division: ${serviceLabel}`,
    '',
    'Project Details:',
    values.message.trim(),
  ].join('\n');

  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ? customMessage.trim() : '';
  if (!message) {
    return COMPANY_INFO.whatsappHref;
  }
  return `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export async function submitInquiry(
  payload: InquirySubmitPayload
): Promise<InquiryResult> {
  try {
    const response = await fetch('/api/inquiry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data: Record<string, unknown> | null = null;
    try {
      const parsed: unknown = await response.json();
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        data = parsed as Record<string, unknown>;
      }
    } catch {
      data = null;
    }

    if (response.ok && data && data.ok === true) {
      return {
        ok: true,
        provider:
          typeof data.provider === 'string' && data.provider
            ? data.provider
            : 'relay',
        message:
          typeof data.message === 'string' && data.message
            ? data.message
            : 'Thank you. Your inquiry has been received.',
      };
    }

    const code = data && typeof data.code === 'string' ? data.code : '';
    const message =
      data && typeof data.message === 'string' && data.message
        ? data.message
        : '';

    if (response.status === 503 || code === 'TRANSPORT_UNCONFIGURED') {
      return {
        ok: false,
        code: 'TRANSPORT_UNCONFIGURED',
        message: message || UNCONFIGURED_FALLBACK_MESSAGE,
      };
    }

    if (response.status === 400 || code === 'VALIDATION_ERROR') {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: message || 'Please check your inquiry details and try again.',
      };
    }

    return {
      ok: false,
      code: 'NETWORK_ERROR',
      message: message || NETWORK_FALLBACK_MESSAGE,
    };
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      message: NETWORK_FALLBACK_MESSAGE,
    };
  }
}
