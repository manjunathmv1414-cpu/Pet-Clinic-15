import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { IMAGES } from '../data/clinicData';
import { ResilientImage } from '../components/ui/ResilientImage';
import { ServiceSculpture } from '../components/graphics/ServiceSculpture';
import { BookingSection } from '../components/sections/BookingSection';

interface WellnessPageProps {
  onNavigate: (path: string) => void;
}

const LIFE_STAGES = [
  {
    id: 'junior',
    label: 'Puppies & Kittens',
    ageRange: '8 weeks – 12 months',
    sculpture: 'vaccination' as const,
    focus: 'Foundational immunity, gentle clinic socialization, growth nutrition, and microchipping.',
    checklist: [
      'Graduated primary immunization series with pre-vaccine wellness checks',
      'Intestinal parasite screening and tailored growth-curve nutrition',
      'Positive-reinforcement carrier, paw-handling, and oral care coaching',
      'Pre-surgical counseling for timely laparoscopic spay or neuter timing',
    ],
  },
  {
    id: 'adult',
    label: 'Adult Companions',
    ageRange: '1 – 7 years',
    sculpture: 'preventive' as const,
    focus: 'Longitudinal organ baselines, oral health maintenance, and seasonal parasite protection.',
    checklist: [
      'Annual 40-minute nose-to-tail physical examination',
      'Personal baseline hematology, organ chemistry, and urinalysis',
      'Annual oral grading and preventive dental radiography as indicated',
      'Caloric and lifestyle review aligned with activity and coat health',
    ],
  },
  {
    id: 'senior',
    label: 'Senior Longevity',
    ageRange: '7+ years',
    sculpture: 'senior' as const,
    focus: 'Semi-annual joint comfort scoring, blood pressure checks, and early metabolic preservation.',
    checklist: [
      'Semi-annual 50-minute consultations on cushioned orthopedic mats',
      'Doppler blood pressure, thyroid, and early renal SDMA screening',
      'Osteoarthritis pain evaluation and targeted joint comfort therapies',
      'Cognitive enrichment and home architectural traction guidance',
    ],
  },
];

export const WellnessPage: React.FC<WellnessPageProps> = ({ onNavigate }) => {
  const [stageId, setStageId] = useState<'junior' | 'adult' | 'senior'>('adult');
  const activeStage = LIFE_STAGES.find((s) => s.id === stageId) || LIFE_STAGES[1];

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
              Pet Care & Preventive Wellness
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              Proactive Longevity Across{' '}
              <span className="font-serif italic font-medium text-[#F1DFA7]">
                Every Life Stage.
              </span>
            </h1>
            <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
              Preventive care at Verdant Paws pairs calm annual assessments with personalized biomarker baselines, oral care, and clinical nutrition so subtle changes are supported early.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#F1DFA7]/25 aspect-square max-w-sm mx-auto bg-[#F7F5EE]">
              <ResilientImage
                src={IMAGES.wellnessSculpture}
                alt="Sculptural ceramic veterinary wellness emblem"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-widest text-[#174B40]/70">
                Interactive Wellness Roadmap
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#174B40]">
                Care Calibrated to Their Age
              </h2>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Companion life stage">
              {LIFE_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={stageId === stage.id}
                  onClick={() => setStageId(stage.id as 'junior' | 'adult' | 'senior')}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    stageId === stage.id
                      ? 'bg-[#174B40] text-[#F7F5EE]'
                      : 'bg-[#E5EFE7] text-[#174B40] hover:bg-[#B8CDB8]/55'
                  }`}
                >
                  {stage.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#E5EFE7]/55 rounded-3xl border border-[#174B40]/12 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <ServiceSculpture type={activeStage.sculpture} size={88} />
              <p className="text-xs font-semibold text-[#174B40]/75">
                {activeStage.ageRange}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#174B40]">
                {activeStage.label}
              </h3>
              <p className="text-sm text-[#252C2A]/85 leading-relaxed">
                {activeStage.focus}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#174B40]/70">
                Recommended Clinical Milestones
              </p>
              <ul className="space-y-3">
                {activeStage.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 bg-[#F7F5EE] rounded-2xl p-4 border border-[#174B40]/10 text-sm text-[#252C2A]"
                  >
                    <Check className="w-4 h-4 text-[#174B40] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href="/services/preventive-healthcare"
                  onClick={(e) => handleLink(e, '/services/preventive-healthcare')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#174B40] hover:underline"
                >
                  View Preventive Healthcare Protocol
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingSection defaultService="Preventive Healthcare" compactHeader />
    </div>
  );
};
