import { MessageCircle } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { COMPANY_INFO } from '../data/companyProfile';
import { buildWhatsAppUrl } from '../lib/inquiryTransport';

export interface ContactPageProps {
  preselectedService?: string;
}

export function ContactPage({ preselectedService }: ContactPageProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Hetmas Company Limited, I would like to discuss a project or tender inquiry.'
  );

  return (
    <div>
      {/* Light Editorial Page Header */}
      <section className="bg-[#FFFFFF] pt-14 sm:pt-20 pb-12 border-b border-[#EBEBE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <h1 className="font-display font-semibold hetmas-display-page text-[#111315] max-w-3xl">
            Contact &amp; Inquiries
          </h1>
          <p className="mt-4 text-[#525866] text-base sm:text-lg leading-relaxed max-w-3xl hetmas-body-pretty">
            Reach our Atuabo head office for project tenders, engineering consultations, shutdown
            support, or equipment rentals.
          </p>
        </div>
      </section>

      {/* Main Split Contact Details + Inquiry Form */}
      <section className="bg-[#F7F7F5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-start">
          {/* Left: Minimal Contact Details */}
          <aside aria-label="Direct Contact Desk" className="w-full lg:w-[38%] lg:pr-12">
            <h2 className="font-display font-semibold text-xl text-[#111315]">
              Direct Contact Desk
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#525866] leading-relaxed">
              Speak directly with our operations and technical coordination team in Atuabo, Western
              Region.
            </p>

            <div className="mt-6 border-t border-[#E6E6E2]">
              <div className="py-4 border-b border-[#E6E6E2]">
                <p className="text-xs font-medium uppercase tracking-wider text-[#68707C]">
                  Head Office
                </p>
                <p className="mt-1 text-sm sm:text-base text-[#111315] leading-relaxed">
                  {COMPANY_INFO.headOffice}
                </p>
              </div>

              <div className="py-4 border-b border-[#E6E6E2]">
                <p className="text-xs font-medium uppercase tracking-wider text-[#68707C]">
                  Phone
                </p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="min-h-[44px] inline-flex items-center font-mono-num font-medium text-base text-[#111315] hover:text-[#525866] underline underline-offset-4 transition-colors rounded-sm"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>

              <div className="py-4 border-b border-[#E6E6E2]">
                <p className="text-xs font-medium uppercase tracking-wider text-[#68707C]">
                  Email
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="min-h-[44px] inline-flex items-center font-medium text-base text-[#111315] hover:text-[#525866] underline underline-offset-4 transition-colors rounded-sm"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] pressable inline-flex items-center justify-center border border-[#757D8A] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#111315] rounded-full px-5 py-3 text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4 mr-2 shrink-0" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E6E6E2]">
              <p className="text-xs font-semibold text-[#111315]">
                Tender Prequalification &amp; Compliance
              </p>
              <p className="mt-1.5 text-xs text-[#525866] leading-relaxed">
                Statutory registration records, tax clearance standing, and regulatory permits are
                provided upon formal tender prequalification or vendor onboarding request.
              </p>
            </div>
          </aside>

          {/* Right: Technical Inquiry Form */}
          <div className="w-full lg:w-[62%] mt-10 lg:mt-0">
            <ContactForm preselectedService={preselectedService} />
          </div>
        </div>
      </section>
    </div>
  );
}
