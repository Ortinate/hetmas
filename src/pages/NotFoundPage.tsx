import { ArrowRight } from 'lucide-react';
import { AppLink } from '../lib/router';

export function NotFoundPage() {
  return (
    <section className="bg-[#FFFFFF] py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="font-display font-semibold hetmas-display-page text-[#111315]">
          Page not found
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#525866] leading-relaxed hetmas-body-pretty">
          The page or service division you requested could not be found.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center">
          <AppLink
            to="/"
            className="min-h-[48px] pressable inline-flex items-center justify-center bg-[#111315] hover:bg-[#2A2F36] text-[#FFFFFF] rounded-full px-6 py-3 text-sm font-medium sm:mr-5 mb-3 sm:mb-0"
          >
            <span>Return home</span>
          </AppLink>
          <AppLink
            to="/services"
            className="min-h-[44px] inline-flex items-center justify-center text-sm font-medium text-[#111315] hover:text-[#525866] transition-colors"
          >
            <span>Browse services</span>
            <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
