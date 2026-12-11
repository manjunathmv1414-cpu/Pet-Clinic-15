import React from 'react';
import { TESTIMONIAL_STORIES } from '../data/clinicData';
import { ResilientImage } from '../components/ui/ResilientImage';
import { BookingSection } from '../components/sections/BookingSection';

export const TestimonialsPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Pet Parent Stories
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Real Stories.{' '}
            <span className="font-serif italic font-medium text-[#F1DFA7]">
              Healthier Lives.
            </span>
          </h1>
          <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
            Documented care journeys shared by families whose companions visited Verdant Paws for diagnostics, dentistry, nutrition, and senior comfort medicine.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {TESTIMONIAL_STORIES.map((story) => (
            <article
              key={story.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#E5EFE7]/45 rounded-3xl border border-[#174B40]/12 p-6 sm:p-10"
            >
              <div className="lg:col-span-4">
                <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#174B40]/10">
                  <ResilientImage
                    src={story.image}
                    alt={`${story.petName}, ${story.speciesAndBreed}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#174B40]/75">
                  <span className="font-semibold text-[#174B40]">{story.petName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.speciesAndBreed}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.serviceVisited}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.visitMonth}</span>
                </div>
                <blockquote className="font-serif italic text-xl sm:text-2xl text-[#174B40] leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#174B40]/12 text-xs">
                  <div>
                    <p className="font-semibold text-[#174B40]">Before Care</p>
                    <p className="text-[#252C2A]/80 mt-1">{story.beforeSummary}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#174B40]">Outcome</p>
                    <p className="text-[#252C2A]/80 mt-1">{story.outcomeSummary}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-[#174B40]">
                  — {story.petParent}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BookingSection compactHeader />
    </div>
  );
};
