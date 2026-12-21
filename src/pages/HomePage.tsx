import { ArrowRight } from 'lucide-react';
import {
  DisciplineVisualMark,
  HeroSchematicVisual,
  HseqSafetyVisual,
} from '../components/EngineeringVisuals';
import {
  COMMERCIAL_VENTURES,
  COMPANY_INFO,
  EXECUTION_STEPS,
  HSE_HIGH_RISK_AREAS,
  INDUSTRIAL_DIVISIONS,
  SERVICE_CLUSTERS,
  SERVICE_DIVISIONS,
  TARGET_INDUSTRIES,
  type ServiceClusterId,
} from '../data/companyProfile';
import { buildWhatsAppUrl } from '../lib/inquiryTransport';
import { AppLink } from '../lib/router';

function formatTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

const CLUSTER_SUMMARIES: Record<string, string> = {
  engineering:
    'Civil, mechanical, electrical, SMPP fabrication, protective coating, and planned shutdown execution.',
  'access-lifting':
    'Industrial scaffolding, rope access, heavy rigging and crane lifting, and confined-space tank cleaning.',
  'industrial-hseq':
    'Oil and gas support, mining operations, HSEQ advisory, gas detector calibration, and waste services.',
  'logistics-commercial':
    'Haulage, equipment rentals, facility management, general procurement, and skilled manpower supply.',
};

const STANDARDS_ITEMS = [
  {
    title: `${EXECUTION_STEPS.length}-stage project delivery`,
    detail:
      'Structured progression from requirement assessment and mobilisation through inspection and handover.',
  },
  {
    title: 'High-risk operational controls',
    detail: `JSA, method statements, and permit-to-work governance across ${HSE_HIGH_RISK_AREAS.length} critical site activities.`,
  },
  {
    title: 'Traceable calibration coordination',
    detail:
      'Testing and calibration coordinated with qualified providers, including ISO/IEC 17025 accredited laboratories where required.',
  },
];

const HERO_FACTS = [
  {
    value: 'Atuabo, Ghana',
    label: 'Head office · Western Region',
  },
  {
    value: `Since ${COMPANY_INFO.yearIncorporated}`,
    label: 'Incorporated & in operation',
  },
  {
    value: `${SERVICE_DIVISIONS.length} Divisions`,
    label: `${INDUSTRIAL_DIVISIONS.length} industrial · ${COMMERCIAL_VENTURES.length} commercial`,
  },
  {
    value: `${TARGET_INDUSTRIES.length} Sectors`,
    label: 'Oil & gas, mining, energy & civil',
  },
];

export function HomePage() {
  const clusters = SERVICE_CLUSTERS.filter(
    (cluster): cluster is { id: Exclude<ServiceClusterId, 'all'>; label: string } =>
      cluster.id !== 'all'
  );
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Hetmas Company Limited, I would like to discuss a project or request a technical quote.'
  );

  return (
    <div>
      {/* Light-First Swiss Editorial Hero with Custom Engineering Schematic */}
      <section className="bg-[#FFFFFF] pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center animate-stage-reveal">
            <div className="w-full lg:w-[54%] lg:pr-12">
              <h1 className="font-display font-semibold hetmas-display-hero text-[#111315]">
                Engineering and industrial support built for Ghana.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#525866] leading-relaxed max-w-xl hetmas-body-pretty">
                Multidisciplinary engineering, SMPP fabrication, plant turnarounds, HSEQ, and
                logistics &mdash; operating from Atuabo since {COMPANY_INFO.yearIncorporated}.
              </p>

              <div className="mt-8 flex flex-wrap items-center">
                <AppLink
                  to="/services"
                  className="min-h-[48px] pressable hover-lift inline-flex items-center px-6 py-3 mr-5 mb-2 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium"
                >
                  <span>Explore services</span>
                  <ArrowRight className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
                </AppLink>

                <AppLink
                  to="/contact"
                  className="min-h-[44px] inline-flex items-center mb-2 text-sm font-medium text-[#111315] hover:text-[#525866] border-b border-[#111315] hover:border-[#525866] transition-colors"
                >
                  <span>Request a quote</span>
                </AppLink>
              </div>
            </div>

            <div className="w-full lg:w-[46%] mt-10 lg:mt-0 animate-stage-reveal animate-stage-delay-1">
              <HeroSchematicVisual />
            </div>
          </div>

          {/* Verified Company Fact Strip */}
          <div className="mt-14 sm:mt-16 pt-8 border-t border-[#E6E6E2] animate-stage-reveal animate-stage-delay-1">
            <div className="flex flex-wrap sm:-mx-4">
              {HERO_FACTS.map((fact) => (
                <div key={fact.value} className="w-full sm:w-1/2 lg:w-1/4 sm:px-4 mb-5 lg:mb-0">
                  <p className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.025em] text-[#111315] font-mono-num">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#525866] leading-snug">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities — Unboxed Editorial Hairline Rows */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28 border-t border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-14">
            <div className="max-w-xl mb-4 sm:mb-0">
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[#111315]">
                Capabilities
              </h2>
              <p className="mt-3 text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                {INDUSTRIAL_DIVISIONS.length} core industrial divisions across four disciplines,
                alongside {COMMERCIAL_VENTURES.length} dedicated commercial ventures.
              </p>
            </div>

            <AppLink
              to="/services"
              className="min-h-[44px] inline-flex items-center self-start sm:self-auto text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors shrink-0"
            >
              <span>All {SERVICE_DIVISIONS.length} divisions</span>
              <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="border-b border-[#E6E6E2]">
            {clusters.map((cluster, idx) => {
              const industrialItems = INDUSTRIAL_DIVISIONS.filter(
                (division) => division.cluster === cluster.id
              );
              const featured = industrialItems.slice(0, 3);

              return (
                <div
                  key={cluster.id}
                  className="group border-t border-[#E6E6E2] py-8 sm:py-10 flex flex-col lg:flex-row lg:items-start transition-colors hover:bg-[#FAFAF8] -mx-4 px-4 rounded-xl"
                >
                  <div className="w-full lg:w-[36%] lg:pr-8 mb-4 lg:mb-0 flex items-start">
                    <DisciplineVisualMark clusterId={cluster.id} />
                    <div className="ml-4 min-w-0">
                      <span className="font-mono-num text-xs font-medium text-[#68707C] block">
                        {formatTwoDigits(idx + 1)}
                      </span>
                      <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-[#111315] mt-1 leading-snug">
                        {cluster.label}
                      </h3>
                    </div>
                  </div>

                  <div className="w-full lg:w-[46%] lg:pr-8 mb-5 lg:mb-0">
                    <p className="text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                      {CLUSTER_SUMMARIES[cluster.id]}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center">
                      {featured.map((division, dIdx) => (
                        <span key={division.id} className="inline-flex items-center mr-3">
                          <AppLink
                            to={`/services/${division.id}`}
                            className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#1B4965] hover:text-[#111315] transition-colors"
                          >
                            {division.shortTitle}
                          </AppLink>
                          {dIdx < featured.length - 1 && (
                            <span
                              className="text-[#9AA1AC] ml-3 select-none"
                              aria-hidden="true"
                            >
                              &middot;
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="w-full lg:w-[18%] lg:text-right">
                    <AppLink
                      to={`/services?cluster=${cluster.id}`}
                      className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors"
                    >
                      <span>View {industrialItems.length}</span>
                      <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Operations & Delivery Framework Split (Structured Technical Workflow) */}
      <section className="bg-[#F7F7F5] py-20 lg:py-28 border-t border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-start">
            <div className="w-full lg:w-[46%] lg:pr-12 mb-12 lg:mb-0">
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[#111315]">
                Built around safety, precision, and accountability.
              </h2>

              <p className="mt-4 text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                Every assignment follows a structured delivery framework pairing risk-assessed site
                planning with traceable documentation and qualified supervision.
              </p>

              <div className="mt-8 border-b border-[#E2E2DE]">
                {STANDARDS_ITEMS.map((item) => (
                  <div key={item.title} className="border-t border-[#E2E2DE] py-5">
                    <h3 className="font-display font-semibold text-base text-[#111315]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#525866] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center">
                <AppLink
                  to="/hseq"
                  className="min-h-[44px] inline-flex items-center mr-6 mb-2 text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors"
                >
                  <span>HSEQ &amp; delivery standards</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
                </AppLink>

                <AppLink
                  to="/about"
                  className="min-h-[44px] inline-flex items-center mb-2 text-sm font-medium text-[#525866] hover:text-[#111315] transition-colors"
                >
                  <span>About Hetmas</span>
                </AppLink>
              </div>
            </div>

            {/* Custom HSEQ Safety Control Diagram */}
            <div className="w-full lg:w-[54%]">
              <HseqSafetyVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served — Asymmetric Editorial Directory */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-start">
            <div className="w-full lg:w-[34%] lg:pr-12 mb-10 lg:mb-0">
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[#111315]">
                Industries
              </h2>
              <p className="mt-3 text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                Supporting {TARGET_INDUSTRIES.length} industrial, energy, and public sectors across
                Ghana and West Africa.
              </p>
            </div>

            <div className="w-full lg:w-[66%] border-t border-[#EBEBE8]">
              <ol className="flex flex-wrap sm:-mx-4">
                {TARGET_INDUSTRIES.map((industry, index) => (
                  <li key={industry} className="w-full sm:w-1/2 sm:px-4">
                    <div className="flex items-baseline py-4 border-b border-[#EBEBE8]">
                      <span className="font-mono-num text-xs font-medium text-[#68707C] mr-4 shrink-0">
                        {formatTwoDigits(index + 1)}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#111315]">
                        {industry}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Inset Dark Editorial CTA */}
      <section className="bg-[#FFFFFF] pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="hetmas-dark-surface rounded-2xl px-5 sm:px-12 py-10 sm:py-16">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl mb-8 lg:mb-0 lg:pr-10">
                <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[#FFFFFF]">
                  Have a project or tender scope?
                </h2>
                <p className="mt-3 text-base text-[#C4C9D2] leading-relaxed hetmas-body-pretty">
                  Speak directly with our Atuabo team for technical proposals, shutdown
                  mobilisation, or vendor prequalification.
                </p>
              </div>

              <div className="flex flex-wrap items-center">
                <AppLink
                  to="/contact"
                  className="w-full sm:w-auto min-h-[48px] pressable hover-lift inline-flex items-center justify-center px-6 py-3 sm:mr-5 mb-3 lg:mb-0 rounded-full bg-[#FFFFFF] hover:bg-[#EAEAE6] text-[#111315] text-sm font-medium shrink-0"
                >
                  <span>Start an inquiry</span>
                  <ArrowRight className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
                </AppLink>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="min-h-[44px] inline-flex items-center mr-5 mb-2 lg:mb-0 text-sm font-medium font-mono-num text-[#E4E6EB] hover:text-[#FFFFFF] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center mb-2 lg:mb-0 text-sm font-medium text-[#E4E6EB] hover:text-[#FFFFFF] border-b border-[#8B929E] hover:border-[#FFFFFF] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
