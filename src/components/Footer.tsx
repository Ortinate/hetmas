import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyProfile';
import { buildWhatsAppUrl } from '../lib/inquiryTransport';
import { AppLink } from '../lib/router';
import { HetmasMark } from './HetmasMark';

const FOOTER_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'HSEQ & Delivery', to: '/hseq' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Hetmas Company Limited, I would like to discuss a project or request a quote.'
  );

  return (
    <footer className="hetmas-dark-surface text-[#FFFFFF]">
      <div className="hetmas-footer-safe max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20">
        <div className="flex flex-col md:flex-row md:justify-between">
          <div className="w-full md:w-[42%] mb-12 md:mb-0 md:pr-12">
            <AppLink
              to="/"
              aria-label="Hetmas Company Limited home"
              className="min-h-[44px] inline-flex items-center rounded-md py-1 pr-2 -my-2"
            >
              <HetmasMark variant="light" />
            </AppLink>
            <p className="mt-5 text-sm leading-relaxed text-[#A6ADB8] max-w-sm">
              Engineering, construction, and industrial support services headquartered in Atuabo,
              Western Region, Ghana.
            </p>
          </div>

          <div className="w-full md:w-[24%] mb-12 md:mb-0 md:pr-8">
            <h2 className="text-xs font-medium uppercase tracking-[0.12em] text-[#9EA6B2] mb-4">
              Company
            </h2>
            <nav aria-label="Footer" className="flex flex-col">
              {FOOTER_LINKS.map((link) => (
                <AppLink
                  key={link.to}
                  to={link.to}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center self-start py-1 text-sm text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors rounded-sm"
                >
                  {link.label}
                </AppLink>
              ))}
            </nav>
          </div>

          <div className="w-full md:w-[34%]">
            <h2 className="text-xs font-medium uppercase tracking-[0.12em] text-[#9EA6B2] mb-4">
              Contact
            </h2>
            <div className="flex flex-col">
              <a
                href={COMPANY_INFO.phoneHref}
                className="min-h-[44px] inline-flex items-center self-start py-1 text-sm font-mono-num text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors rounded-sm"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="min-h-[44px] inline-flex items-center self-start py-1 text-sm text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors rounded-sm break-words"
              >
                {COMPANY_INFO.email}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center self-start py-1 text-sm text-[#E5E7EB] hover:text-[#FFFFFF] hover:underline underline-offset-4 transition-colors rounded-sm"
              >
                <span>WhatsApp Business</span>
                <ArrowUpRight className="w-4 h-4 ml-1 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-[#9EA6B2] max-w-xs">
              Statutory registration and tax compliance details are available upon tender
              prequalification request.
            </p>
          </div>
        </div>

        <div className="border-t border-[#262A30] mt-14 sm:mt-16 pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-[#9EA6B2]">
          <p className="mb-2 sm:mb-0">
            &copy; {currentYear} Hetmas Company Limited &middot; Atuabo, Ghana
          </p>
          <p className="font-mono-num text-[#9EA6B2]">{COMPANY_INFO.website}</p>
        </div>
      </div>
    </footer>
  );
}
