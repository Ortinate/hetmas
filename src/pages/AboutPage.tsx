import { ArrowRight } from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_VALUES,
  MANAGEMENT_ROLES,
  SERVICE_DIVISIONS,
} from '../data/companyProfile';
import { AppLink } from '../lib/router';

export function AboutPage() {
  return (
    <div>
      {/* Light Editorial Page Header */}
      <section className="bg-[#FFFFFF] pt-14 sm:pt-20 pb-12 border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <h1 className="font-display font-semibold hetmas-display-page text-[#111315] max-w-3xl">
            About Hetmas Company Limited
          </h1>
          <p className="mt-4 text-[#525866] text-base sm:text-lg leading-relaxed max-w-3xl hetmas-body-pretty">
            {COMPANY_INFO.positioning}
          </p>
        </div>
      </section>

      {/* Overview & Vision / Mission */}
      <section className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-start">
          {/* Left: Corporate Overview */}
          <div className="w-full lg:w-[56%] lg:pr-12">
            <h2 className="font-display font-semibold text-2xl text-[#111315] tracking-[-0.02em]">
              Corporate Overview
            </h2>
            <div className="mt-5 space-y-5 text-base sm:text-lg text-[#525866] leading-relaxed hetmas-body-pretty">
              {COMPANY_INFO.overviewParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#EBEBE8] flex flex-wrap -mx-3">
              <div className="w-full sm:w-1/3 px-3 mb-4 sm:mb-0">
                <p className="text-xs font-medium uppercase tracking-wider text-[#68707C]">
                  Incorporated
                </p>
                <p className="mt-1 font-display font-semibold text-base sm:text-lg text-[#111315]">
                  {COMPANY_INFO.yearIncorporated} &middot; Ghana
                </p>
              </div>
              <div className="w-full sm:w-1/3 px-3 mb-4 sm:mb-0">
                <p className="text-xs font-medium uppercase tracking-wider text-[#68707C]">
                  Head Office
                </p>
                <p className="mt-1 font-display font-semibold text-base sm:text-lg text-[#111315]">
                  {COMPANY_INFO.shortLocation}
                </p>
              </div>
              <div className="w-full sm:w-1/3 px-3">
                <p className="text-xs font-medium uppercase tracking-wider text-[#68707C]">
                  Operations
                </p>
                <p className="mt-1 font-display font-semibold text-base sm:text-lg text-[#111315]">
                  {SERVICE_DIVISIONS.length} Service Divisions
                </p>
              </div>
            </div>
          </div>

          {/* Right: Vision & Mission Stack */}
          <div className="w-full lg:w-[44%] mt-10 lg:mt-0">
            <article className="bg-[#F7F7F5] rounded-2xl p-7 border border-[#EBEBE8]">
              <h2 className="font-display font-semibold text-lg text-[#111315]">Our Vision</h2>
              <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                {COMPANY_INFO.vision}
              </p>
            </article>

            <article className="mt-5 bg-[#F7F7F5] rounded-2xl p-7 border border-[#EBEBE8]">
              <h2 className="font-display font-semibold text-lg text-[#111315]">Our Mission</h2>
              <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                {COMPANY_INFO.mission}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values (9 items in unboxed 3-col Swiss Flexbox wrap) */}
      <section className="bg-[#F7F7F5] py-16 lg:py-20 border-t border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#111315] tracking-[-0.025em]">
              Core Values
            </h2>
            <p className="mt-3 text-base text-[#525866] leading-relaxed hetmas-body-pretty">
              Operational principles guiding every engineering engagement, site crew deployment,
              and client relationship.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap md:-mx-5">
            {CORE_VALUES.map((val, index) => (
              <div key={val.title} className="w-full md:w-1/2 lg:w-1/3 md:px-5 mb-10 flex">
                <article className="w-full border-t border-[#D8D8D2] pt-5 flex flex-col">
                  <span className="font-mono-num text-xs font-medium text-[#68707C]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2.5 font-display font-semibold text-lg text-[#111315]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#525866] leading-relaxed">
                    {val.description}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organisational Structure (12 roles in 3-col hairline directory) */}
      <section className="bg-[#FFFFFF] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#111315] tracking-[-0.025em]">
              Organisational Structure
            </h2>
            <p className="mt-3 text-base text-[#525866] leading-relaxed hetmas-body-pretty">
              Functional accountability spanning executive leadership, engineering management,
              HSEQ oversight, shutdown coordination, logistics, and site execution teams.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap md:-mx-5">
            {MANAGEMENT_ROLES.map((role, index) => (
              <div key={role} className="w-full md:w-1/2 lg:w-1/3 md:px-5 flex">
                <div className="w-full py-4 border-b border-[#EBEBE8] flex items-baseline">
                  <span className="font-mono-num text-xs font-medium text-[#68707C] w-8 shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#111315]">{role}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-[#525866] leading-relaxed max-w-3xl">
            Project supervision and functional reporting lines adapt to contract scope, site
            safety requirements, and multidisciplinary mobilisation schedules.
          </p>

          <div className="mt-10 pt-8 border-t border-[#EBEBE8] flex flex-col sm:flex-row sm:flex-wrap sm:items-center">
            <AppLink
              to="/services"
              className="w-full sm:w-auto min-h-[48px] pressable inline-flex items-center justify-center bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] rounded-full px-6 py-3 text-sm font-medium sm:mr-4 mb-3 sm:mb-0"
            >
              <span>Explore services</span>
              <ArrowRight className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
            </AppLink>
            <AppLink
              to="/contact"
              className="w-full sm:w-auto min-h-[48px] pressable inline-flex items-center justify-center border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315] rounded-full px-6 py-3 text-sm font-medium mb-3 sm:mb-0"
            >
              <span>Contact us</span>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
