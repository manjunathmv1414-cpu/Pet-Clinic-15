import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CLINIC_INFO, IMAGES, WHY_CHOOSE_BLOCKS } from '../data/clinicData';
import { ResilientImage } from '../components/ui/ResilientImage';
import { ServiceSculpture } from '../components/graphics/ServiceSculpture';
import { BookingSection } from '../components/sections/BookingSection';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Editorial Hero */}
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
              About Our Hospital · {CLINIC_INFO.trustStatement}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
              Veterinary Wellness{' '}
              <span className="font-serif italic font-medium text-[#F1DFA7]">
                Reimagined.
              </span>
            </h1>
            <p className="text-base text-[#E5EFE7]/90 leading-relaxed">
              Verdant Paws was established by veterinarians who believed an animal hospital could deliver surgical and diagnostic excellence inside quiet, sunlit rooms engineered around how dogs and cats actually perceive their surroundings.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/doctors"
                onClick={(e) => handleLink(e, '/doctors')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors"
              >
                Meet Our Veterinarians
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/facilities"
                onClick={(e) => handleLink(e, '/facilities')}
                className="inline-flex items-center px-6 py-3 text-sm font-medium text-[#F7F5EE] border border-[#F7F5EE]/30 hover:bg-[#F7F5EE]/10 rounded-lg transition-colors"
              >
                Explore Facilities
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#F1DFA7]/25 aspect-[4/3]">
              <ResilientImage
                src={IMAGES.consultationSuite}
                alt="Verdant Paws Consultation Suite interior with limestone arches"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Standards Narrative */}
      <section className="py-20 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
              Our Clinical Standards
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#174B40]">
              Calm Environments Yield Clearer Medicine.
            </h2>
            <p className="font-serif italic text-lg text-[#174B40]/85 pt-2">
              &ldquo;When an animal’s heart rate settles in a quiet room, physical palpation, auscultation, and bloodwork become measurably more accurate.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base text-[#252C2A]/85 leading-relaxed">
            <p>
              Traditional veterinary clinics often pack appointments into fifteen-minute slots inside reverberant tile rooms. Pets arrive anxious, and pet parents leave with unanswered questions. At Verdant Paws, every routine appointment reserves forty unhurried minutes.
            </p>
            <p>
              Our hospital integrates separate canine and feline entrances, acoustic timber baffling, and point-of-care hematology and ultrasonography under one roof—so diagnostic workups conclude with clear visual explanations rather than anxious multi-day waits.
            </p>

            <div className="pt-4 border-t border-[#174B40]/12 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Species-separated canine & feline wings',
                '40-minute standard consultation windows',
                'On-site 20-minute blood chemistry & X-ray',
                'Transparent itemized care estimates upfront',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#174B40]">
                  <Check className="w-4 h-4 text-[#E58B73] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="py-20 bg-[#E5EFE7]/55 border-t border-[#174B40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#174B40] mb-12">
            Six Pillars of Verdant Paws Care
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_BLOCKS.map((item) => (
              <div
                key={item.index}
                className="bg-[#F7F5EE] rounded-2xl border border-[#174B40]/12 p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tabular-nums text-[#174B40]/65">
                    {item.index}
                  </span>
                  <ServiceSculpture type={item.sculpture} size={56} />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#174B40]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingSection compactHeader />
    </div>
  );
};
