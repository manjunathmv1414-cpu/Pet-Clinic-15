import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { VETERINARIANS, VETERINARY_SERVICES } from '../data/clinicData';
import { ServiceSculpture } from '../components/graphics/ServiceSculpture';
import { ResilientImage } from '../components/ui/ResilientImage';
import { BookingSection } from '../components/sections/BookingSection';

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const service =
    VETERINARY_SERVICES.find((s) => s.slug === slug) || VETERINARY_SERVICES[0];
  const leadDoctor =
    VETERINARIANS.find((d) => d.slug === service.leadDoctorSlug) || VETERINARIANS[0];
  const otherServices = VETERINARY_SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href="/services"
            onClick={(e) => handleLink(e, '/services')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#F1DFA7] hover:underline mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Veterinary Services
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#F1DFA7]">
                <span className="tabular-nums font-semibold">Service {service.index}</span>
                <span aria-hidden="true">·</span>
                <span>{service.category}</span>
                <span aria-hidden="true">·</span>
                <span>Visit Duration: {service.duration}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#E5EFE7]/90 leading-relaxed max-w-2xl">
                {service.tagline}
              </p>
              <div className="pt-2">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors"
                >
                  Book {service.shortTitle}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="bg-[#F7F5EE] rounded-3xl p-8 border border-[#F1DFA7]/30 flex flex-col items-center text-center max-w-xs w-full">
                <ServiceSculpture type={service.sculpture} size={116} />
                <p className="text-xs font-semibold text-[#174B40] mt-4">
                  Recommended Interval
                </p>
                <p className="text-xs text-[#252C2A]/80 mt-1">
                  {service.recommendedFrequency}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Scope & Visit Steps */}
      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#174B40]">
                Clinical Overview & Diagnostic Standard
              </h2>
              <p className="text-base text-[#252C2A]/85 leading-relaxed">
                {service.summary}
              </p>
              <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                {service.diagnosticProtocol}
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#174B40]/12">
              <h3 className="font-display text-xl font-semibold text-[#174B40]">
                What Is Included
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.clinicalScope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#252C2A]/85 bg-[#E5EFE7]/50 rounded-xl p-4 border border-[#174B40]/10"
                  >
                    <Check className="w-4 h-4 text-[#174B40] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#174B40]/12">
              <h3 className="font-display text-xl font-semibold text-[#174B40]">
                What to Expect During Your Visit
              </h3>
              <div className="space-y-4">
                {service.whatToExpect.map((stepObj, i) => (
                  <div
                    key={stepObj.step}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-[#174B40]/12 bg-white/60"
                  >
                    <span className="text-xs font-semibold tabular-nums text-[#174B40] bg-[#E5EFE7] px-2.5 py-1 rounded-md shrink-0">
                      0{i + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-[#174B40]">
                        {stepObj.step}
                      </h4>
                      <p className="text-sm text-[#252C2A]/80 mt-1 leading-relaxed">
                        {stepObj.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Prep Checklist & Lead Doctor */}
          <aside className="lg:col-span-5 space-y-8">
            {service.image && (
              <div className="rounded-3xl overflow-hidden border border-[#174B40]/12 aspect-[4/3]">
                <ResilientImage
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="bg-[#E5EFE7]/65 rounded-3xl border border-[#174B40]/12 p-7 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#174B40]">
                How to Prepare Ahead of Arrival
              </h3>
              <ul className="space-y-3 text-sm text-[#252C2A]/85">
                {service.preparationTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="text-[#174B40] font-semibold">·</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F7F5EE] rounded-3xl border border-[#174B40]/15 p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#174B40]/70">
                Clinical Lead for This Service
              </p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#174B40]/15">
                  <ResilientImage
                    src={leadDoctor.portrait}
                    alt={leadDoctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="font-display text-base font-semibold text-[#174B40]">
                    {leadDoctor.name}
                  </h4>
                  <p className="text-xs text-[#252C2A]/75">{leadDoctor.role}</p>
                </div>
              </div>
              <a
                href={`/doctors/${leadDoctor.slug}`}
                onClick={(e) => handleLink(e, `/doctors/${leadDoctor.slug}`)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B40] hover:underline"
              >
                View Veterinarian Profile
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Pre-filled Booking */}
      <BookingSection
        defaultService={service.title}
        defaultDoctor={leadDoctor.name}
        compactHeader
      />

      {/* Related Services */}
      <section className="py-16 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-display text-xl font-semibold text-[#174B40] mb-6">
            Related Veterinary Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((item) => (
              <a
                key={item.slug}
                href={`/services/${item.slug}`}
                onClick={(e) => handleLink(e, `/services/${item.slug}`)}
                className="p-6 rounded-2xl border border-[#174B40]/12 bg-[#E5EFE7]/35 hover:border-[#174B40]/35 transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs text-[#174B40]/70 tabular-nums">
                    {item.index} · {item.category}
                  </span>
                  <p className="font-display text-base font-semibold text-[#174B40] mt-1">
                    {item.title}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174B40] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
