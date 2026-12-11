import React from 'react';
import { ArrowRight } from 'lucide-react';
import { VETERINARIANS } from '../data/clinicData';
import { ResilientImage } from '../components/ui/ResilientImage';
import { BookingSection } from '../components/sections/BookingSection';

interface DoctorsPageProps {
  onNavigate: (path: string) => void;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Our Veterinary Doctors
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            The People Behind{' '}
            <span className="font-serif italic font-medium text-[#F1DFA7]">
              Their Health.
            </span>
          </h1>
          <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
            Every consultation at Verdant Paws is guided by a Doctor of Veterinary Medicine collaborating seamlessly across internal medicine, soft-tissue surgery, dentistry, and preventive nutrition.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {VETERINARIANS.map((doctor, index) => (
            <article
              key={doctor.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#E5EFE7]/45 rounded-3xl border border-[#174B40]/12 p-6 sm:p-10"
            >
              <div
                className={`lg:col-span-4 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="rounded-2xl overflow-hidden aspect-[3/4] border border-[#174B40]/12">
                  <ResilientImage
                    src={doctor.portrait}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#174B40]/75">
                    {doctor.credentials}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#174B40]">
                    {doctor.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#252C2A]/75">
                    {doctor.specialization}
                  </p>
                </div>

                <p className="text-base text-[#252C2A]/85 leading-relaxed">
                  {doctor.shortBio}
                </p>

                <blockquote className="font-serif italic text-lg text-[#174B40] py-3 border-y border-[#174B40]/12">
                  &ldquo;{doctor.philosophyQuote}&rdquo;
                </blockquote>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-[#174B40] uppercase tracking-wider mb-1">
                      Clinical Focus
                    </p>
                    <ul className="space-y-1 text-[#252C2A]/80">
                      {doctor.clinicalFocus.map((focus) => (
                        <li key={focus}>· {focus}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#174B40] uppercase tracking-wider mb-1">
                      Education & Training
                    </p>
                    <ul className="space-y-1 text-[#252C2A]/80">
                      {doctor.education.slice(0, 2).map((edu) => (
                        <li key={edu}>· {edu}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={`/doctors/${doctor.slug}`}
                    onClick={(e) => handleLink(e, `/doctors/${doctor.slug}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#174B40] text-[#F7F5EE] hover:bg-[#1f5e50] rounded-lg transition-colors"
                  >
                    Read Full Profile
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <span className="text-xs text-[#174B40]/75">
                    In Clinic: {doctor.consultationDays}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BookingSection compactHeader />
    </div>
  );
};
