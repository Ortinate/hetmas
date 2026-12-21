export interface InquiryEnv {
  RESEND_API_KEY?: string;
  WEB3FORMS_ACCESS_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
}

export interface InquiryHandlerResponse {
  status: number;
  body:
    | { ok: true; provider: string; message: string }
    | {
        ok: false;
        code:
          | 'METHOD_NOT_ALLOWED'
          | 'PAYLOAD_TOO_LARGE'
          | 'VALIDATION_ERROR'
          | 'TRANSPORT_UNCONFIGURED'
          | 'NETWORK_ERROR';
        message: string;
      };
}

type FetchLike = (
  input: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    signal?: AbortSignal;
  }
) => Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
}>;

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
  on?: (event: string, listener: (chunk: unknown) => void) => void;
}

interface VercelLikeResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelLikeResponse;
  json: (payload: unknown) => void;
}

type RawBodyReadResult =
  | { kind: 'ok'; value: unknown }
  | { kind: 'too_large' }
  | { kind: 'invalid' };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 64 * 1024;
const MAX_NAME_LENGTH = 200;
const MAX_COMPANY_LENGTH = 200;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 40;
const MAX_SERVICE_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;
const UPSTREAM_TIMEOUT_MS = 10000;

const UNCONFIGURED_MESSAGE =
  'Online inquiry relay is awaiting mail key setup. Use the prefilled email or WhatsApp button below to reach Hetmas directly.';

function readString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function utf8ByteLength(value: string): number {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(value).byteLength;
  }
  return unescape(encodeURIComponent(value)).length;
}

function chunkByteLength(chunk: unknown): number {
  if (chunk instanceof Uint8Array) {
    return chunk.byteLength;
  }
  return utf8ByteLength(String(chunk));
}

function parseBodyRecord(body: unknown): Record<string, unknown> | null {
  if (!body) {
    return null;
  }
  if (typeof body === 'string') {
    try {
      const parsed: unknown = JSON.parse(body);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
      return null;
    } catch {
      return null;
    }
  }
  if (typeof body === 'object' && !Array.isArray(body)) {
    return body as Record<string, unknown>;
  }
  return null;
}

function readRawRequestBody(req: VercelLikeRequest): Promise<RawBodyReadResult> {
  let preParsedBody: unknown;
  try {
    preParsedBody = req.body;
  } catch {
    return Promise.resolve({ kind: 'invalid' });
  }

  if (typeof preParsedBody !== 'undefined') {
    try {
      const serialized =
        typeof preParsedBody === 'string'
          ? preParsedBody
          : JSON.stringify(preParsedBody);
      if (serialized && utf8ByteLength(serialized) > MAX_BODY_BYTES) {
        return Promise.resolve({ kind: 'too_large' });
      }
    } catch {
      return Promise.resolve({ kind: 'invalid' });
    }
    return Promise.resolve({ kind: 'ok', value: preParsedBody });
  }

  if (typeof req.on !== 'function') {
    return Promise.resolve({ kind: 'invalid' });
  }

  return new Promise((resolve) => {
    const decoder = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
    const parts: string[] = [];
    let totalBytes = 0;
    let exceeded = false;

    req.on?.('data', (chunk) => {
      if (exceeded) return;
      totalBytes += chunkByteLength(chunk);
      if (totalBytes > MAX_BODY_BYTES) {
        exceeded = true;
        return;
      }
      if (chunk instanceof Uint8Array && decoder) {
        parts.push(decoder.decode(chunk, { stream: true }));
      } else {
        parts.push(String(chunk));
      }
    });

    req.on?.('end', () => {
      if (exceeded) {
        resolve({ kind: 'too_large' });
      } else {
        if (decoder) {
          parts.push(decoder.decode());
        }
        resolve({ kind: 'ok', value: parts.join('') });
      }
    });

    req.on?.('error', () => {
      resolve({ kind: 'invalid' });
    });
  });
}

function readRuntimeEnv(): InquiryEnv {
  const maybeProcess = (
    globalThis as { process?: { env?: InquiryEnv } }
  ).process;
  return maybeProcess && maybeProcess.env ? maybeProcess.env : {};
}

async function fetchWithTimeout(
  fetchImpl: FetchLike,
  url: string,
  init: {
    method: string;
    headers: Record<string, string>;
    body: string;
  },
  timeoutMs: number = UPSTREAM_TIMEOUT_MS
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function handleInquiryRequest(
  method: string | undefined,
  body: unknown,
  env: InquiryEnv = readRuntimeEnv(),
  fetchImpl: FetchLike = fetch
): Promise<InquiryHandlerResponse> {
  if ((method || '').toUpperCase() !== 'POST') {
    return {
      status: 405,
      body: {
        ok: false,
        code: 'METHOD_NOT_ALLOWED',
        message: 'Method not allowed. Use POST.',
      },
    };
  }

  const record = parseBodyRecord(body);
  if (!record) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Invalid inquiry payload. Expected a JSON object.',
      },
    };
  }

  if (typeof record.website === 'string' && record.website.trim().length > 0) {
    return {
      status: 200,
      body: {
        ok: true,
        provider: 'accepted',
        message: 'Thank you. Your inquiry has been received.',
      },
    };
  }

  const fullName = readString(record.fullName);
  const company = readString(record.company);
  const email = readString(record.email);
  const phone = readString(record.phone);
  const service = readString(record.service) || 'General Inquiry';
  const message = readString(record.message);

  const validationErrors: string[] = [];
  if (!fullName) {
    validationErrors.push('Please enter your full name.');
  } else if (fullName.length > MAX_NAME_LENGTH) {
    validationErrors.push(`Full name must be ${MAX_NAME_LENGTH} characters or fewer.`);
  }
  if (company.length > MAX_COMPANY_LENGTH) {
    validationErrors.push(`Organisation name must be ${MAX_COMPANY_LENGTH} characters or fewer.`);
  }
  if (!email) {
    validationErrors.push('Please enter your email address.');
  } else if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    validationErrors.push('Enter a valid email address.');
  }
  if (phone) {
    const digitCount = phone.replace(/\D/g, '').length;
    if (phone.length > MAX_PHONE_LENGTH || digitCount < 7) {
      validationErrors.push('Enter a valid phone number (at least 7 digits).');
    }
  }
  if (service.length > MAX_SERVICE_LENGTH) {
    validationErrors.push(`Service division must be ${MAX_SERVICE_LENGTH} characters or fewer.`);
  }
  if (message.length < 10) {
    validationErrors.push(
      'Please provide brief project or service details (at least 10 characters).'
    );
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    validationErrors.push(
      `Project details must be ${MAX_MESSAGE_LENGTH} characters or fewer.`
    );
  }

  if (validationErrors.length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: validationErrors.join(' '),
      },
    };
  }

  const safeFullName = stripHeaderBreaks(fullName);
  const safeCompany = stripHeaderBreaks(company);
  const safePhone = stripHeaderBreaks(phone);
  const safeService = stripHeaderBreaks(service);
  const safeEmail = stripHeaderBreaks(email);

  const subject = stripHeaderBreaks(
    `Project Inquiry: ${safeService} - ${safeCompany || safeFullName}`
  );
  const textBody = [
    `Name: ${safeFullName}`,
    `Organisation: ${safeCompany || 'N/A'}`,
    `Phone: ${safePhone || 'N/A'}`,
    `Email: ${safeEmail}`,
    `Service Division: ${safeService}`,
    '',
    'Project Details:',
    message,
  ].join('\n');

  const resendApiKey = readString(env.RESEND_API_KEY);
  if (resendApiKey) {
    const toEmail = readString(env.INQUIRY_TO_EMAIL) || 'info@hetmas.com';
    const fromEmail =
      readString(env.INQUIRY_FROM_EMAIL) ||
      'Hetmas Website <onboarding@resend.dev>';

    try {
      const response = await fetchWithTimeout(fetchImpl, 'https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: safeEmail,
          subject,
          text: textBody,
        }),
      });

      if (!response.ok) {
        return {
          status: 502,
          body: {
            ok: false,
            code: 'NETWORK_ERROR',
            message:
              'The inquiry email relay could not deliver your message. Please use the prefilled email or WhatsApp option below.',
          },
        };
      }

      return {
        status: 200,
        body: {
          ok: true,
          provider: 'resend',
          message:
            'Thank you. Your inquiry has been sent to Hetmas Company Limited.',
        },
      };
    } catch {
      return {
        status: 502,
        body: {
          ok: false,
          code: 'NETWORK_ERROR',
          message:
            'Unable to reach the email delivery provider. Please use the prefilled email or WhatsApp option below.',
        },
      };
    }
  }

  const web3FormsKey = readString(env.WEB3FORMS_ACCESS_KEY);
  if (web3FormsKey) {
    try {
      const response = await fetchWithTimeout(fetchImpl, 'https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: safeFullName,
          name: safeFullName,
          email: safeEmail,
          replyto: safeEmail,
          company: safeCompany || 'N/A',
          phone: safePhone || 'N/A',
          service: safeService,
          message: textBody,
        }),
      });

      let parsed: Record<string, unknown> | null = null;
      try {
        const json: unknown = await response.json();
        if (json && typeof json === 'object' && !Array.isArray(json)) {
          parsed = json as Record<string, unknown>;
        }
      } catch {
        parsed = null;
      }

      if (!response.ok || !parsed || parsed.success !== true) {
        return {
          status: 502,
          body: {
            ok: false,
            code: 'NETWORK_ERROR',
            message:
              'The inquiry email relay could not deliver your message. Please use the prefilled email or WhatsApp option below.',
          },
        };
      }

      return {
        status: 200,
        body: {
          ok: true,
          provider: 'web3forms',
          message:
            'Thank you. Your inquiry has been sent to Hetmas Company Limited.',
        },
      };
    } catch {
      return {
        status: 502,
        body: {
          ok: false,
          code: 'NETWORK_ERROR',
          message:
            'Unable to reach the email delivery provider. Please use the prefilled email or WhatsApp option below.',
        },
      };
    }
  }

  return {
    status: 503,
    body: {
      ok: false,
      code: 'TRANSPORT_UNCONFIGURED',
      message: UNCONFIGURED_MESSAGE,
    },
  };
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  try {
    const method = (req.method || '').toUpperCase();
    if (method !== 'POST') {
      res.setHeader('Allow', 'POST');
      res.status(405).json({
        ok: false,
        code: 'METHOD_NOT_ALLOWED',
        message: 'Method not allowed. Use POST.',
      });
      return;
    }

    const bodyRead = await readRawRequestBody(req);
    if (bodyRead.kind === 'too_large') {
      res.status(413).json({
        ok: false,
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Inquiry payload exceeds the maximum allowed size.',
      });
      return;
    }
    if (bodyRead.kind === 'invalid') {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Invalid inquiry payload. Expected valid JSON.',
      });
      return;
    }

    const result = await handleInquiryRequest(
      req.method,
      bodyRead.value,
      readRuntimeEnv(),
      fetch
    );

    if (result.status === 405) {
      res.setHeader('Allow', 'POST');
    }

    res.status(result.status).json(result.body);
  } catch {
    res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      message: 'Unable to process inquiry payload.',
    });
  }
}
