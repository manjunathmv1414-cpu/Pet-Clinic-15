import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/clinicData';
import type { JournalCategory } from '../types';
import { ResilientImage } from '../components/ui/ResilientImage';

interface JournalPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: Array<'All' | JournalCategory> = [
  'All',
  'Dog Health',
  'Cat Health',
  'Pet Nutrition',
  'Vaccination',
  'Preventive Healthcare',
  'Pet Behaviour',
  'Veterinary Advice',
];

export const JournalPage: React.FC<JournalPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalCategory>('All');

  const articles =
    selectedCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Pet Health Knowledge Hub
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Clinical Guides Written by{' '}
            <span className="font-serif italic font-medium text-[#F1DFA7]">
              Our Veterinarians.
            </span>
          </h1>
          <p className="text-base text-[#E5EFE7]/85 max-w-2xl leading-relaxed">
            Evidence-based perspectives on canine and feline longevity, nutrition, vaccination science, and calm home observation.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F7F5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-[#174B40]/12"
            role="group"
            aria-label="Filter journal categories"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#174B40] text-[#F7F5EE]'
                    : 'bg-[#E5EFE7] text-[#174B40] hover:bg-[#B8CDB8]/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="bg-[#E5EFE7]/45 rounded-3xl border border-[#174B40]/12 overflow-hidden flex flex-col justify-between group hover:border-[#174B40]/35 transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={article.heroImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#174B40]/75">
                      <span className="font-semibold text-[#174B40]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#174B40] leading-snug">
                      <a
                        href={`/journal/${article.slug}`}
                        onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                        className="hover:underline"
                      >
                        {article.title}
                      </a>
                    </h2>
                    <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#174B40]/10 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#174B40]">{article.authorName}</span>
                  <a
                    href={`/journal/${article.slug}`}
                    onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                    className="inline-flex items-center gap-1 font-semibold text-[#174B40] hover:underline"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
