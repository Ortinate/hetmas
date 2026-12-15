import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  HardHat,
  Layers,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_VALUES,
  EXECUTION_STEPS,
  HSE_HIGH_RISK_AREAS,
  MANAGEMENT_ROLES,
  REGULATORY_COMPLIANCE_ITEMS,
  SERVICE_CLUSTERS,
  SERVICE_DIVISIONS,
  TARGET_INDUSTRIES,
  type ServiceClusterId,
  type ServiceDivision,
} from './data/companyProfile';
import { Header } from './components/Header';
import { ServiceModal } from './components/ServiceModal';
import { ContactForm } from './components/ContactForm';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCluster, setActiveCluster] = useState<ServiceClusterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState<ServiceDivision | null>(null);
  const [quoteSelection, setQuoteSelection] = useState<{ service: string; nonce: number }>({
    service: '',
    nonce: 0,
  });

  const contactRef = useRef<HTMLElement>(null);

  const filteredDivisions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICE_DIVISIONS.filter((div) => {
      const matchesCluster = activeCluster === 'all' || div.cluster === activeCluster;
      if (!matchesCluster) return false;
      if (!q) return true;

      const haystack = [
        div.code,
        div.title,
        div.summary,
        ...div.highlights,
        ...div.subSections.flatMap((s) => [s.title, ...s.items]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [activeCluster, searchQuery]);

  const scrollToContact = (divisionTitle?: string) => {
    setQuoteSelection((prev) => ({
      service: divisionTitle ?? '',
      nonce: prev.nonce + 1,
    }));
    // Wait a frame/tick so closing a mobile drawer or <dialog> restores body scroll before scrolling
    requestAnimationFrame(() => {
      window.setTimeout(() => {
        contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });
  };

  return (
    <div id="top" className="hetmas-shell min-h-screen flex flex-col bg-[#0E1D30] text-white">
      <Header
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        onRequestQuote={() => scrollToContact()}
      />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          id="overview"
          className="hetmas-blueprint-canvas relative overflow-hidden border-b border-white/10"
        >
          <div
            aria-hidden="true"
            className="hetmas-blueprint-grid pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="hetmas-watermark-mask pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span className="hetmas-watermark-text font-display font-extrabold tracking-[-0.04em] leading-none whitespace-nowrap">
              HETMAS
            </span>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
            <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-12">
              {/* Left Hero Copy */}
              <div className="w-full lg:w-[58%] animate-stage-reveal">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wider uppercase text-[#F4B41A]">
                  <HardHat className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Incorporated {COMPANY_INFO.yearIncorporated} · Atuabo, Western Region</span>
                </div>

                <h1 className="mt-5 font-display font-extrabold text-[1.75rem] min-[380px]:text-3xl sm:text-5xl lg:text-[3.4rem] text-white tracking-[-0.03em] leading-[1.06] [text-wrap:balance]">
                  Engineering Solutions. Industrial Support. Environmental Responsibility.
                </h1>

                <p className="mt-5 text-[#C7DCEF] text-base sm:text-lg leading-relaxed max-w-[54ch]">
                  {COMPANY_INFO.positioning}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5">
                  <a
                    href="#services"
                    className="pressable hover-lift w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0E1D30] text-sm font-bold shadow-[0_14px_30px_-10px_rgba(6,13,22,0.6)]"
                  >
                    <span>Explore 18 Service Divisions</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.25] ml-2" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToContact()}
                    className="pressable w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold"
                  >
                    Request Quote / Tender
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-[#DCEAF7]">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="min-h-[44px] inline-flex items-center hover:text-[#F4B41A] transition-colors font-medium"
                  >
                    <Phone className="w-4 h-4 text-[#F4B41A] mr-2" aria-hidden="true" />
                    <span className="font-mono-num">{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="min-h-[44px] inline-flex items-center hover:text-[#F4B41A] transition-colors font-medium"
                  >
                    <Mail className="w-4 h-4 text-[#F4B41A] mr-2" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <span className="min-h-[44px] inline-flex items-center text-[#A9C4DF]">
                    <MapPin className="w-4 h-4 text-[#F4B41A] mr-2 shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.headOffice}</span>
                  </span>
                </div>
              </div>

              {/* Right Corporate Profile Credentials Card */}
              <aside
                aria-label="Corporate Profile Summary"
                className="w-full lg:w-[42%] animate-stage-reveal animate-stage-delay-1 bg-[#F8F9FA] text-[#101D2C] rounded-2xl overflow-hidden shadow-[0_32px_72px_-16px_rgba(6,13,22,0.65)]"
              >
                <div className="hetmas-hazard-bar h-1.5 w-full" aria-hidden="true" />
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#1F4E79]">
                        Company Profile 2026
                      </p>
                      <h2 className="mt-1 font-display font-bold text-xl text-[#101D2C]">
                        {COMPANY_INFO.name}
                      </h2>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#DCFCE7] text-[#166534] text-xs font-bold shrink-0">
                      {COMPANY_INFO.status}
                    </span>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-3.5 text-sm">
                    <div className="bg-white rounded-xl p-3.5 border border-[#DCE6F0]">
                      <dt className="text-xs font-medium text-[#4B6075]">Incorporated</dt>
                      <dd className="mt-1 font-display font-bold text-lg text-[#101D2C]">
                        {COMPANY_INFO.yearIncorporated} &middot; Ghana
                      </dd>
                    </div>
                    <div className="bg-white rounded-xl p-3.5 border border-[#DCE6F0]">
                      <dt className="text-xs font-medium text-[#4B6075]">Statutory Standing</dt>
                      <dd className="mt-1 font-display font-bold text-base sm:text-lg text-[#166534]">
                        ORC &amp; GRA Compliant
                      </dd>
                    </div>
                    <div className="bg-white rounded-xl p-3.5 border border-[#DCE6F0]">
                      <dt className="text-xs font-medium text-[#4B6075]">Service Divisions</dt>
                      <dd className="mt-1 font-display font-bold text-lg text-[#1F4E79]">
                        18 Divisions
                      </dd>
                    </div>
                    <div className="bg-white rounded-xl p-3.5 border border-[#DCE6F0]">
                      <dt className="text-xs font-medium text-[#4B6075]">Sectors Served</dt>
                      <dd className="mt-1 font-display font-bold text-lg text-[#1F4E79]">
                        13 Industries
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 pt-4 border-t border-[#DCE6F0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B6075]">
                    <span>Head Office: Atuabo, Ellembelle District</span>
                    <a
                      href="#about"
                      className="inline-flex items-center min-h-[44px] -my-2 font-semibold text-[#1F4E79] hover:text-[#0E1D30] underline underline-offset-2"
                    >
                      Compliance &amp; Governance
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* SERVICES DIRECTORY (18 DIVISIONS) */}
        <section id="services" className="bg-[#F1F5F9] text-[#101D2C] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#1F4E79]">
                  Core Business Activities
                </p>
                <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#101D2C] tracking-[-0.02em]">
                  18 Multidisciplinary Service Divisions
                </h2>
                <p className="mt-3 text-[#3D5268] max-w-2xl text-base leading-relaxed">
                  Filter by operational discipline or search for a specific capability—such as PSV
                  calibration, SMPP, CIL tanks, rope access, or ISO HSEQ consultancy—to inspect the
                  full technical scope.
                </p>
              </div>

              <search className="w-full lg:w-80 shrink-0">
                <label htmlFor="service-search" className="sr-only">
                  Search services and capabilities
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#4B6075] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="service-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search PSV, SMPP, rope access..."
                    className="w-full min-h-[46px] pl-10 pr-4 py-2 rounded-xl bg-white border border-[#C7D6E6] text-base text-[#101D2C] placeholder:text-[#6B7F94] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
                  />
                </div>
              </search>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Service discipline filters"
              className="mt-8 flex sm:flex-wrap overflow-x-auto sm:overflow-visible no-scrollbar gap-2 -mx-5 px-5 sm:mx-0 sm:px-0 pb-1"
            >
              {SERVICE_CLUSTERS.map((cluster) => {
                const isActive = activeCluster === cluster.id;
                return (
                  <button
                    key={cluster.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCluster(cluster.id)}
                    className={`pressable shrink-0 whitespace-nowrap min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors focus:outline focus:outline-2 focus:outline-[#1F4E79] ${
                      isActive
                        ? 'bg-[#0E1D30] text-white shadow-sm'
                        : 'bg-white text-[#2D4258] border border-[#D4E1EE] hover:bg-[#E8F0F8]'
                    }`}
                  >
                    {cluster.label}
                  </button>
                );
              })}
            </div>

            {/* Divisions Grid */}
            {filteredDivisions.length === 0 ? (
              <div className="mt-10 bg-white rounded-2xl border border-[#D4E1EE] p-10 text-center">
                <p className="font-display font-bold text-lg text-[#101D2C]">
                  No matching service divisions found
                </p>
                <p className="mt-1.5 text-sm text-[#4B6075]">
                  Try clearing your search term or selecting &ldquo;All Divisions (18)&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCluster('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0E1D30] text-white text-sm font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredDivisions.map((division) => (
                  <article
                    key={division.id}
                    className="bg-white rounded-2xl border border-[#D4E1EE] p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#1F4E79]/40 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-num text-xs font-bold text-[#1F4E79] bg-[#E8F1FA] px-2.5 py-1 rounded-md">
                          {division.code}
                        </span>
                        <Wrench className="w-4 h-4 text-[#8AA0B8]" aria-hidden="true" />
                      </div>

                      <h3 className="mt-3.5 font-display font-bold text-lg text-[#101D2C] leading-snug">
                        {division.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#4B6075] leading-relaxed">
                        {division.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {division.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start text-xs font-medium text-[#2D4258]"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#1F4E79] shrink-0 mt-0.5 mr-2"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-3 border-t border-[#E6EEF6] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedDivision(division)}
                        className="min-h-[44px] px-2 -mx-2 inline-flex items-center text-sm font-bold text-[#1F4E79] hover:text-[#0E1D30] focus:outline focus:outline-2 focus:outline-[#1F4E79] rounded"
                      >
                        <span>View Full Scope</span>
                        <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToContact(division.title)}
                        className="min-h-[44px] px-2 -mx-2 inline-flex items-center text-xs font-semibold text-[#4B6075] hover:text-[#101D2C] underline underline-offset-2"
                      >
                        Inquire
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* TARGET INDUSTRIES & MARKETS */}
        <section
          id="industries"
          className="bg-[#0E1D30] text-white py-16 sm:py-20 border-y border-white/10"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F4B41A]">
                Target Industries &amp; Markets
              </p>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.02em]">
                Sectors We Serve Across Ghana &amp; West Africa
              </h2>
              <p className="mt-3 text-[#C7DCEF] text-base leading-relaxed">
                From upstream oil and gas installations and mining operations to public
                infrastructure, manufacturing and commercial facilities.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
              {TARGET_INDUSTRIES.map((industry, index) => (
                <div
                  key={industry}
                  className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3.5"
                >
                  <span className="font-mono-num text-xs font-bold text-[#F4B41A] bg-[#F4B41A]/15 px-2 py-0.5 rounded shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-[#E6F0FA]">{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HSEQ, QUALITY & 8-STEP EXECUTION LIFECYCLE */}
        <section id="hseq" className="bg-white text-[#101D2C] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
            {/* 8-Step Execution Lifecycle */}
            <div>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#1F4E79]">
                  Project Execution &amp; Service Delivery
                </p>
                <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#101D2C] tracking-[-0.02em]">
                  Structured 8-Stage Delivery Approach
                </h2>
                <p className="mt-3 text-[#3D5268] text-base leading-relaxed">
                  Every project—including complex plant shutdowns and turnarounds—follows a
                  disciplined workflow aligned with client work packs, permit-to-work systems and
                  completion milestones.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {EXECUTION_STEPS.map((step) => (
                  <div
                    key={step.code}
                    className="rounded-xl bg-[#F8F9FA] border border-[#DCE6F0] p-5 flex flex-col"
                  >
                    <span className="font-mono-num inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0E1D30] text-[#F4B41A] text-sm font-bold">
                      {step.code.toUpperCase()}
                    </span>
                    <h3 className="mt-3.5 font-display font-bold text-base text-[#101D2C]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4B6075] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* HSE Commitment & Quality Assurance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#0E1D30] text-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#F4B41A]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl">
                    Health, Safety &amp; Environment (HSE) Focus
                  </h3>
                </div>
                <p className="mt-3 text-sm text-[#C7DCEF] leading-relaxed">
                  We integrate hazard identification, JSA, permit-to-work coordination and emergency
                  preparedness into every assignment, with strict controls on high-risk operations:
                </p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {HSE_HIGH_RISK_AREAS.map((area) => (
                    <div
                      key={area}
                      className="flex items-center text-sm text-[#E6F0FA] bg-white/5 border border-white/10 rounded-lg px-3 py-2"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#F4B41A] shrink-0 mr-2"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#F8F9FA] border border-[#DCE6F0] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-[#1F4E79]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl text-[#101D2C]">
                    Quality Assurance &amp; Traceability
                  </h3>
                </div>
                <p className="mt-3 text-sm text-[#3D5268] leading-relaxed">
                  Our quality framework ensures services meet client specifications, contractual
                  requirements and technical standards through:
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#2D4258]">
                  {[
                    'Pre-execution planning, ITP alignment and qualified personnel deployment',
                    'Inspection & quality control procedures with non-conformity corrective actions',
                    'Traceable calibration & test records (ISO/IEC 17025 accredited lab partners)',
                    'ISO 9001, ISO 14001 & ISO 45001 management system consultancy alignment',
                    'Structured handover, completion documentation & client feedback loops',
                  ].map((item) => (
                    <li key={item} className="flex items-start">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1F4E79] shrink-0 mt-0.5 mr-2.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT, VISION, MISSION, CORE VALUES, LEADERSHIP & COMPLIANCE */}
        <section id="about" className="bg-[#F1F5F9] text-[#101D2C] py-16 sm:py-20 border-t border-[#D4E1EE]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
            {/* Overview + Vision & Mission */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#1F4E79]">
                  Corporate Identity
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#101D2C] tracking-[-0.02em]">
                  About {COMPANY_INFO.name}
                </h2>
                {COMPANY_INFO.overviewParagraphs.map((para) => (
                  <p key={para} className="text-[#3D5268] text-base leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 gap-5">
                <div className="bg-white rounded-2xl border border-[#DCE6F0] p-6 shadow-sm">
                  <div className="flex items-center gap-2.5 text-[#1F4E79]">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                    <h3 className="font-display font-bold text-lg">Our Vision</h3>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base text-[#2D4258] leading-relaxed">
                    {COMPANY_INFO.vision}
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#DCE6F0] p-6 shadow-sm">
                  <div className="flex items-center gap-2.5 text-[#1F4E79]">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                    <h3 className="font-display font-bold text-lg">Our Mission</h3>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base text-[#2D4258] leading-relaxed">
                    {COMPANY_INFO.mission}
                  </p>
                </div>
              </div>
            </div>

            {/* 9 Core Values */}
            <div>
              <h3 className="font-display font-bold text-2xl text-[#101D2C]">
                Our 9 Core Values
              </h3>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CORE_VALUES.map((val) => (
                  <div
                    key={val.title}
                    className="bg-white rounded-xl border border-[#DCE6F0] p-5"
                  >
                    <h4 className="font-display font-bold text-base text-[#1F4E79]">
                      {val.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#4B6075] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Organisational Structure & Regulatory Compliance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#DCE6F0] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-[#1F4E79]">
                  <Users className="w-5 h-5" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl text-[#101D2C]">
                    Management &amp; Organisational Structure
                  </h3>
                </div>
                <p className="mt-2 text-sm text-[#4B6075] leading-relaxed">
                  Structured for clear technical supervision, operational coordination and project
                  accountability across contracts of any scale:
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {MANAGEMENT_ROLES.map((role) => (
                    <div
                      key={role}
                      className="flex items-center text-sm text-[#2D4258] bg-[#F8F9FA] border border-[#E6EEF6] rounded-lg px-3 py-2"
                    >
                      <Building2 className="w-3.5 h-3.5 text-[#1F4E79] shrink-0 mr-2" aria-hidden="true" />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#DCE6F0] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-[#1F4E79]">
                  <FileCheck2 className="w-5 h-5" aria-hidden="true" />
                  <h3 className="font-display font-bold text-xl text-[#101D2C]">
                    Regulatory Compliance &amp; Licensing
                  </h3>
                </div>
                <p className="mt-2 text-sm text-[#4B6075] leading-relaxed">
                  Operations are conducted in compliance with Ghanaian statutory, industry and
                  technical accreditation requirements:
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#2D4258]">
                  {REGULATORY_COMPLIANCE_ITEMS.map((item) => (
                    <li key={item} className="flex items-start">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1F4E79] shrink-0 mt-0.5 mr-2.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 pt-4 border-t border-[#E6EEF6] text-xs text-[#4B6075] leading-relaxed">
                  Corporate registration, tax clearance, and statutory permits are provided upon
                  formal tender prequalification or vendor onboarding request.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & RFQ SECTION */}
        <section
          id="contact"
          ref={contactRef}
          className="hetmas-blueprint-canvas relative py-16 sm:py-20 text-white"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#F4B41A]">
                    Contact Information
                  </p>
                  <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.02em]">
                    Partner With {COMPANY_INFO.shortName}
                  </h2>
                  <p className="mt-3 text-[#C7DCEF] text-base leading-relaxed">
                    Reach our Atuabo head office for tenders, technical consultations, shutdown
                    support, procurement or equipment rentals.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/15 p-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#F4B41A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Head Office</p>
                      <p className="text-[#C7DCEF]">{COMPANY_INFO.headOffice}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#F4B41A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Telephone</p>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="min-h-[44px] inline-flex items-center font-mono-num text-[#F4B41A] hover:underline"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#F4B41A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="min-h-[44px] inline-flex items-center text-[#F4B41A] hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-2 border-t border-white/10">
                    <ShieldCheck className="w-5 h-5 text-[#F4B41A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs text-[#A9C4DF] space-y-1 leading-relaxed">
                      <p className="font-semibold text-white">Vendor Prequalification &amp; Compliance</p>
                      <p>
                        Statutory registration, tax clearance &amp; regulatory permits available upon
                        formal tender or vendor onboarding request.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm
                  preselectedService={quoteSelection.service}
                  selectionNonce={quoteSelection.nonce}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="hetmas-footer-safe bg-[#091421] border-t border-white/10 text-[#A9C4DF] py-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
          <div>
            <p className="font-display font-bold text-sm text-white tracking-wider uppercase">
              {COMPANY_INFO.name}
            </p>
            <p className="mt-1 text-[#89A9C8]">{COMPANY_INFO.motto}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>Incorporated in Ghana &middot; Est. {COMPANY_INFO.yearIncorporated}</span>
            <span>ORC &amp; GRA Compliant</span>
            <span>&copy; 2026 {COMPANY_INFO.name}</span>
          </div>
        </div>
      </footer>

      <ServiceModal
        division={selectedDivision}
        onClose={() => setSelectedDivision(null)}
        onRequestQuoteForService={(title) => scrollToContact(title)}
      />
    </div>
  );
}
