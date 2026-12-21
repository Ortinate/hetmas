import { ArrowLeft, ArrowRight, Check, ChevronRight } from 'lucide-react';
import {
  COMPANY_INFO,
  SERVICE_CLUSTERS,
  SERVICE_DIVISIONS,
  type ServiceClusterId,
  type ServiceDivision,
  getDivisionBySlug,
} from '../data/companyProfile';
import { buildWhatsAppUrl } from '../lib/inquiryTransport';
import { AppLink } from '../lib/router';

export interface ServiceDetailPageProps {
  slug: string;
}

function formatTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

function getClusterLabel(clusterId: Exclude<ServiceClusterId, 'all'>): string {
  const found = SERVICE_CLUSTERS.find((cluster) => cluster.id === clusterId);
  return found ? found.label : clusterId;
}

function getRelatedDivisions(current: ServiceDivision): ServiceDivision[] {
  const related: ServiceDivision[] = [];

  const pushUnique = (candidates: ServiceDivision[]) => {
    for (let i = 0; i < candidates.length && related.length < 3; i += 1) {
      const candidate = candidates[i];
      if (candidate.id === current.id) continue;
      if (related.some((item) => item.id === candidate.id)) continue;
      related.push(candidate);
    }
  };

  pushUnique(
    SERVICE_DIVISIONS.filter(
      (item) => item.track === current.track && item.cluster === current.cluster
    )
  );
  pushUnique(SERVICE_DIVISIONS.filter((item) => item.cluster === current.cluster));
  pushUnique(SERVICE_DIVISIONS.filter((item) => item.track === current.track));
  pushUnique(SERVICE_DIVISIONS);

  return related;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const division = getDivisionBySlug(slug);

  if (!division) {
    return (
      <div className="bg-[#FFFFFF]">
        <section className="bg-[#FFFFFF] pt-14 sm:pt-20 pb-12 border-b border-[#EBEBE8]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <h1 className="font-display font-semibold hetmas-display-page text-[#111315]">
              Service division not found
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#525866] max-w-2xl leading-relaxed hetmas-body-pretty break-words [overflow-wrap:anywhere]">
              We could not locate a technical service division matching &ldquo;{slug}&rdquo;.
            </p>
          </div>
        </section>

        <section className="bg-[#FFFFFF] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="bg-[#F7F7F5] rounded-2xl p-6 sm:p-10 max-w-2xl">
              <p className="text-base text-[#525866] leading-relaxed">
                Browse the complete directory of Hetmas industrial divisions and commercial ventures
                or contact our technical desk for scope clarification.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center mt-6">
                <AppLink
                  to="/services"
                  className="w-full sm:w-auto min-h-[48px] pressable inline-flex items-center justify-center px-6 py-3 sm:mr-4 mb-3 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium"
                >
                  <ArrowLeft className="w-4 h-4 mr-2 shrink-0" aria-hidden="true" />
                  <span>Back to all services</span>
                </AppLink>
                <AppLink
                  to="/contact"
                  className="w-full sm:w-auto min-h-[48px] pressable inline-flex items-center justify-center px-6 py-3 mb-3 rounded-full border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#EFEFEC] text-[#111315] text-sm font-medium"
                >
                  <span>Contact technical desk</span>
                </AppLink>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const isCommercial = division.track === 'commercial';
  const relatedDivisions = getRelatedDivisions(division);
  const whatsappUrl = buildWhatsAppUrl(
    `Hello Hetmas, I would like to inquire about ${division.title}.`
  );

  return (
    <div className="bg-[#FFFFFF]">
      {/* Light Architectural Header */}
      <section className="bg-[#FFFFFF] pt-10 sm:pt-14 pb-12 border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center text-sm text-[#68707C]">
              <li className="inline-flex items-center">
                <AppLink
                  to="/"
                  className="min-h-[44px] min-w-[44px] px-1.5 -ml-1.5 inline-flex items-center hover:text-[#111315] transition-colors rounded-sm"
                >
                  Home
                </AppLink>
                <ChevronRight className="w-4 h-4 text-[#8B929E] mx-1 shrink-0" aria-hidden="true" />
              </li>
              <li className="inline-flex items-center">
                <AppLink
                  to="/services"
                  className="min-h-[44px] inline-flex items-center px-1 hover:text-[#111315] transition-colors rounded-sm"
                >
                  Services
                </AppLink>
                <ChevronRight className="w-4 h-4 text-[#8B929E] mx-1 shrink-0" aria-hidden="true" />
              </li>
              <li
                aria-current="page"
                className="font-medium text-[#111315] min-h-[44px] inline-flex items-center"
              >
                {division.shortTitle}
              </li>
            </ol>
          </nav>

          <h1 className="mt-6 font-display font-semibold hetmas-display-page text-[#111315] max-w-4xl">
            {division.title}
          </h1>

          {/* Quiet Metadata Strip Below H1 */}
          <div className="mt-4 flex flex-wrap items-center text-sm text-[#68707C]">
            <span className="font-mono-num">Division {division.code}</span>
            <span className="mx-2.5 text-[#8B929E]" aria-hidden="true">
              &middot;
            </span>
            <span>{isCommercial ? 'Commercial Venture' : 'Industrial Division'}</span>
            {!isCommercial && (
              <>
                <span className="mx-2.5 text-[#8B929E]" aria-hidden="true">
                  &middot;
                </span>
                <AppLink
                  to={`/services?cluster=${division.cluster}`}
                  className="min-h-[44px] inline-flex items-center text-[#1B4965] hover:text-[#111315] transition-colors rounded-sm"
                >
                  {getClusterLabel(division.cluster)}
                </AppLink>
              </>
            )}
          </div>

          <p className="mt-6 text-base sm:text-lg text-[#525866] max-w-3xl leading-relaxed hetmas-body-pretty">
            {division.summary}
          </p>
        </div>
      </section>

      {/* Main Scope & Consultation Sidebar */}
      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-start">
            {/* Unboxed Specification Sections */}
            <div className="w-full lg:w-[65%] lg:pr-12 mb-12 lg:mb-0">
              {division.subSections.map((section, idx) => (
                <article
                  key={section.title}
                  className={idx === 0 ? 'pb-10' : 'border-t border-[#EBEBE8] pt-10 pb-10'}
                >
                  <span className="font-mono-num text-xs font-medium text-[#68707C] tracking-wider block">
                    {formatTwoDigits(idx + 1)}
                  </span>
                  <h2 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-[#111315] mt-1.5 leading-snug">
                    {section.title}
                  </h2>

                  <ul className="mt-5 space-y-3">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start text-sm sm:text-base text-[#525866] leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#111315] mr-3 mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              {division.complianceNote && (
                <div
                  role="note"
                  className="bg-[#F7F7F5] border border-[#EBEBE8] rounded-2xl p-5 sm:p-6 mt-2"
                >
                  <h2 className="font-display font-semibold text-sm text-[#111315] mb-1.5">
                    Compliance &amp; Accreditation Notice
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#525866]">
                    {division.complianceNote}
                  </p>
                </div>
              )}

              <div className="mt-10 pt-6 border-t border-[#EBEBE8]">
                <AppLink
                  to="/services"
                  className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 mr-2 shrink-0" aria-hidden="true" />
                  <span>Back to all services</span>
                </AppLink>
              </div>
            </div>

            {/* Warm-Stone Sidebar */}
            <aside className="w-full lg:w-[35%] lg:sticky lg:top-28">
              <div className="bg-[#F7F7F5] rounded-2xl p-5 sm:p-7">
                <h2 className="font-display font-semibold text-lg text-[#111315]">
                  Key highlights
                </h2>

                <ul className="mt-4 pb-6 border-b border-[#E2E2DE] space-y-2.5">
                  {division.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start text-sm text-[#525866] leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-[#111315] mr-2.5 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <AppLink
                    to={`/contact?service=${division.id}`}
                    className="w-full min-h-[48px] pressable hover-lift inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium"
                  >
                    <span>Request scope quote</span>
                    <ArrowRight className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
                  </AppLink>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] pressable mt-3 inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#EFEFEC] text-[#111315] text-sm font-medium"
                  >
                    WhatsApp Business
                  </a>

                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="w-full min-h-[44px] mt-3 inline-flex items-center justify-center text-sm font-medium font-mono-num text-[#111315] hover:text-[#525866] transition-colors"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>

                <p className="mt-5 pt-5 border-t border-[#E2E2DE] text-xs text-[#525866] leading-relaxed">
                  Direct consultation from {COMPANY_INFO.headOffice}. Statutory registration and
                  tax clearance documentation provided upon tender prequalification request.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Divisions */}
      <section className="bg-[#FFFFFF] border-t border-[#EBEBE8] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#111315] mb-3 sm:mb-0">
              Related divisions
            </h2>
            <AppLink
              to="/services"
              className="min-h-[44px] inline-flex items-center self-start sm:self-auto text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors"
            >
              <span>All {SERVICE_DIVISIONS.length} divisions</span>
              <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="flex flex-wrap md:-mx-3">
            {relatedDivisions.map((rel) => (
              <div key={rel.id} className="w-full md:w-1/2 lg:w-1/3 md:px-3 mb-6 lg:mb-0 flex">
                <article className="bg-[#F7F7F5] hover:bg-[#EFEFEC] rounded-2xl p-6 sm:p-7 flex flex-col w-full transition-colors">
                  <span className="font-mono-num text-xs font-medium text-[#525866]">
                    {rel.code}
                  </span>
                  <h3 className="font-display font-semibold text-lg tracking-[-0.015em] text-[#111315] mt-2 leading-snug">
                    {rel.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#525866] leading-relaxed hetmas-body-pretty">
                    {rel.summary}
                  </p>
                  <div className="mt-auto pt-5">
                    <AppLink
                      to={`/services/${rel.id}`}
                      className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors"
                    >
                      <span>View scope</span>
                      <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
                    </AppLink>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
