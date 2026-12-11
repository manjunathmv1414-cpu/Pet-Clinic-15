import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ServiceSculpture } from '../components/graphics/ServiceSculpture';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="py-24 lg:py-32 bg-[#F7F5EE]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="flex justify-center">
          <ServiceSculpture type="consultation" size={112} />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#174B40]/70 tabular-nums">
          Error 404 · Page Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#174B40]">
          This Trail Leads Outside{' '}
          <span className="font-serif italic font-medium">the Clinic.</span>
        </h1>
        <p className="text-base text-[#252C2A]/80 leading-relaxed">
          The page you requested may have moved or been updated. Return to our hospital homepage, browse our nine clinical services, or book a visit directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors"
          >
            Return Home
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="/services"
            onClick={(e) => handleLink(e, '/services')}
            className="inline-flex items-center px-6 py-3 text-sm font-medium text-[#174B40] border border-[#174B40]/20 hover:bg-[#E5EFE7] rounded-lg transition-colors"
          >
            Browse Services
          </a>
        </div>
      </div>
    </section>
  );
};
