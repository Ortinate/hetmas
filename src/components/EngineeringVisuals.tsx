import type { ServiceClusterId } from '../data/companyProfile';

const COMPASS_TICKS = Array.from({ length: 48 }, (_, i) => {
  const angle = (i * 7.5 * Math.PI) / 180;
  const isMajor = i % 4 === 0;
  const r1 = isMajor ? 98 : 103;
  const r2 = 109;
  return {
    key: i,
    isMajor,
    x1: Number((240 + Math.cos(angle) * r1).toFixed(2)),
    y1: Number((140 + Math.sin(angle) * r1).toFixed(2)),
    x2: Number((240 + Math.cos(angle) * r2).toFixed(2)),
    y2: Number((140 + Math.sin(angle) * r2).toFixed(2)),
  };
});

const HSEQ_PILLARS = [
  { code: '01', title: 'JSA & Risk Plan', note: 'Task hazard & method controls' },
  { code: '02', title: 'Permit to Work', note: 'Confined space & hot work' },
  { code: '03', title: 'Gas & PPE Systems', note: 'Atmosphere & height safety' },
  { code: '04', title: 'QA & Calibration', note: 'ISO/IEC 17025 lab records' },
];

/**
 * Obsidian architectural 30-degree isometric engineering schematic plate:
 * high-contrast luminous linework, layered steel pipe-rack bay, process vessel,
 * animated flow manifold, and crisp HTML technical caption strip.
 * Pure SVG 1.1 (Android 5+ / Chrome 49+ / iOS 10+ safe).
 */
export function HeroSchematicVisual() {
  return (
    <div
      className="hetmas-dark-surface rounded-2xl border border-[#232830] overflow-hidden"
      aria-hidden="true"
    >
      <div className="px-4 sm:px-5 pt-4 pb-2.5 border-b border-[#222730] flex flex-wrap items-center justify-between text-xs font-mono-num">
        <span className="text-[#E6ECF5] font-medium mr-3 mb-1">SMPP &middot; Industrial Systems</span>
        <span className="text-[#7DD3FC] mb-1">Atuabo, GH</span>
      </div>

      <div className="px-3 py-3 sm:px-5 sm:py-4">
        <svg
          viewBox="0 0 560 340"
          width="560"
          height="340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
        >
          <defs>
            {/* Subtle dark dot-matrix engineering field */}
            <pattern id="hetmas-dark-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.9" fill="#2A313D" />
            </pattern>

            {/* Ambient cool engineering rim glow behind facility */}
            <radialGradient id="hetmas-iso-ambient" cx="54%" cy="50%" r="48%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#1B4965" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#111315" stopOpacity="0" />
            </radialGradient>

            {/* Metallic dark-steel cylinder gradient for process vessel */}
            <linearGradient id="hetmas-dark-vessel" x1="312" y1="96" x2="404" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2A3442" />
              <stop offset="35%" stopColor="#1D2430" />
              <stop offset="75%" stopColor="#151A22" />
              <stop offset="100%" stopColor="#222A36" />
            </linearGradient>

            {/* Subtle glass-steel deck fill */}
            <linearGradient id="hetmas-deck-sheen" x1="138" y1="92" x2="296" y2="176" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.04" />
            </linearGradient>

            {/* Foundation top slab tonal gradient */}
            <linearGradient id="hetmas-slab-top" x1="112" y1="228" x2="452" y2="228" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1A2029" />
              <stop offset="50%" stopColor="#202834" />
              <stop offset="100%" stopColor="#171C24" />
            </linearGradient>
          </defs>

          {/* Dot-matrix backdrop + soft ambient radial highlight */}
          <rect x="0" y="0" width="560" height="340" rx="8" fill="url(#hetmas-dark-dots)" />
          <ellipse cx="290" cy="182" rx="220" ry="126" fill="url(#hetmas-iso-ambient)" />

          {/* Architectural isometric extension lines */}
          <g stroke="#2C3442" strokeWidth="1" strokeDasharray="3 5">
            <line x1="48" y1="196" x2="112" y2="233" />
            <line x1="448" y1="233" x2="514" y2="195" />
            <line x1="280" y1="22" x2="280" y2="135" />
          </g>

          {/* Extruded Isometric Concrete Foundation Plinth */}
          <polygon
            points="280,135 448,233 280,331 112,233"
            fill="url(#hetmas-slab-top)"
            stroke="#3A4454"
            strokeWidth="1.2"
          />
          <polygon
            points="112,233 280,331 280,340 112,242"
            fill="#161B23"
            stroke="#323B49"
            strokeWidth="1"
          />
          <polygon
            points="280,331 448,233 448,242 280,340"
            fill="#0D1016"
            stroke="#323B49"
            strokeWidth="1"
          />

          {/* Subtle plinth datum seams */}
          <g stroke="#29313E" strokeWidth="1">
            <line x1="196" y1="184" x2="364" y2="282" />
            <line x1="364" y1="184" x2="196" y2="282" />
          </g>

          {/* LEFT: Multi-Tier Structural Steel Pipe-Rack Bay */}
          <polygon
            points="234,162 294,197 198,253 138,218"
            fill="#151A22"
            stroke="#3B4554"
            strokeWidth="1"
          />

          {/* Shaded vertical steel facade walls */}
          <polygon points="138,122 198,157 198,253 138,218" fill="#7DD3FC" fillOpacity="0.05" />
          <polygon points="198,157 294,101 294,197 198,253" fill="#FFFFFF" fillOpacity="0.04" />

          {/* Mid-level grated access platform */}
          <polygon
            points="234,114 294,149 198,205 138,170"
            fill="#1D2430"
            fillOpacity="0.82"
            stroke="#5C687A"
            strokeWidth="1.1"
          />

          {/* Upper structural steel deck */}
          <polygon
            points="234,66 294,101 198,157 138,122"
            fill="url(#hetmas-deck-sheen)"
            stroke="#E6ECF5"
            strokeWidth="1.4"
          />

          {/* Primary structural steel columns */}
          <g stroke="#E6ECF5" strokeWidth="1.6" strokeLinecap="round">
            <line x1="234" y1="66" x2="234" y2="162" strokeOpacity="0.35" />
            <line x1="138" y1="122" x2="138" y2="218" />
            <line x1="294" y1="101" x2="294" y2="197" />
            <line x1="198" y1="157" x2="198" y2="253" />
          </g>

          {/* Precision structural cross-bracing */}
          <g stroke="#64748B" strokeWidth="1.05" strokeLinecap="round">
            <line x1="138" y1="170" x2="198" y2="253" />
            <line x1="198" y1="205" x2="138" y2="218" />
            <line x1="198" y1="205" x2="294" y2="197" />
            <line x1="294" y1="149" x2="198" y2="253" />
            <line x1="138" y1="122" x2="198" y2="205" />
            <line x1="198" y1="157" x2="294" y2="149" />
          </g>

          {/* RIGHT: Cylindrical Process Pressure Vessel */}
          <ellipse cx="362" cy="212" rx="50" ry="28" fill="#090B0E" fillOpacity="0.55" />

          {/* Main metallic cylindrical shell */}
          <path
            d="M 312 96 L 312 206 A 46 26 0 0 0 404 206 L 404 96 Z"
            fill="url(#hetmas-dark-vessel)"
            stroke="#DCE4EF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Domed pressure head */}
          <path
            d="M 312 96 A 46 26 0 0 1 404 96"
            fill="#232B38"
            stroke="#DCE4EF"
            strokeWidth="1.5"
          />
          <ellipse cx="358" cy="96" rx="46" ry="26" fill="#1F2733" stroke="#94A3B8" strokeWidth="1.2" />

          {/* Structural stiffener bands & weld seam */}
          <path d="M 312 134 A 46 26 0 0 0 404 134" stroke="#4B5768" strokeWidth="1.1" fill="none" />
          <path d="M 312 172 A 46 26 0 0 0 404 172" stroke="#4B5768" strokeWidth="1.1" fill="none" />
          <line x1="344" y1="120" x2="344" y2="230" stroke="#4B5768" strokeWidth="0.9" strokeDasharray="4 4" />

          {/* Top PSV nozzle & flange collar */}
          <ellipse cx="358" cy="94" rx="14" ry="8" fill="#18202B" stroke="#7DD3FC" strokeWidth="1.3" />
          <rect x="352" y="68" width="12" height="24" fill="#18202B" stroke="#7DD3FC" strokeWidth="1.3" />
          <ellipse cx="358" cy="68" rx="9" ry="5" fill="#7DD3FC" />

          {/* PRIMARY PROCESS PIPING MANIFOLD (Base + Animated Flow Signal) */}
          <g stroke="#3B6E8C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 358 66 L 358 46 L 260 103 L 260 124" />
            <path d="M 226 237 L 288 273 L 336 245 L 336 220" />
          </g>
          {/* Animated crisp luminous flow overlay (respects prefers-reduced-motion) */}
          <g stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="hetmas-pipe-flow">
            <path d="M 358 66 L 358 46 L 260 103 L 260 124" />
            <path d="M 226 237 L 288 273 L 336 245 L 336 220" />
          </g>

          {/* Secondary parallel return pipe */}
          <path
            d="M 374 90 L 374 58 L 276 115 L 276 134"
            stroke="#526073"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Precision Isometric Metering & Flange Reticle */}
          <g transform="translate(288, 273)">
            <circle cx="0" cy="0" r="19" fill="#111315" stroke="#475569" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="11" fill="#18222F" stroke="#7DD3FC" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="3.2" fill="#FFFFFF" />
          </g>

          {/* Architectural structural corner anchor nodes */}
          <g fill="#111315" stroke="#E6ECF5" strokeWidth="1.5">
            <circle cx="138" cy="122" r="3.2" />
            <circle cx="198" cy="157" r="3.2" />
            <circle cx="294" cy="101" r="3.2" />
          </g>

          {/* Clean frame corner registration marks */}
          <g stroke="#3A4454" strokeWidth="1.2">
            <path d="M 14 26 V 14 H 26" />
            <path d="M 534 14 H 546 V 26" />
            <path d="M 14 314 V 326 H 26" />
            <path d="M 534 326 H 546 V 314" />
          </g>
        </svg>
      </div>

      {/* Crisp Real HTML Metadata Footer (never tiny shrunken SVG text) */}
      <div className="px-4 sm:px-5 pt-3.5 pb-2.5 border-t border-[#222730] flex flex-wrap items-center justify-between text-xs text-[#A6B1C2]">
        <span className="mr-3 mb-1">Structural Steel &middot; Process Piping &middot; PSV Systems</span>
        <span className="font-mono-num text-[#E6ECF5] mb-1">ISO-Aligned Execution</span>
      </div>
    </div>
  );
}

/**
 * Executive Obsidian HSEQ Safety Control System Panel:
 * High-contrast 48-tick rotating radial safety compass + faceted architectural shield
 * paired with a clean responsive 2x2 HTML governance legend underneath.
 */
export function HseqSafetyVisual() {
  return (
    <div
      className="hetmas-dark-surface rounded-2xl border border-[#232830] overflow-hidden"
      aria-hidden="true"
    >
      <div className="px-4 sm:px-6 pt-4 pb-3 border-b border-[#222730] flex flex-wrap items-center justify-between text-xs font-mono-num">
        <span className="text-[#E6ECF5] font-medium mr-3 mb-1">HSEQ Governance Architecture</span>
        <span className="text-[#7DD3FC] mb-1">Zero-Harm Standard</span>
      </div>

      <div className="px-4 pt-5 pb-4">
        <svg
          viewBox="0 0 480 280"
          width="480"
          height="280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
        >
          <defs>
            <radialGradient id="hetmas-safety-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#1B4965" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#111315" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="hetmas-shield-left" x1="210" y1="102" x2="240" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            <linearGradient id="hetmas-shield-right" x1="240" y1="102" x2="270" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#2B6CB0" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal & vertical engineering crosshairs */}
          <g stroke="#222833" strokeWidth="1">
            <line x1="24" y1="140" x2="456" y2="140" />
            <line x1="240" y1="12" x2="240" y2="268" />
          </g>

          {/* Ambient luminous halo */}
          <circle cx="240" cy="140" r="126" fill="url(#hetmas-safety-core-glow)" />

          {/* Outer precision ring */}
          <circle cx="240" cy="140" r="114" stroke="#2D3543" strokeWidth="1.2" />

          {/* 48 mathematically calibrated radial ticks */}
          <g strokeLinecap="round">
            {COMPASS_TICKS.map((tick) => (
              <line
                key={tick.key}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={tick.isMajor ? '#7DD3FC' : '#3E4858'}
                strokeWidth={tick.isMajor ? '1.6' : '1'}
              />
            ))}
          </g>

          {/* Slowly rotating precision orbital ring (disabled under prefers-reduced-motion) */}
          <g className="hetmas-orbit-slow">
            <circle
              cx="240"
              cy="140"
              r="86"
              stroke="#475569"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M 240 54 A 86 86 0 0 1 326 140"
              stroke="#7DD3FC"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 240 226 A 86 86 0 0 1 154 140"
              stroke="#E6ECF5"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="240" cy="54" r="3.5" fill="#7DD3FC" />
            <circle cx="240" cy="226" r="3.5" fill="#FFFFFF" />
          </g>

          {/* Inner dark machined core disc */}
          <circle cx="240" cy="140" r="60" fill="#161B23" stroke="#364152" strokeWidth="1.5" />
          <circle cx="240" cy="140" r="50" fill="#111315" stroke="#272F3C" strokeWidth="1" />

          {/* Faceted dual-tone luminous safety shield */}
          <path
            d="M 240 102 L 210 113 V 141 C 210 161 223 176 240 182 Z"
            fill="url(#hetmas-shield-left)"
          />
          <path
            d="M 240 102 L 270 113 V 141 C 270 161 257 176 240 182 Z"
            fill="url(#hetmas-shield-right)"
          />
          {/* Crisp dark verification check cut inside shield */}
          <path
            d="M 227 142 L 236 151 L 254 131"
            stroke="#111315"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle cardinal telemetry extension dots */}
          <g stroke="#3A4454" strokeWidth="1">
            <line x1="72" y1="140" x2="126" y2="140" />
            <line x1="354" y1="140" x2="408" y2="140" />
          </g>
          <circle cx="72" cy="140" r="3" fill="#7DD3FC" />
          <circle cx="408" cy="140" r="3" fill="#7DD3FC" />
        </svg>
      </div>

      {/* Responsive 2x2 Real HTML Governance Matrix (universal flexbox) */}
      <div className="border-t border-[#222730] px-4 sm:px-5 py-4">
        <div className="flex flex-wrap sm:-mx-2">
          {HSEQ_PILLARS.map((pillar) => (
            <div key={pillar.code} className="w-full sm:w-1/2 sm:px-2 py-2">
              <div className="flex items-baseline">
                <span className="font-mono-num text-[11px] font-medium text-[#7DD3FC] mr-2 shrink-0">
                  {pillar.code}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#FFFFFF] leading-snug">
                  {pillar.title}
                </span>
              </div>
              <p className="mt-0.5 pl-6 text-xs text-[#A6B1C2] leading-snug">{pillar.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Obsidian Instrument Calibration & Set-Pressure Verification Curve Panel.
 */
export function CalibrationDialVisual() {
  return (
    <div
      className="hetmas-dark-surface rounded-2xl border border-[#232830] p-5 sm:p-6"
      aria-hidden="true"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="mb-4 sm:mb-0 sm:pr-6">
          <div className="flex items-center">
            <span className="font-display font-semibold text-base text-[#FFFFFF]">
              Traceable Calibration
            </span>
          </div>
          <p className="mt-1.5 text-xs sm:text-sm text-[#A6B1C2] leading-relaxed">
            PSV set-pressure verification &amp; portable gas detector testing via ISO/IEC 17025
            accredited partner laboratories.
          </p>
        </div>

        <div className="w-full sm:w-[216px] shrink-0 bg-[#181D25] border border-[#2A3240] rounded-xl p-2.5">
          <svg
            viewBox="0 0 200 72"
            width="200"
            height="72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block"
          >
            <defs>
              <linearGradient id="hetmas-curve-fill" x1="0" y1="14" x2="0" y2="62" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Specification tolerance band */}
            <rect x="8" y="16" width="184" height="20" fill="#7DD3FC" fillOpacity="0.08" />
            <line x1="8" y1="16" x2="192" y2="16" stroke="#7DD3FC" strokeWidth="0.9" strokeDasharray="3 3" strokeOpacity="0.55" />
            <line x1="8" y1="36" x2="192" y2="36" stroke="#7DD3FC" strokeWidth="0.9" strokeDasharray="3 3" strokeOpacity="0.55" />

            {/* Baseline scale */}
            <line x1="8" y1="60" x2="192" y2="60" stroke="#333D4D" strokeWidth="1" />
            <g stroke="#4E5B70" strokeWidth="1">
              <line x1="26" y1="57" x2="26" y2="63" />
              <line x1="60" y1="57" x2="60" y2="63" />
              <line x1="94" y1="57" x2="94" y2="63" />
              <line x1="128" y1="57" x2="128" y2="63" />
              <line x1="162" y1="57" x2="162" y2="63" />
            </g>

            {/* Area fill under calibrated curve */}
            <path
              d="M 10 58 C 40 57, 58 49, 82 34 C 102 22, 120 22, 140 26 C 158 29, 174 27, 190 26 L 190 60 L 10 60 Z"
              fill="url(#hetmas-curve-fill)"
            />

            {/* Crisp luminous response curve */}
            <path
              d="M 10 58 C 40 57, 58 49, 82 34 C 102 22, 120 22, 140 26 C 158 29, 174 27, 190 26"
              stroke="#7DD3FC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Verified set-point reticle */}
            <line x1="140" y1="8" x2="140" y2="60" stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="2 3" />
            <circle cx="140" cy="26" r="6" fill="#111315" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="140" cy="26" r="2.4" fill="#7DD3FC" />
          </svg>

          <div className="mt-1.5 px-1 flex items-center justify-between text-[11px] font-mono-num">
            <span className="text-[#94A3B8] mr-2">TOLERANCE BAND</span>
            <span className="text-[#7DD3FC] font-semibold">VERIFIED</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Four crisp dual-tone isometric architectural emblems representing Hetmas's 4 service clusters.
 */
export function DisciplineVisualMark({
  clusterId,
}: {
  clusterId: Exclude<ServiceClusterId, 'all'>;
}) {
  return (
    <span
      className="w-11 h-11 rounded-xl bg-[#111315] inline-flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      {clusterId === 'engineering' && (
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
          <polygon points="16,5 26,10.5 16,16 6,10.5" fill="#1F2937" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="6,10.5 16,16 16,27 6,21.5" fill="#111315" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="16,16 26,10.5 26,21.5 16,27" fill="#1B3B55" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="16" y1="16" x2="26" y2="21.5" stroke="#7DD3FC" strokeWidth="1.4" />
          <circle cx="16" cy="16" r="2.2" fill="#7DD3FC" />
        </svg>
      )}

      {clusterId === 'access-lifting' && (
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
          <polygon points="16,5 26,25 6,25" fill="#1B2430" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="10" y1="17" x2="22" y2="17" stroke="#FFFFFF" strokeWidth="1.3" />
          <line x1="16" y1="6" x2="16" y2="22" stroke="#7DD3FC" strokeWidth="1.6" strokeDasharray="2 2" />
          <circle cx="16" cy="22" r="2.6" fill="#111315" stroke="#7DD3FC" strokeWidth="1.6" />
        </svg>
      )}

      {clusterId === 'industrial-hseq' && (
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
          <path d="M16 4 L7 7.8 V15.4 C7 21.1 10.9 25.5 16 27.5 Z" fill="#FFFFFF" />
          <path d="M16 4 L25 7.8 V15.4 C25 21.1 21.1 25.5 16 27.5 Z" fill="#7DD3FC" />
          <path
            d="M12.2 15.8 L14.9 18.5 L20.2 12.8"
            stroke="#111315"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {clusterId === 'logistics-commercial' && (
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
          <polygon points="12,8 20,12.5 12,17 4,12.5" fill="#1F2937" stroke="#FFFFFF" strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="4,12.5 12,17 12,24 4,19.5" fill="#111315" stroke="#FFFFFF" strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="12,17 20,12.5 20,19.5 12,24" fill="#1B3B55" stroke="#FFFFFF" strokeWidth="1.3" strokeLinejoin="round" />
          <path
            d="M20 15.5 H27 M24.2 12.5 L27.2 15.5 L24.2 18.5"
            stroke="#7DD3FC"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}
