import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/clinicData';
import type { FaqItem } from '../types';
import { BookingSection } from '../components/sections/BookingSection';

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Appointments & Visits',
  'Medical & Diagnostics',
  'Surgery & Recovery',
  'Billing & Urgent Care',
];

export const FaqsPage: React.FC = () => {
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    category === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === category);

  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Frequently Asked Questions
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Clear Answers Before You{' '}
            <span className="font-serif italic font-medium text-[#F1DFA7]">
              Step Inside.
            </span>
          </h1>
          <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
            Practical guidance on consultation timing, feline arrival comfort, laboratory turnarounds, surgical safety, and transparent billing.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#174B40]/12">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#174B40] text-[#F7F5EE]'
                    : 'bg-[#E5EFE7] text-[#174B40] hover:bg-[#B8CDB8]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-[#E5EFE7]/45 rounded-2xl border border-[#174B40]/12 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs text-[#174B40]/70 font-medium">
                        {faq.category}
                      </span>
                      <h2 className="font-display text-base sm:text-lg font-semibold text-[#174B40] mt-0.5">
                        {faq.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#174B40] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-[#252C2A]/85 leading-relaxed border-t border-[#174B40]/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BookingSection compactHeader />
    </div>
  );
};
