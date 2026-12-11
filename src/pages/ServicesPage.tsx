import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { VETERINARY_SERVICES } from '../data/clinicData';
import type { VeterinaryService } from '../types';
import { ServiceSculpture } from '../components/graphics/ServiceSculpture';
import { BookingSection } from '../components/sections/BookingSection';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: Array<'All' | VeterinaryService['category']> = [
  'All',
  'Clinical Medicine',
  'Preventive & Wellness',
  'Surgical & Dental',
  'Urgent Care',
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<'All' | VeterinaryService['category']>('All');

  const visibleServices =
    filter === 'All'
      ? VETERINARY_SERVICES
      : VETERINARY_SERVICES.filter((s) => s.category === filter);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Medical Directory · Nine Core Specialties
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Veterinary Services Built for{' '}
            <span className="font-serif italic font-medium text-[#F1DFA7]">
              Lifelong Precision.
            </span>
          </h1>
          <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
            Explore our complete diagnostic, surgical, preventive, nutritional, and urgent veterinary services—each grounded in transparent protocols and calm companion handling.
          </p>
        </div>
      </section>

      {/* Filter & Asymmetric Directory */}
      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-[#174B40]/12"
            role="group"
            aria-label="Filter veterinary services"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  filter === category
                    ? 'bg-[#174B40] text-[#F7F5EE]'
                    : 'bg-[#E5EFE7] text-[#174B40] hover:bg-[#B8CDB8]/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleServices.map((service) => (
              <article
                key={service.slug}
                className="bg-[#E5EFE7]/45 rounded-3xl border border-[#174B40]/12 p-7 flex flex-col justify-between group hover:border-[#174B40]/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs text-[#174B40]/70 font-medium">
                        <span className="tabular-nums font-semibold">{service.index}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{service.category}</span>
                      </p>
                      <h2 className="font-display text-xl font-semibold text-[#174B40]">
                        {service.title}
                      </h2>
                    </div>
                    <div className="shrink-0 group-hover:-translate-y-1 transition-transform duration-300">
                      <ServiceSculpture type={service.sculpture} size={74} />
                    </div>
                  </div>

                  <p className="text-sm text-[#252C2A]/85 leading-relaxed mt-4">
                    {service.summary}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-[#174B40]/10 space-y-1.5 text-xs text-[#252C2A]/80">
                    {service.clinicalScope.slice(0, 2).map((point) => (
                      <li key={point}>· {point}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#174B40]/12 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#174B40]/75 tabular-nums">
                    {service.duration}
                  </span>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => handleLink(e, `/services/${service.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B40] group-hover:underline"
                  >
                    Service Protocol
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingSection compactHeader />
    </div>
  );
};
