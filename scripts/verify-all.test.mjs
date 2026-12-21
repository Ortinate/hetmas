import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import ts from 'typescript';

import {
  COMMERCIAL_VENTURES,
  COMPANY_INFO,
  INDUSTRIAL_DIVISIONS,
  QUALITY_ASSURANCE_ITEMS,
  SERVICE_DIVISIONS,
  getDivisionBySlug,
} from '../src/data/companyProfile.ts';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  validateFormValues,
} from '../src/lib/inquiryTransport.ts';
import inquiryHandler, { handleInquiryRequest } from '../api/inquiry.ts';

async function loadRouterModule() {
  const routerPath = path.resolve(process.cwd(), 'src', 'lib', 'router.tsx');
  const source = fs.readFileSync(routerPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.ReactJSX,
    },
    fileName: routerPath,
  });

  const nodeRunnable = transpiled.outputText
    .replace(/import\s+[^;]*from\s+["']react\/jsx-runtime["'];?/g, 'const jsx = () => null; const jsxs = () => null;')
    .replace(/import\s+[^;]*from\s+["']react["'];?/g, 'const useEffect = () => {}; const useState = (init) => [typeof init === "function" ? init() : init, () => {}];');

  const dataUrl = `data:text/javascript;base64,${Buffer.from(nodeRunnable, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

const { parseRoute } = await loadRouterModule();

function createMockRes() {
  const headers = {};
  let statusCode = 200;
  let body;
  const res = {
    setHeader(name, value) {
      headers[name.toLowerCase()] = value;
      return res;
    },
    status(code) {
      statusCode = code;
      return res;
    },
    json(payload) {
      body = payload;
      return res;
    },
    get result() {
      return { statusCode, headers, body };
    },
  };
  return res;
}

test('companyProfile separates 16 industrial divisions and 2 commercial ventures', () => {
  assert.equal(SERVICE_DIVISIONS.length, 18);
  assert.equal(INDUSTRIAL_DIVISIONS.length, 16);
  assert.equal(COMMERCIAL_VENTURES.length, 2);

  assert.deepEqual(
    COMMERCIAL_VENTURES.map((d) => d.code),
    ['5.17', '5.18']
  );

  assert.equal(INDUSTRIAL_DIVISIONS.every((d) => d.track === 'industrial'), true);
  assert.equal(COMMERCIAL_VENTURES.every((d) => d.track === 'commercial'), true);
});

test('companyProfile slugs are unique and getDivisionBySlug resolves every division', () => {
  const slugs = SERVICE_DIVISIONS.map((d) => d.id);
  assert.equal(new Set(slugs).size, SERVICE_DIVISIONS.length);

  for (const division of SERVICE_DIVISIONS) {
    assert.equal(getDivisionBySlug(division.id)?.code, division.code);
  }
  assert.equal(getDivisionBySlug('non-existent-division'), undefined);
});

test('companyProfile removes leaked (Stages a–h) wording and exports QA items and WhatsApp details', () => {
  for (const division of SERVICE_DIVISIONS) {
    assert.equal(/stages\s+a\s*[–-]\s*h/i.test(division.title), false);
    for (const section of division.subSections) {
      assert.equal(/stages\s+a\s*[–-]\s*h/i.test(section.title), false);
    }
  }

  const psvSection = getDivisionBySlug('engineering-construction')?.subSections.find((s) =>
    s.title.includes('Pressure Safety Valve (PSV)')
  );
  assert.equal(
    psvSection?.title,
    'Pressure Safety Valve (PSV) Inspection, Servicing, Overhaul, Testing & Calibration'
  );

  assert.equal(QUALITY_ASSURANCE_ITEMS.length, 5);
  assert.equal(COMPANY_INFO.whatsappE164, '233244207992');
  assert.equal(COMPANY_INFO.whatsappHref, 'https://wa.me/233244207992');
});

test('companyProfile copy contains zero em/en dashes or malformed title punctuation', () => {
  const allStrings = [
    COMPANY_INFO.tagline,
    COMPANY_INFO.positioning,
    COMPANY_INFO.motto,
    COMPANY_INFO.vision,
    COMPANY_INFO.mission,
    ...COMPANY_INFO.overviewParagraphs,
    ...QUALITY_ASSURANCE_ITEMS,
    ...SERVICE_DIVISIONS.flatMap((d) => [
      d.title,
      d.shortTitle,
      d.summary,
      ...(d.complianceNote ? [d.complianceNote] : []),
      ...d.highlights,
      ...d.subSections.flatMap((s) => [s.title, ...s.items]),
    ]),
  ];

  for (const text of allStrings) {
    assert.equal(/[\u2014\u2013]/.test(text), false, `Found dash in: ${text}`);
  }

  assert.equal(
    getDivisionBySlug('scaffolding-access')?.title,
    'Scaffolding and Industrial Access Services'
  );
});

test('parseRoute resolves all canonical paths, trailing slashes, queries, and fallback', () => {
  assert.equal(parseRoute('/').page, 'home');
  assert.equal(parseRoute('/services').page, 'services');

  const smpp = parseRoute('/services/smpp-services');
  assert.equal(smpp.page, 'service-detail');
  assert.equal(smpp.slug, 'smpp-services');

  const smppTrailing = parseRoute('/services/smpp-services/');
  assert.equal(smppTrailing.page, 'service-detail');
  assert.equal(smppTrailing.slug, 'smpp-services');

  assert.equal(parseRoute('/hseq').page, 'hseq');
  assert.equal(parseRoute('/about').page, 'about');

  const contact = parseRoute('/contact?service=smpp-services');
  assert.equal(contact.page, 'contact');
  assert.equal(contact.queryParams.service, 'smpp-services');

  const contactSplit = parseRoute('/contact', '?service=rope-access');
  assert.equal(contactSplit.page, 'contact');
  assert.equal(contactSplit.queryParams.service, 'rope-access');

  assert.equal(parseRoute('/does-not-exist').page, 'not-found');
  assert.equal(parseRoute('/services/a/b').page, 'not-found');
});

test('inquiryTransport validates FormValues and constructs mailto/WhatsApp URLs', () => {
  const invalid = validateFormValues({
    fullName: '',
    company: '',
    email: 'invalid-email',
    phone: '123',
    service: 'SMPP Services',
    message: 'Short',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.message);

  const valid = validateFormValues({
    fullName: 'Kwame Mensah',
    company: 'Western Energy',
    email: 'kwame@example.com',
    phone: '',
    service: 'SMPP Services',
    message: 'Requesting fabrication quote for pipe racks in Takoradi.',
  });
  assert.equal(Object.keys(valid).length, 0);

  const mailto = buildMailtoUrl({
    fullName: 'Kwame Mensah',
    company: 'Western Energy',
    email: 'kwame@example.com',
    phone: '+233244000111',
    service: 'SMPP Services',
    message: 'Pipe rack fabrication scope.',
  });
  assert.equal(mailto.startsWith('mailto:info@hetmas.com?'), true);
  assert.equal(mailto.includes('SMPP%20Services'), true);

  assert.equal(buildWhatsAppUrl(), 'https://wa.me/233244207992');
  assert.equal(
    buildWhatsAppUrl('Hello Hetmas'),
    'https://wa.me/233244207992?text=Hello%20Hetmas'
  );
});

const validPayload = {
  fullName: 'Ama Boateng',
  company: 'Coastal Industrial Ltd',
  email: 'ama@coastal.example.com',
  phone: '+233 24 123 4567',
  service: 'SMPP Services',
  message: 'Please provide availability and rates for structural steelwork.',
};

test('handleInquiryRequest rejects non-POST with 405', async () => {
  const result = await handleInquiryRequest('GET', validPayload, {});
  assert.equal(result.status, 405);
  assert.equal(result.body.ok, false);
});

test('handleInquiryRequest rejects invalid payload and field length overflows with 400', async () => {
  const basic = await handleInquiryRequest(
    'POST',
    { fullName: '', email: 'nope', phone: '12', message: 'hi' },
    {}
  );
  assert.equal(basic.status, 400);
  assert.equal(basic.body.ok, false);
  if (!basic.body.ok) assert.equal(basic.body.code, 'VALIDATION_ERROR');

  const overMessage = await handleInquiryRequest(
    'POST',
    { ...validPayload, message: 'x'.repeat(5001) },
    {}
  );
  assert.equal(overMessage.status, 400);

  const overName = await handleInquiryRequest(
    'POST',
    { ...validPayload, fullName: 'A'.repeat(201) },
    {}
  );
  assert.equal(overName.status, 400);

  const overEmail = await handleInquiryRequest(
    'POST',
    { ...validPayload, email: `${'a'.repeat(245)}@example.com` },
    {}
  );
  assert.equal(overEmail.status, 400);

  const overPhone = await handleInquiryRequest(
    'POST',
    { ...validPayload, phone: '1'.repeat(41) },
    {}
  );
  assert.equal(overPhone.status, 400);
});

test('handleInquiryRequest silently accepts honeypot submission without calling fetch', async () => {
  let fetchCalls = 0;
  const mockFetch = async () => {
    fetchCalls += 1;
    throw new Error('should not call fetch');
  };

  const result = await handleInquiryRequest(
    'POST',
    { ...validPayload, website: 'https://bot.example' },
    { RESEND_API_KEY: 're_test_key' },
    mockFetch
  );
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.equal(fetchCalls, 0);
});

test('handleInquiryRequest returns 503 TRANSPORT_UNCONFIGURED when no mail keys are set', async () => {
  const result = await handleInquiryRequest('POST', validPayload, {});
  assert.equal(result.status, 503);
  assert.equal(result.body.ok, false);
  if (!result.body.ok) {
    assert.equal(result.body.code, 'TRANSPORT_UNCONFIGURED');
  }
});

test('handleInquiryRequest forwards via Resend with AbortSignal and handles upstream failure', async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, init });
    return {
      ok: true,
      status: 200,
      json: async () => ({ id: 'email_123' }),
    };
  };

  const result = await handleInquiryRequest(
    'POST',
    validPayload,
    { RESEND_API_KEY: 're_test_123' },
    mockFetch
  );

  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  if (result.body.ok) assert.equal(result.body.provider, 'resend');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  assert.ok(calls[0].init.signal, 'Resend fetch must receive an AbortSignal timeout');
  const sentBody = JSON.parse(calls[0].init.body);
  assert.equal(sentBody.reply_to, validPayload.email);
  assert.deepEqual(sentBody.to, ['info@hetmas.com']);

  const failedResend = await handleInquiryRequest(
    'POST',
    validPayload,
    { RESEND_API_KEY: 're_test_123' },
    async () => ({ ok: false, status: 500, json: async () => ({ error: 'boom' }) })
  );
  assert.equal(failedResend.status, 502);

  const thrownResend = await handleInquiryRequest(
    'POST',
    validPayload,
    { RESEND_API_KEY: 're_test_123' },
    async () => {
      throw new Error('timeout');
    }
  );
  assert.equal(thrownResend.status, 502);
});

test('handleInquiryRequest forwards via Web3Forms, strips CRLF, requires success:true, and passes AbortSignal', async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, init });
    return {
      ok: true,
      status: 200,
      json: async () => ({ success: true }),
    };
  };

  const result = await handleInquiryRequest(
    'POST',
    { ...validPayload, fullName: 'Ama\r\nBcc:evil@example.com' },
    { WEB3FORMS_ACCESS_KEY: 'w3f_test_123' },
    mockFetch
  );

  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.ok(calls[0].init.signal, 'Web3Forms fetch must receive an AbortSignal timeout');
  const sentBody = JSON.parse(calls[0].init.body);
  assert.equal(/[\r\n]/.test(sentBody.from_name), false, 'from_name must strip CR/LF');

  // Web3Forms HTTP 200 with missing success:true (e.g. WAF HTML or {}) must NOT fake delivery
  const nonJson200 = await handleInquiryRequest(
    'POST',
    validPayload,
    { WEB3FORMS_ACCESS_KEY: 'w3f_test_123' },
    async () => ({
      ok: true,
      status: 200,
      json: async () => {
        throw new Error('Unexpected token <');
      },
    })
  );
  assert.equal(nonJson200.status, 502);
  assert.equal(nonJson200.body.ok, false);

  const missingSuccess200 = await handleInquiryRequest(
    'POST',
    validPayload,
    { WEB3FORMS_ACCESS_KEY: 'w3f_test_123' },
    async () => ({
      ok: true,
      status: 200,
      json: async () => ({}),
    })
  );
  assert.equal(missingSuccess200.status, 502);
  assert.equal(missingSuccess200.body.ok, false);

  const falseSuccess200 = await handleInquiryRequest(
    'POST',
    validPayload,
    { WEB3FORMS_ACCESS_KEY: 'w3f_test_123' },
    async () => ({
      ok: true,
      status: 200,
      json: async () => ({ success: false }),
    })
  );
  assert.equal(falseSuccess200.status, 502);
});

test('default Vercel handler catches throwing req.body getter, enforces 413 byte cap, and sets Allow/Cache-Control headers', async () => {
  // 1. Throwing req.body getter (Vercel lazy JSON parser on malformed JSON)
  const throwingReq = {
    method: 'POST',
    get body() {
      throw new SyntaxError('Invalid JSON');
    },
  };
  const resThrow = createMockRes();
  await inquiryHandler(throwingReq, resThrow);
  assert.equal(resThrow.result.statusCode, 400);
  assert.equal(resThrow.result.headers['cache-control'], 'no-store');
  assert.equal(resThrow.result.body.code, 'VALIDATION_ERROR');

  // 2. Method not allowed sets Allow: POST and Cache-Control: no-store
  const resGet = createMockRes();
  await inquiryHandler({ method: 'GET' }, resGet);
  assert.equal(resGet.result.statusCode, 405);
  assert.equal(resGet.result.headers['allow'], 'POST');
  assert.equal(resGet.result.headers['cache-control'], 'no-store');

  // 3. Oversized streaming UTF-8 body (> 64 KB) returns 413
  const streamReq = new EventEmitter();
  streamReq.method = 'POST';
  const resBig = createMockRes();
  const pending = inquiryHandler(streamReq, resBig);
  // 33,000 multi-byte emojis (> 130 KB UTF-8 bytes)
  streamReq.emit('data', Buffer.from('€'.repeat(25000), 'utf8'));
  streamReq.emit('end');
  await pending;
  assert.equal(resBig.result.statusCode, 413);
  assert.equal(resBig.result.body.code, 'PAYLOAD_TOO_LARGE');
});
