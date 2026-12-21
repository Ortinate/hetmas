import { ArrowRight, MessageCircle } from 'lucide-react';
import { CalibrationDialVisual, HseqSafetyVisual } from '../components/EngineeringVisuals';
import {
  EXECUTION_STEPS,
  HSE_HIGH_RISK_AREAS,
  QUALITY_ASSURANCE_ITEMS,
  REGULATORY_COMPLIANCE_ITEMS,
} from '../data/companyProfile';
import { buildWhatsAppUrl } from '../lib/inquiryTransport';
import { AppLink } from '../lib/router';

export function HseqPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Hetmas Company Limited, I would like to discuss HSEQ, quality documentation, or tender prequalification.'
  );

  return (
    <div>
      {/* Light Editorial Page Header + Custom HSEQ Safety Diagram */}
      <section className="bg-[#FFFFFF] pt-14 sm:pt-20 pb-14 border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center">
          <div className="w-full lg:w-[50%] lg:pr-12">
            <h1 className="font-display font-semibold hetmas-display-page text-[#111315] max-w-3xl">
              HSEQ, Quality &amp; Delivery
            </h1>
            <p className="mt-4 text-[#525866] text-base sm:text-lg leading-relaxed max-w-2xl hetmas-body-pretty">
              Disciplined eight-stage project delivery backed by Job Safety Analysis, traceable
              calibration records, and Ghanaian statutory compliance.
            </p>
            <div className="mt-8">
              <CalibrationDialVisual />
            </div>
          </div>

          <div className="w-full lg:w-[50%] mt-10 lg:mt-0">
            <HseqSafetyVisual />
          </div>
        </div>
      </section>

      {/* 8-Stage Delivery Framework */}
      <section className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#111315] tracking-[-0.025em]">
              8-Stage Delivery Framework
            </h2>
            <p className="mt-3 text-base text-[#525866] leading-relaxed hetmas-body-pretty">
              Structured execution from requirement assessment through site work, inspection
              verification, documentation handover, and client review.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap md:-mx-6">
            {EXECUTION_STEPS.map((step, index) => {
              const stepNumber = String(index + 1).padStart(2, '0');
              return (
                <div key={step.code} className="w-full md:w-1/2 md:px-6 flex">
                  <article className="w-full py-6 border-b border-[#EBEBE8] flex items-start">
                    <span className="font-mono-num text-xs font-medium text-[#68707C] w-9 shrink-0 pt-1">
                      {stepNumber}
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-base sm:text-lg text-[#111315] leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                        {step.description}
                      </p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HSE & Quality Split */}
      <section className="bg-[#F7F7F5] py-16 lg:py-20 border-t border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-start">
          {/* Left: High-Risk Operational Controls */}
          <div className="w-full lg:w-1/2 lg:pr-10">
            <h2 className="font-display font-semibold text-2xl text-[#111315] tracking-[-0.02em]">
              High-Risk Operational Controls
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
              High-risk site activities are governed by task-specific Job Safety Analysis (JSA),
              approved method statements, rescue plans, and formal permit-to-work systems:
            </p>

            <ul className="mt-6 border-t border-[#E6E6E2]">
              {HSE_HIGH_RISK_AREAS.map((area) => (
                <li
                  key={area}
                  className="py-3.5 border-b border-[#E6E6E2] flex items-center text-sm sm:text-base text-[#111315]"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#111315] mr-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs sm:text-sm text-[#525866] leading-relaxed">
              Toolbox talks, PPE verification, equipment pre-use inspections, and emergency
              response coordination are enforced prior to task commencement.
            </p>
          </div>

          {/* Right: Quality & Traceability */}
          <div className="w-full lg:w-1/2 lg:pl-10 mt-10 lg:mt-0">
            <h2 className="font-display font-semibold text-2xl text-[#111315] tracking-[-0.02em]">
              Quality &amp; Traceability
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
              Technical execution, inspection testing, and vendor documentation are aligned with
              client specifications and applicable industry standards:
            </p>

            <ul className="mt-6 border-t border-[#E6E6E2]">
              {QUALITY_ASSURANCE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="py-3.5 border-b border-[#E6E6E2] flex items-start text-sm sm:text-base text-[#111315]"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#111315] mr-3.5 mt-2.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs sm:text-sm text-[#525866] leading-relaxed">
              Management system consultancy supports client alignment with ISO 9001, ISO 14001,
              and ISO 45001 requirements; specialist calibration certificates are issued directly
              by accredited performing laboratories.
            </p>
          </div>
        </div>
      </section>

      {/* Regulatory Standing */}
      <section className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#111315] tracking-[-0.025em]">
              Regulatory Standing &amp; Licensing
            </h2>
            <p className="mt-3 text-base text-[#525866] leading-relaxed hetmas-body-pretty">
              Operations across Ghana are maintained in standing with statutory bodies, sector
              regulators, and technical inspection requirements.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap md:-mx-6">
            {REGULATORY_COMPLIANCE_ITEMS.map((item, index) => (
              <div key={item} className="w-full md:w-1/2 md:px-6 flex">
                <div className="w-full py-4 border-b border-[#EBEBE8] flex items-start">
                  <span className="font-mono-num text-xs font-medium text-[#68707C] w-8 shrink-0 pt-0.5">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm sm:text-base text-[#111315] leading-relaxed">
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#F7F7F5] border border-[#EBEBE8] rounded-2xl p-6 sm:p-8">
            <p className="text-sm font-semibold text-[#111315]">
              Tender Prequalification &amp; Vendor Onboarding Records
            </p>
            <p className="mt-1.5 text-sm text-[#525866] leading-relaxed max-w-3xl">
              Statutory corporate registration documents, tax clearance standing, SSNIT records,
              and sector permits are provided directly on tender prequalification or formal vendor
              onboarding request.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-[#EBEBE8] flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display font-semibold text-xl text-[#111315]">
                Request HSEQ Documentation or Scope Support
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#525866] leading-relaxed">
                Need method statement support, calibration coordination, or statutory records for
                vendor prequalification? Reach our technical desk directly.
              </p>
            </div>

            <div className="mt-6 lg:mt-0 flex flex-col sm:flex-row sm:items-center shrink-0">
              <AppLink
                to="/contact"
                className="w-full sm:w-auto min-h-[48px] pressable inline-flex items-center justify-center text-center bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] rounded-full px-6 py-3 text-sm font-medium sm:mr-3 mb-3 sm:mb-0"
              >
                <span>Request quote or prequalification</span>
                <ArrowRight className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
              </AppLink>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] pressable inline-flex items-center justify-center border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315] rounded-full px-5 py-3 text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4 mr-2 shrink-0" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
