import React from 'react';
import { Check } from 'lucide-react';
import { CLINIC_FACILITIES } from '../data/clinicData';
import { ResilientImage } from '../components/ui/ResilientImage';
import { BookingSection } from '../components/sections/BookingSection';

export const FacilitiesPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Clinic Facilities & Architecture
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Purpose-Built Medical Suites for{' '}
            <span className="font-serif italic font-medium text-[#F1DFA7]">
              Calm Precision.
            </span>
          </h1>
          <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
            From natural daylight consultation suites and acoustic timber walls to our positive-pressure surgical theatre and in-house hematology lab, every room supports quiet animal wellbeing.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {CLINIC_FACILITIES.map((suite, index) => (
            <article
              key={suite.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="rounded-3xl overflow-hidden border border-[#174B40]/12 aspect-[4/3]">
                  <ResilientImage
                    src={suite.image}
                    alt={suite.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs font-serif italic text-[#252C2A]/70 mt-3">
                  {suite.caption}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-semibold text-[#174B40]/70">
                  Suite {suite.index} · {suite.subtitle}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#174B40]">
                  {suite.name}
                </h2>
                <p className="text-base text-[#252C2A]/85 leading-relaxed">
                  {suite.description}
                </p>
                <ul className="space-y-3 pt-4 border-t border-[#174B40]/12">
                  {suite.equipmentHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#252C2A]/85"
                    >
                      <Check
                        className="w-4 h-4 text-[#174B40] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BookingSection compactHeader />
    </div>
  );
};
