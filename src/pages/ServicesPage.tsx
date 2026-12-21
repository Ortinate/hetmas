import { useEffect, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { DisciplineVisualMark } from '../components/EngineeringVisuals';
import {
  COMMERCIAL_VENTURES,
  INDUSTRIAL_DIVISIONS,
  SERVICE_CLUSTERS,
  type ServiceClusterId,
  type ServiceDivision,
} from '../data/companyProfile';
import { AppLink, navigate, useRouter } from '../lib/router';

const VALID_CLUSTER_IDS: ServiceClusterId[] = SERVICE_CLUSTERS.map((cluster) => cluster.id);

function parseClusterParam(raw?: string): ServiceClusterId {
  if (!raw) return 'all';
  const normalized = raw.trim().toLowerCase() as ServiceClusterId;
  return VALID_CLUSTER_IDS.indexOf(normalized) !== -1 ? normalized : 'all';
}

function getClusterLabel(clusterId: Exclude<ServiceClusterId, 'all'>): string {
  const found = SERVICE_CLUSTERS.find((cluster) => cluster.id === clusterId);
  return found ? found.label : clusterId;
}

function matchesSearch(division: ServiceDivision, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  if (division.title.toLowerCase().indexOf(normalizedQuery) !== -1) return true;
  if (division.shortTitle.toLowerCase().indexOf(normalizedQuery) !== -1) return true;
  if (division.code.toLowerCase().indexOf(normalizedQuery) !== -1) return true;
  if (division.summary.toLowerCase().indexOf(normalizedQuery) !== -1) return true;

  for (let i = 0; i < division.highlights.length; i += 1) {
    if (division.highlights[i].toLowerCase().indexOf(normalizedQuery) !== -1) {
      return true;
    }
  }

  for (let i = 0; i < division.subSections.length; i += 1) {
    const section = division.subSections[i];
    if (section.title.toLowerCase().indexOf(normalizedQuery) !== -1) return true;
    for (let j = 0; j < section.items.length; j += 1) {
      if (section.items[j].toLowerCase().indexOf(normalizedQuery) !== -1) return true;
    }
  }

  return false;
}

export function ServicesPage() {
  const route = useRouter();
  const [activeCluster, setActiveCluster] = useState<ServiceClusterId>(() =>
    parseClusterParam(route.queryParams.cluster)
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setActiveCluster(parseClusterParam(route.queryParams.cluster));
  }, [route.queryParams.cluster]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredIndustrial = INDUSTRIAL_DIVISIONS.filter((division) => {
    const clusterMatch = activeCluster === 'all' || division.cluster === activeCluster;
    return clusterMatch && matchesSearch(division, normalizedQuery);
  });

  const filteredCommercial = COMMERCIAL_VENTURES.filter((division) =>
    matchesSearch(division, normalizedQuery)
  );

  const industrialClusters = SERVICE_CLUSTERS.filter((cluster) => cluster.id !== 'all');

  const handleSelectCluster = (clusterId: ServiceClusterId) => {
    setActiveCluster(clusterId);
    const targetUrl = clusterId === 'all' ? '/services' : `/services?cluster=${clusterId}`;
    if (
      typeof window !== 'undefined' &&
      window.history &&
      typeof window.history.replaceState === 'function'
    ) {
      try {
        window.history.replaceState(null, '', targetUrl);
      } catch {
        navigate(targetUrl);
      }
    }
  };

  const handleResetFilters = () => {
    handleSelectCluster('all');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#FFFFFF]">
      {/* Light Editorial Header */}
      <section className="bg-[#FFFFFF] pt-14 sm:pt-20 pb-10 border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <h1 className="font-display font-semibold hetmas-display-page text-[#111315] max-w-4xl">
            Services &amp; Capabilities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#525866] max-w-2xl leading-relaxed hetmas-body-pretty">
            {INDUSTRIAL_DIVISIONS.length} industrial and engineering divisions, plus{' '}
            {COMMERCIAL_VENTURES.length} dedicated commercial ventures operated from Atuabo.
          </p>
        </div>
      </section>

      {/* Search & Pill Filter Bar */}
      <section className="bg-[#FFFFFF] py-6 border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div role="search" aria-label="Search and filter service divisions">
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="relative flex-1 min-w-0 max-w-2xl mb-3 sm:mb-0">
                <label htmlFor="hetmas-service-search" className="sr-only">
                  Search service divisions and technical scope
                </label>
                <Search
                  className="w-4 h-4 text-[#5C6470] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hetmas-service-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search services (PSV, SMPP, rope access, haulage)..."
                  className="w-full min-h-[44px] pl-11 pr-5 py-2.5 rounded-full border border-[#757D8A] bg-[#F7F7F5] focus:bg-[#FFFFFF] focus:border-[#111315] text-base text-[#111315]"
                />
              </div>

              {searchQuery.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="min-h-[44px] pressable sm:ml-3 inline-flex items-center justify-center self-start sm:self-auto px-5 py-2 rounded-full border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315] text-sm font-medium shrink-0"
                >
                  <X className="w-4 h-4 mr-1.5 shrink-0" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center mt-5">
              <button
                type="button"
                aria-pressed={activeCluster === 'all'}
                onClick={() => handleSelectCluster('all')}
                className={`min-h-[44px] pressable inline-flex items-center px-4 py-2 mr-2 mb-2 rounded-full border text-sm font-medium transition-colors ${
                  activeCluster === 'all'
                    ? 'bg-[#111315] border-[#111315] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#757D8A] text-[#111315] hover:bg-[#F7F7F5]'
                }`}
              >
                <span>All Industrial ({INDUSTRIAL_DIVISIONS.length})</span>
              </button>

              {industrialClusters.map((cluster) => {
                const isActive = activeCluster === cluster.id;
                const count = INDUSTRIAL_DIVISIONS.filter(
                  (division) => division.cluster === cluster.id
                ).length;
                return (
                  <button
                    key={cluster.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCluster(cluster.id)}
                    className={`min-h-[44px] pressable inline-flex items-center px-4 py-2 mr-2 mb-2 rounded-full border text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#111315] border-[#111315] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#757D8A] text-[#111315] hover:bg-[#F7F7F5]'
                    }`}
                  >
                    <span>
                      {cluster.label} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-3 text-sm text-[#68707C] break-words [overflow-wrap:anywhere]" aria-live="polite">
            Showing {filteredIndustrial.length} of {INDUSTRIAL_DIVISIONS.length} industrial
            divisions
            {activeCluster !== 'all' ? ` in ${getClusterLabel(activeCluster)}` : ''}
            {normalizedQuery ? ` matching "${searchQuery.trim()}"` : ''}.
          </p>
        </div>
      </section>

      {/* Core Industrial Divisions */}
      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#111315]">
              Core Industrial Divisions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
              B2B engineering, plant maintenance, specialist access, HSEQ, environmental, logistics,
              procurement, and technical manpower divisions.
            </p>
          </div>

          {filteredIndustrial.length === 0 ? (
            <div className="bg-[#F7F7F5] rounded-2xl p-6 sm:p-10 text-center">
              <h3 className="font-display font-semibold text-xl text-[#111315]">
                No matching industrial divisions
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#525866] max-w-lg mx-auto">
                Try another keyword or reset the active cluster filter to view all{' '}
                {INDUSTRIAL_DIVISIONS.length} core industrial divisions.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 min-h-[48px] pressable inline-flex items-center px-6 py-3 rounded-full bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] text-sm font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap md:-mx-3">
              {filteredIndustrial.map((division) => (
                <div key={division.id} className="w-full md:w-1/2 md:px-3 mb-6 flex">
                  <article className="bg-[#FFFFFF] border border-[#E6E6E2] hover:border-[#C5C5BE] rounded-2xl p-6 sm:p-7 flex flex-col w-full transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center min-w-0">
                        <DisciplineVisualMark clusterId={division.cluster} />
                        <span className="ml-3 font-mono-num text-xs font-medium text-[#68707C]">
                          {division.code}
                        </span>
                      </div>
                      <span className="text-xs text-[#68707C] text-right pl-3">
                        {getClusterLabel(division.cluster)}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-xl tracking-[-0.015em] text-[#111315] mt-3 leading-snug">
                      {division.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                      {division.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {division.highlights.slice(0, 3).map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start text-sm text-[#111315] leading-snug"
                        >
                          <span
                            className="w-1 h-1 rounded-full bg-[#68707C] mr-3 mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <div className="border-t border-[#EBEBE8] pt-4 flex flex-wrap items-center justify-between">
                        <AppLink
                          to={`/services/${division.id}`}
                          className="min-h-[44px] inline-flex items-center mr-4 text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors"
                        >
                          <span>View scope</span>
                          <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
                        </AppLink>

                        <AppLink
                          to={`/contact?service=${division.id}`}
                          className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#525866] hover:text-[#111315] transition-colors"
                        >
                          Inquire
                        </AppLink>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Commercial Ventures */}
      <section className="bg-[#F7F7F5] py-16 sm:py-20 border-t border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#111315]">
              Commercial Ventures
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
              Dedicated production and printing operations run separately from core industrial
              engineering and site contracting divisions.
            </p>
          </div>

          {filteredCommercial.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E6E6E2] rounded-2xl p-6 text-sm text-[#525866]">
              <p className="break-words [overflow-wrap:anywhere]">
                No commercial ventures match &ldquo;{searchQuery.trim()}&rdquo;.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 min-h-[44px] pressable inline-flex items-center px-5 py-2 rounded-full border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315] text-sm font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap md:-mx-3">
              {filteredCommercial.map((division) => (
                <div key={division.id} className="w-full md:w-1/2 md:px-3 mb-6 md:mb-0 flex">
                  <article className="bg-[#FFFFFF] border border-[#E6E6E2] rounded-2xl p-6 sm:p-7 flex flex-col w-full">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-xs font-medium text-[#68707C]">
                        {division.code}
                      </span>
                      <span className="text-xs text-[#68707C]">Commercial Venture</span>
                    </div>

                    <h3 className="font-display font-semibold text-xl tracking-[-0.015em] text-[#111315] mt-3 leading-snug">
                      {division.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed hetmas-body-pretty">
                      {division.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {division.highlights.slice(0, 3).map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start text-sm text-[#111315] leading-snug"
                        >
                          <span
                            className="w-1 h-1 rounded-full bg-[#68707C] mr-3 mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <div className="border-t border-[#EBEBE8] pt-4 flex flex-wrap items-center justify-between">
                        <AppLink
                          to={`/services/${division.id}`}
                          className="min-h-[44px] inline-flex items-center mr-4 text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors"
                        >
                          <span>View scope</span>
                          <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
                        </AppLink>

                        <AppLink
                          to={`/contact?service=${division.id}`}
                          className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#525866] hover:text-[#111315] transition-colors"
                        >
                          Inquire
                        </AppLink>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
