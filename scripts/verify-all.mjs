import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const failures = [];

function check(name, passed, detail = '') {
  if (passed) {
    console.log(`PASS  ${name}`);
  } else {
    console.error(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
    failures.push(`${name}: ${detail}`);
  }
}

function walkFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, exts, out);
    else if (exts.some((ext) => entry.name.endsWith(ext))) out.push(full);
  }
  return out;
}

// 1. TypeScript (src + api) + Vite build (modern + legacy)
try {
  execSync('npm run build', { stdio: 'inherit', cwd: root });
  check('TypeScript check (src/) & Vite build', true);
} catch {
  check('TypeScript check (src/) & Vite build', false, 'npm run build exited non-zero');
}

try {
  execSync(
    'npx tsc --noEmit --strict --noUnusedLocals --noUnusedParameters --noFallthroughCasesInSwitch --isolatedModules --skipLibCheck --target ES2020 --module ESNext --moduleResolution bundler api/inquiry.ts',
    { stdio: 'inherit', cwd: root }
  );
  check('TypeScript strict check (api/inquiry.ts)', true);
} catch {
  check('TypeScript strict check (api/inquiry.ts)', false, 'api/inquiry.ts failed strict tsc');
}

// 2. Compiled dist/ HTML & CSS legacy compatibility audit
const distHtmlPath = path.join(root, 'dist', 'index.html');
const distAssetsDir = path.join(root, 'dist', 'assets');
if (fs.existsSync(distHtmlPath) && fs.existsSync(distAssetsDir)) {
  const html = fs.readFileSync(distHtmlPath, 'utf8');
  const cssFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.css'));
  const css = cssFiles.map((f) => fs.readFileSync(path.join(distAssetsDir, f), 'utf8')).join('\n');

  check('dist/index.html emits legacy nomodule scripts', html.includes('nomodule'));
  check('dist/index.html contains <noscript> fallback', html.includes('<noscript>'));
  check(
    'dist/index.html has zero em/en dash punctuation',
    !/[\u2014\u2013]|&(?:mdash|ndash);|&#(?:8212|8211|x2014|x2013);/i.test(html)
  );
  check('dist CSS has zero CSS Color 4 rgb-slash syntax', !/rgb\(\s*\d+\s+\d+\s+\d+\s*\//.test(css));
  check('dist CSS has zero 8-digit hex colors', !/#[0-9a-fA-F]{8}\b/.test(css));
  check('dist CSS has zero display:grid / inline-grid', !/display\s*:\s*(?:inline-)?grid\b/.test(css));
  check('dist CSS has zero flex/grid gap property', !/[;{]\s*(?:row-|column-|grid-)?gap\s*:/.test(css));
  check('dist CSS has zero inset:0', !/[;{]\s*inset\s*:/.test(css));
  check(
    'dist CSS has zero --tw-*-opacity vars',
    !css.includes('--tw-bg-opacity') &&
      !css.includes('--tw-text-opacity') &&
      !css.includes('--tw-border-opacity') &&
      !css.includes('--tw-placeholder-opacity')
  );
} else {
  check('dist/ build artifacts exist', false, 'dist/index.html or dist/assets missing');
}

// 3. Source-level regressions, a11y & banned-synonym checks
const srcFiles = walkFiles(path.join(root, 'src'), ['.ts', '.tsx', '.css']);
const bannedTerms = [
  'ServiceOffering',
  'CapabilityCategory',
  'BusinessUnit',
  'ServiceCategory',
  'DisciplineGroup',
  'SectorFilter',
  'ScopeBlock',
  'WorkPackage',
  'DeliverableGroup',
  'CompanyMetadata',
  'OrgProfile',
  'SiteConfig',
  'DeliveryPhase',
  'WorkflowStage',
  'ProjectMilestone',
  'CompanyPrinciple',
  'GuidingEthos',
  'CorporatePillar',
  'ClientSectors',
  'MarketVerticals',
  'ServedMarkets',
  'SafetyHazards',
  'CriticalControls',
  'PermitActivities',
  'LeadershipTeam',
  'OrgChartRoles',
  'StaffPositions',
  'Certifications',
  'LegalPermits',
  'VendorCredentials',
  'LeadSubmission',
  'QuoteRequestDTO',
  'TenderApplication',
];

const sourceHits = [];
let hasUnderConstructionLeftovers = false;
let hasUnguardedShowModal = false;
let hasBannedFlexGap = false;
let hasBannedGridClass = false;
let hasChromeHeadingOne = false;
let hasLowContrastBorder = false;
let hasThickSideBorder = false;
let hasMarkSvgIcon = false;
let hasBrokenImageRef = false;
let hasMobileOverflowGutter = false;
let hasAiDashPunctuation = false;

const copyAuditFiles = [
  path.join(root, 'index.html'),
  ...srcFiles,
  ...walkFiles(path.join(root, 'api'), ['.ts']),
];

for (const file of copyAuditFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const content = fs.readFileSync(file, 'utf8');
  if (/[\u2014\u2013]|&(?:mdash|ndash);|&#(?:8212|8211|x2014|x2013);|\\u201[34]/i.test(content)) {
    hasAiDashPunctuation = true;
    sourceHits.push(`em/en dash punctuation in ${rel}`);
  }
}

for (const file of srcFiles) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const content = fs.readFileSync(file, 'utf8');

  if (
    content.includes('hetmas-hazard-bar') ||
    content.includes('progress-sheen') ||
    content.includes('hetmas-blueprint-grid')
  ) {
    hasUnderConstructionLeftovers = true;
    sourceHits.push(`under-construction CSS leftover in ${rel}`);
  }
  if (/\.showModal\s*\(/.test(content)) {
    hasUnguardedShowModal = true;
    sourceHits.push(`native showModal() usage in ${rel}`);
  }
  if ((file.endsWith('.tsx') || file.endsWith('.css')) && /\b(?:gap|gap-x|gap-y)-(?:[0-9[]|px\b)/.test(content)) {
    hasBannedFlexGap = true;
    sourceHits.push(`Tailwind gap-* class in ${rel}`);
  }
  if (file.endsWith('.tsx') && /\bgrid-cols-[0-9[]/.test(content)) {
    hasBannedGridClass = true;
    sourceHits.push(`Tailwind grid-cols-* class in ${rel}`);
  }
  if (
    (rel === 'src/components/Header.tsx' || rel === 'src/components/Footer.tsx') &&
    /<h1[\s>]/.test(content)
  ) {
    hasChromeHeadingOne = true;
    sourceHits.push(`<h1> inside chrome/drawer component ${rel}`);
  }
  if (file.endsWith('.tsx') && /border-\[#C2CEDB\]/i.test(content)) {
    hasLowContrastBorder = true;
    sourceHits.push(`low-contrast interactive border-[#C2CEDB] in ${rel}`);
  }
  if (file.endsWith('.tsx') && /\bborder-[lr]-(?:2|4|8)\b/.test(content)) {
    hasThickSideBorder = true;
    sourceHits.push(`craft-floor thick side border (border-l/r > 1px) in ${rel}`);
  }
  if (rel === 'src/components/HetmasMark.tsx' && /<svg[\s>]/.test(content)) {
    hasMarkSvgIcon = true;
    sourceHits.push('unexpected SVG logo icon inside HetmasMark.tsx');
  }
  if (content.includes('/images/hero-engineering') || content.includes('/images/plant-operations')) {
    hasBrokenImageRef = true;
    sourceHits.push(`removed AI image reference in ${rel}`);
  }
  if (file.endsWith('.tsx') && /(?:^|[\s"'`])-mx-(?:6|8|10|12)\b/.test(content)) {
    hasMobileOverflowGutter = true;
    sourceHits.push(`unprefixed mobile overflow negative margin (-mx-6+) in ${rel}`);
  }
  for (const term of bannedTerms) {
    if (new RegExp(`\\b${term}\\b`).test(content)) {
      sourceHits.push(`banned synonym "${term}" in ${rel}`);
    }
  }
}

check('Zero under-construction CSS leftovers in src/', !hasUnderConstructionLeftovers, sourceHits.join('; '));
check('Zero native showModal() usage in src/', !hasUnguardedShowModal, sourceHits.join('; '));
check('Zero Tailwind gap-* classes in src/', !hasBannedFlexGap, sourceHits.join('; '));
check('Zero Tailwind grid-cols-* classes in src/**/*.tsx', !hasBannedGridClass, sourceHits.join('; '));
check('Zero <h1> inside Header/Drawer/Footer chrome', !hasChromeHeadingOne, sourceHits.join('; '));
check('Zero low-contrast border-[#C2CEDB] on interactive controls', !hasLowContrastBorder, sourceHits.join('; '));
check('Zero thick side-accent borders (border-l/r > 1px)', !hasThickSideBorder, sourceHits.join('; '));
check('HetmasMark renders clean wordmark without logo icon', !hasMarkSvgIcon, sourceHits.join('; '));
check('Zero removed AI image references in src/', !hasBrokenImageRef, sourceHits.join('; '));
check('Zero unprefixed mobile overflow negative margins (-mx-6+)', !hasMobileOverflowGutter, sourceHits.join('; '));
check(
  'Zero em/en dash punctuation in index.html, src/, and api/',
  !hasAiDashPunctuation,
  sourceHits.filter((h) => h.startsWith('em/en dash')).join('; ')
);
check(
  'Zero docs/DOMAIN.md banned synonyms in src/',
  sourceHits.filter((h) => h.startsWith('banned synonym')).length === 0,
  sourceHits.filter((h) => h.startsWith('banned synonym')).join('; ')
);

// 4. Unit & API handler tests
const testFile = path.join(root, 'scripts', 'verify-all.test.mjs');
if (fs.existsSync(testFile)) {
  try {
    execSync('node --test scripts/verify-all.test.mjs', { stdio: 'inherit', cwd: root });
    check('Unit & API handler tests', true);
  } catch {
    check('Unit & API handler tests', false, 'node --test failed');
  }
}

if (failures.length > 0) {
  console.error(`\nVerification FAILED (${failures.length} checks).`);
  process.exit(1);
}
console.log('\nAll deterministic verification checks PASSED.');
