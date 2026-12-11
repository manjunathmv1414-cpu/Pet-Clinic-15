import React from 'react';
import { BookingSection } from '../components/sections/BookingSection';
import { ContactLocationSection } from '../components/sections/ContactLocationSection';

export const BookPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Reserve a Suite
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Schedule Your Companion&apos;s{' '}
            <span className="font-serif italic font-medium text-[#F1DFA7]">
              Hospital Visit.
            </span>
          </h1>
          <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
            Every visit includes a dedicated forty-minute window in our species-separated suites, transparent estimates, and prompt WhatsApp or phone confirmation.
          </p>
        </div>
      </section>

      <BookingSection compactHeader />
      <ContactLocationSection />
    </div>
  );
};
