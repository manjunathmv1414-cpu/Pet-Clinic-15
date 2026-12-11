import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { JOURNAL_ARTICLES, VETERINARIANS } from '../data/clinicData';
import { ResilientImage } from '../components/ui/ResilientImage';
import { BookingSection } from '../components/sections/BookingSection';

interface ArticleDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  const article =
    JOURNAL_ARTICLES.find((a) => a.slug === slug) || JOURNAL_ARTICLES[0];
  const author =
    VETERINARIANS.find((d) => d.slug === article.authorSlug) || VETERINARIANS[0];
  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Thin editorial reading progress bar */}
      <div className="fixed top-[68px] left-0 right-0 h-0.5 bg-[#E5EFE7] z-40">
        <div
          className="h-full bg-[#E58B73] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Article Header */}
      <section className="bg-[#F7F5EE] pt-12 pb-10 border-b border-[#174B40]/12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <a
            href="/journal"
            onClick={(e) => handleLink(e, '/journal')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#174B40] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Pet Health Knowledge Hub
          </a>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#174B40]/75">
            <span className="font-semibold text-[#174B40]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#174B40] leading-[1.12] tracking-tight">
            {article.title}
          </h1>

          <p className="text-lg text-[#252C2A]/80 leading-relaxed max-w-3xl">
            {article.excerpt}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#174B40]/15 shrink-0">
              <ResilientImage
                src={author.portrait}
                alt={author.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <a
                href={`/doctors/${author.slug}`}
                onClick={(e) => handleLink(e, `/doctors/${author.slug}`)}
                className="text-sm font-semibold text-[#174B40] hover:underline"
              >
                {article.authorName}
              </a>
              <p className="text-xs text-[#252C2A]/70">{article.authorRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Feature Photo + Asymmetric Reading Body */}
      <article className="py-12 lg:py-16 bg-[#F7F5EE]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="rounded-3xl overflow-hidden border border-[#174B40]/12 aspect-[16/9]">
            <ResilientImage
              src={article.heroImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs font-serif italic text-[#252C2A]/70 mt-3">
            {article.figureCaption}
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* 70% Reading Column */}
          <div className="lg:col-span-8 space-y-6 max-w-prose">
            {article.bodyParagraphs.map((para, idx) => (
              <p
                key={para}
                className={`text-base text-[#252C2A]/90 leading-[1.8] ${
                  idx === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#174B40] first-letter:float-left first-letter:mr-3 first-letter:mt-1'
                    : ''
                }`}
              >
                {para}
              </p>
            ))}

            <div className="pt-8 mt-8 border-t border-[#174B40]/12 space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#174B40]">
                Key Clinical Takeaways
              </h2>
              <ul className="space-y-3">
                {article.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 bg-[#E5EFE7]/55 rounded-2xl p-4 border border-[#174B40]/10 text-sm text-[#252C2A]"
                  >
                    <Check
                      className="w-4 h-4 text-[#174B40] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 30% Margin Notes Column */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#E5EFE7]/65 rounded-2xl border border-[#174B40]/12 p-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#174B40]">
                Margin Observation
              </p>
              <p className="font-serif italic text-base text-[#174B40] leading-relaxed">
                {article.marginNote}
              </p>
            </div>

            <div className="bg-white/75 rounded-2xl border border-[#174B40]/12 p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#174B40]/70">
                Continue Reading
              </p>
              <div className="space-y-4 divide-y divide-[#174B40]/10">
                {related.map((item) => (
                  <a
                    key={item.slug}
                    href={`/journal/${item.slug}`}
                    onClick={(e) => handleLink(e, `/journal/${item.slug}`)}
                    className="block pt-3 first:pt-0 group"
                  >
                    <span className="text-xs text-[#174B40]/70">
                      {item.category} · {item.readingTime}
                    </span>
                    <p className="text-sm font-semibold text-[#174B40] group-hover:underline mt-1">
                      {item.title}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#174B40]/80 mt-1.5">
                      Read Article
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>

      <BookingSection compactHeader />
    </div>
  );
};
