import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { JOURNAL_ARTICLES, VETERINARIANS } from '../data/clinicData';
import { ResilientImage } from '../components/ui/ResilientImage';
import { BookingSection } from '../components/sections/BookingSection';

interface DoctorDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const DoctorDetailPage: React.FC<DoctorDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const doctor = VETERINARIANS.find((d) => d.slug === slug) || VETERINARIANS[0];
  const articlesByDoctor = JOURNAL_ARTICLES.filter((a) => a.authorSlug === doctor.slug);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href="/doctors"
            onClick={(e) => handleLink(e, '/doctors')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#F1DFA7] hover:underline mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Veterinarians
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-4">
              <div className="rounded-3xl overflow-hidden border border-[#F1DFA7]/30 aspect-[3/4] max-w-sm">
                <ResilientImage
                  src={doctor.portrait}
                  alt={doctor.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
                {doctor.credentials}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
                {doctor.name}
              </h1>
              <p className="text-base sm:text-lg text-[#E5EFE7]/90">
                {doctor.specialization}
              </p>
              <blockquote className="font-serif italic text-xl text-[#F1DFA7] py-4 border-y border-[#F7F5EE]/15 max-w-2xl">
                &ldquo;{doctor.philosophyQuote}&rdquo;
              </blockquote>
              <div className="flex flex-wrap items-center gap-6 text-xs text-[#E5EFE7]/85">
                <span>Consultation Days: {doctor.consultationDays}</span>
                <span aria-hidden="true">·</span>
                <span>{doctor.experienceLabel}</span>
              </div>
              <div className="pt-2">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors"
                >
                  Book Consultation with {doctor.name.split(',')[0]}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#174B40]">
              Clinical Biography & Approach
            </h2>
            {doctor.fullBiography.map((paragraph) => (
              <p key={paragraph} className="text-base text-[#252C2A]/85 leading-relaxed">
                {paragraph}
              </p>
            ))}

            {articlesByDoctor.length > 0 && (
              <div className="pt-8 mt-8 border-t border-[#174B40]/12 space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#174B40]">
                  Articles in Our Pet Health Knowledge Hub
                </h3>
                <div className="space-y-3">
                  {articlesByDoctor.map((article) => (
                    <a
                      key={article.slug}
                      href={`/journal/${article.slug}`}
                      onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                      className="block p-5 rounded-2xl bg-[#E5EFE7]/50 border border-[#174B40]/12 hover:border-[#174B40]/35 transition-colors"
                    >
                      <span className="text-xs text-[#174B40]/70">
                        {article.category} · {article.readingTime}
                      </span>
                      <p className="font-display text-base font-semibold text-[#174B40] mt-1">
                        {article.title}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#E5EFE7]/60 rounded-3xl border border-[#174B40]/12 p-7 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#174B40]">
                Education & Medical Accreditations
              </h3>
              <ul className="space-y-3 text-sm text-[#252C2A]/85">
                {doctor.education.map((edu) => (
                  <li key={edu} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#174B40] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{edu}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/75 rounded-3xl border border-[#174B40]/12 p-7 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#174B40]">
                Areas of Clinical Focus
              </h3>
              <ul className="space-y-2.5 text-sm text-[#252C2A]/85">
                {doctor.clinicalFocus.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <BookingSection defaultDoctor={doctor.name} compactHeader />
    </div>
  );
};
