import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Clock,
  MapPin,
  Check,
} from 'lucide-react';
import {
  CLINIC_FACILITIES,
  CLINIC_INFO,
  HEALTHCARE_JOURNEY,
  IMAGES,
  JOURNAL_ARTICLES,
  TESTIMONIAL_STORIES,
  VETERINARIANS,
  VETERINARY_SERVICES,
  WHY_CHOOSE_BLOCKS,
} from '../data/clinicData';
import type { JournalCategory } from '../types';
import { ResilientImage } from '../components/ui/ResilientImage';
import { ServiceSculpture } from '../components/graphics/ServiceSculpture';
import { BotanicalDivider } from '../components/graphics/ClinicLogo';
import { BookingSection } from '../components/sections/BookingSection';
import { ContactLocationSection } from '../components/sections/ContactLocationSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const JOURNAL_CATEGORIES: Array<'All' | JournalCategory> = [
  'All',
  'Dog Health',
  'Cat Health',
  'Pet Nutrition',
  'Vaccination',
  'Preventive Healthcare',
  'Pet Behaviour',
  'Veterinary Advice',
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeFacilityIdx, setActiveFacilityIdx] = useState(0);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [journalFilter, setJournalFilter] = useState<'All' | JournalCategory>('All');

  const activeFacility = CLINIC_FACILITIES[activeFacilityIdx];
  const activeJourney = HEALTHCARE_JOURNEY[activeJourneyIdx];
  const activeStory = TESTIMONIAL_STORIES[activeStoryIdx];

  const filteredArticles =
    journalFilter === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === journalFilter);

  const leadArticle = filteredArticles[0] || JOURNAL_ARTICLES[0];
  const secondaryArticles = filteredArticles.slice(1, 3);
  const archiveArticles = filteredArticles.slice(3, 6);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* B. CINEMATIC ASYMMETRICAL HERO SECTION */}
      <section className="relative bg-[#174B40] text-[#F7F5EE] overflow-hidden">
        {/* Subtle organic background geometry */}
        <svg
          className="absolute -right-24 -top-24 w-[540px] h-[540px] text-[#B8CDB8]/10 pointer-events-none"
          viewBox="0 0 400 400"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M200 20C299 20 380 101 380 200C380 299 299 380 200 380C101 380 20 299 20 200C20 101 101 20 200 20Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M200 62C276 62 338 124 338 200C338 276 276 338 200 338C124 338 62 276 62 200C62 124 124 62 200 62Z"
            stroke="#F1DFA7"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Editorial Typography Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-7 z-10"
            >
              <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-[#F1DFA7]">
                {CLINIC_INFO.trustStatement}
              </p>

              <h1 className="font-display font-semibold tracking-tight text-[clamp(2.35rem,4.5vw,4.15rem)] leading-[1.06] text-[#F7F5EE]">
                Better Health. Happier Pets.{' '}
                <span className="font-serif italic font-medium text-[#F1DFA7] block sm:inline">
                  Longer Together.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#E5EFE7]/90 leading-relaxed max-w-xl">
                Expert veterinary care, modern medical facilities and compassionate attention for every member of your furry family.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/book"
                  onClick={(e) => handleLink(e, '/book')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1DFA7]"
                >
                  Book a Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/services"
                  onClick={(e) => handleLink(e, '/services')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#F7F5EE] border border-[#F7F5EE]/30 hover:bg-[#F7F5EE]/10 rounded-lg transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1DFA7]"
                >
                  Explore Our Services
                </a>
              </div>

              {/* Clean Typographic Clinical Standards Row */}
              <div className="pt-6 border-t border-[#F7F5EE]/15 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <p className="font-display text-2xl font-semibold text-[#F1DFA7] tabular-nums">
                    40 min
                  </p>
                  <p className="text-xs text-[#E5EFE7]/80 mt-0.5">
                    Unhurried Exam Windows
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#F1DFA7] tabular-nums">
                    20 min
                  </p>
                  <p className="text-xs text-[#E5EFE7]/80 mt-0.5">
                    In-House Blood & X-Ray
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#F1DFA7]">
                    Canine / Feline
                  </p>
                  <p className="text-xs text-[#E5EFE7]/80 mt-0.5">
                    Separated Quiet Wings
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Asymmetrical Layered Photographic Composition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative lg:pl-4"
            >
              {/* Main Arched Photography Frame */}
              <div className="relative rounded-t-[180px] rounded-b-3xl overflow-hidden border border-[#F1DFA7]/25 bg-[#113A31] aspect-[4/3] sm:aspect-[16/11]">
                <ResilientImage
                  src={IMAGES.hero}
                  alt="Calm Golden Retriever dog and British Shorthair cat seated together on travertine stone in soft studio lighting"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlapping Sculptural 3D Wellness Inset + Medical Info Cards */}
              <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-6 flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
                {/* 3D Sculptural Medallion */}
                <div className="hidden sm:block w-28 h-28 rounded-full overflow-hidden border-4 border-[#174B40] bg-[#F7F5EE] shrink-0">
                  <ResilientImage
                    src={IMAGES.wellnessSculpture}
                    alt="Sculptural ceramic stethoscope and botanical heart wellness emblem"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Pale Mint Medical Information Card */}
                <div className="bg-[#E5EFE7] text-[#252C2A] rounded-2xl p-4 sm:p-5 border border-[#174B40]/15 max-w-xs">
                  <p className="text-xs font-semibold text-[#174B40]">
                    Same-Visit Diagnostic Clarity
                  </p>
                  <p className="text-xs text-[#252C2A]/80 mt-1 leading-relaxed">
                    Digital ultrasonography, intraoral dental X-rays, and hematology analyzed on-site without multi-day lab delays.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Operational Utility Strip */}
      <div className="bg-[#E5EFE7] border-b border-[#174B40]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#174B40]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2 font-medium">
              <Clock className="w-4 h-4 text-[#174B40]" aria-hidden="true" />
              <span>Mon–Fri 08:00–20:00 · Sat–Sun 09:00–18:00</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#174B40]" aria-hidden="true" />
              <span>{CLINIC_INFO.shortAddress}</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold hover:underline tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="font-semibold underline underline-offset-4 hover:text-[#252C2A]"
            >
              Directions & Urgent Care
            </a>
          </div>
        </div>
      </div>

      {/* C. TRUST & CLINIC INTRODUCTION */}
      <section className="py-20 lg:py-28 bg-[#F7F5EE]" aria-labelledby="intro-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Architectural Clinic Photography */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden border border-[#174B40]/12 aspect-[4/3]">
                <ResilientImage
                  src={IMAGES.consultationSuite}
                  alt="Veterinarian gently examining a spaniel dog inside a sunlit limestone consultation suite"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-serif italic text-[#252C2A]/70 mt-3">
                Fig. 1 — Natural daylight and acoustic sage cabinetry inside Consultation Suite B.
              </p>
            </div>

            {/* Editorial Narrative & 4 Pillars */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
                About Verdant Paws
              </p>
              <h2
                id="intro-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174B40] leading-[1.15]"
              >
                Where Medical Excellence Meets{' '}
                <span className="font-serif italic font-medium">Genuine Compassion.</span>
              </h2>
              <p className="text-base text-[#252C2A]/85 leading-relaxed">
                Verdant Paws was built to replace sterile, noisy waiting rooms with tranquil architectural suites where hospital-grade diagnostics coexist with unhurried empathy. Every detail—from pheromone-balanced feline wings to orthopedic floor mats—helps animals breathe easily while receiving attentive medical care.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-4 border-t border-[#174B40]/12">
                <div>
                  <h3 className="text-sm font-semibold text-[#174B40]">
                    Veterinary Expertise
                  </h3>
                  <p className="text-xs text-[#252C2A]/75 mt-1 leading-relaxed">
                    Experienced DVMs collaborating directly across internal medicine, surgery, and preventive care.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#174B40]">
                    Modern Facilities
                  </h3>
                  <p className="text-xs text-[#252C2A]/75 mt-1 leading-relaxed">
                    Positive-pressure surgical theatre, digital dental radiography, and rapid point-of-care lab.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#174B40]">
                    Personalized Pet Care
                  </h3>
                  <p className="text-xs text-[#252C2A]/75 mt-1 leading-relaxed">
                    Tailored nutrition, vaccine calibration, and medication plans designed for individual temperaments.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#174B40]">
                    Commitment to Wellness
                  </h3>
                  <p className="text-xs text-[#252C2A]/75 mt-1 leading-relaxed">
                    Longitudinal biomarker tracking protecting comfortable longevity from puppyhood through senior years.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#174B40] hover:text-[#252C2A] underline underline-offset-4"
                >
                  Read Our Clinical Philosophy
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. VETERINARY SERVICES DIRECTORY (Asymmetric Editorial + Custom 3D Sculptures) */}
      <section
        className="py-20 lg:py-28 bg-[#E5EFE7]/55 border-y border-[#174B40]/10"
        aria-labelledby="services-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
                Clinical Directory · Nine Core Disciplines
              </p>
              <h2
                id="services-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174B40]"
              >
                Comprehensive Care,{' '}
                <span className="font-serif italic font-medium">Artfully Delivered.</span>
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => handleLink(e, '/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#174B40] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View Full Service Directory
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Spotlight Row: Service 01 + Sculptural 3D Wellness Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            <article className="lg:col-span-7 bg-[#174B40] text-[#F7F5EE] rounded-3xl p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7 space-y-4">
                  <div className="flex items-center gap-3 text-xs text-[#F1DFA7]">
                    <span className="tabular-nums font-semibold">01</span>
                    <span aria-hidden="true">·</span>
                    <span>{VETERINARY_SERVICES[0].category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{VETERINARY_SERVICES[0].duration}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                    {VETERINARY_SERVICES[0].title}
                  </h3>
                  <p className="text-sm text-[#E5EFE7]/85 leading-relaxed">
                    {VETERINARY_SERVICES[0].summary}
                  </p>
                  <div className="pt-2">
                    <a
                      href={`/services/${VETERINARY_SERVICES[0].slug}`}
                      onClick={(e) =>
                        handleLink(e, `/services/${VETERINARY_SERVICES[0].slug}`)
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors"
                    >
                      Explore Consultation Protocol
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="sm:col-span-5 flex flex-col items-center justify-center">
                  <div className="w-44 h-44 rounded-full overflow-hidden border-2 border-[#F1DFA7]/35">
                    <ResilientImage
                      src={IMAGES.consultationSuite}
                      alt="General Veterinary Consultation inside Verdant Paws"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </article>

            {/* Service 02 with Bespoke 3D Ceramic Photo */}
            <article className="lg:col-span-5 bg-[#F7F5EE] rounded-3xl border border-[#174B40]/12 p-7 sm:p-8 flex flex-col justify-between group hover:border-[#174B40]/30 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#174B40]/70">
                    <span className="tabular-nums font-semibold">02</span>
                    <span aria-hidden="true">·</span>
                    <span>{VETERINARY_SERVICES[1].duration}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#174B40]">
                    {VETERINARY_SERVICES[1].title}
                  </h3>
                </div>
                <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-[#174B40]/10">
                  <ResilientImage
                    src={IMAGES.wellnessSculpture}
                    alt="Sculptural ceramic stethoscope and botanical heart"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              <p className="text-sm text-[#252C2A]/80 leading-relaxed mt-4">
                {VETERINARY_SERVICES[1].summary}
              </p>
              <div className="pt-5 mt-5 border-t border-[#174B40]/10 flex items-center justify-between">
                <span className="text-xs text-[#174B40]/70">
                  {VETERINARY_SERVICES[1].category}
                </span>
                <a
                  href={`/services/${VETERINARY_SERVICES[1].slug}`}
                  onClick={(e) =>
                    handleLink(e, `/services/${VETERINARY_SERVICES[1].slug}`)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B40] group-hover:translate-x-0.5 transition-transform"
                >
                  Details
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          {/* Remaining 7 Services in Staggered Architectural Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {VETERINARY_SERVICES.slice(2).map((service, idx) => {
              const spanClass =
                idx === 2 || idx === 6
                  ? 'lg:col-span-6'
                  : idx === 3 || idx === 4 || idx === 5
                  ? 'lg:col-span-4'
                  : 'lg:col-span-6';
              const isEmergency = service.slug === 'emergency-veterinary-care';

              return (
                <article
                  key={service.slug}
                  className={`${spanClass} rounded-3xl p-7 flex flex-col justify-between border transition-colors duration-200 group ${
                    isEmergency
                      ? 'bg-[#F1DFA7]/45 border-[#174B40]/20 hover:border-[#174B40]/45'
                      : 'bg-[#F7F5EE] border-[#174B40]/12 hover:border-[#174B40]/35'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#174B40]/70">
                        <span className="tabular-nums font-semibold">{service.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.duration}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#174B40]">
                        {service.title}
                      </h3>
                    </div>

                    <div className="shrink-0 group-hover:-translate-y-1 transition-transform duration-300">
                      <ServiceSculpture type={service.sculpture} size={72} />
                    </div>
                  </div>

                  <p className="text-sm text-[#252C2A]/80 leading-relaxed mt-3">
                    {service.summary}
                  </p>

                  <div className="pt-5 mt-5 border-t border-[#174B40]/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#252C2A]/65 truncate">
                      {service.tagline}
                    </span>
                    <a
                      href={`/services/${service.slug}`}
                      onClick={(e) => handleLink(e, `/services/${service.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B40] whitespace-nowrap shrink-0 group-hover:underline"
                    >
                      Explore
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. MEET OUR VETERINARY DOCTORS */}
      <section className="py-20 lg:py-28 bg-[#F7F5EE]" aria-labelledby="doctors-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
                Medical Leadership · Doctors of Veterinary Medicine
              </p>
              <h2
                id="doctors-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174B40]"
              >
                The People Behind{' '}
                <span className="font-serif italic font-medium">Their Health.</span>
              </h2>
            </div>
            <a
              href="/doctors"
              onClick={(e) => handleLink(e, '/doctors')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#174B40] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View All Veterinarians
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VETERINARIANS.map((doctor) => (
              <article
                key={doctor.slug}
                className="group flex flex-col justify-between bg-[#E5EFE7]/45 rounded-3xl border border-[#174B40]/12 overflow-hidden hover:border-[#174B40]/35 transition-colors"
              >
                <div>
                  <div className="aspect-[3/4] overflow-hidden bg-[#E5EFE7]">
                    <ResilientImage
                      src={doctor.portrait}
                      alt={`Portrait of ${doctor.name}, ${doctor.role}`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-3">
                    <p className="text-xs text-[#174B40]/75 font-medium">
                      {doctor.credentials}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#174B40]">
                      {doctor.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#252C2A]/70">
                      {doctor.specialization}
                    </p>
                    <p className="text-sm text-[#252C2A]/85 leading-relaxed pt-1">
                      {doctor.shortBio}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#174B40]/10 flex items-center justify-between">
                  <span className="text-xs text-[#174B40]/75">{doctor.consultationDays.split(',').slice(0, 2).join(', ')} +</span>
                  <a
                    href={`/doctors/${doctor.slug}`}
                    onClick={(e) => handleLink(e, `/doctors/${doctor.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B40] hover:underline"
                  >
                    Doctor Profile
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. ADVANCED CLINIC FACILITIES */}
      <section className="py-20 lg:py-28 bg-[#174B40] text-[#F7F5EE]" aria-labelledby="facilities-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
                Hospital Architecture & Equipment
              </p>
              <h2
                id="facilities-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F7F5EE]"
              >
                Designed for Diagnostic Precision &{' '}
                <span className="font-serif italic font-medium text-[#F1DFA7]">Calm Recovery.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Clinic facility suites">
              {CLINIC_FACILITIES.map((suite, idx) => (
                <button
                  key={suite.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFacilityIdx === idx}
                  onClick={() => setActiveFacilityIdx(idx)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    activeFacilityIdx === idx
                      ? 'bg-[#E58B73] text-[#174B40]'
                      : 'bg-[#F7F5EE]/10 text-[#F7F5EE]/85 hover:bg-[#F7F5EE]/20'
                  }`}
                >
                  {suite.index}. {suite.name.split(' ')[0]} {suite.name.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-[#F7F5EE]/15 aspect-[4/3] bg-[#113A31]">
                <ResilientImage
                  src={activeFacility.image}
                  alt={activeFacility.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-serif italic text-[#B8CDB8] mt-3">
                {activeFacility.caption}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs text-[#F1DFA7] font-medium">
                Suite {activeFacility.index} · {activeFacility.subtitle}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F5EE]">
                {activeFacility.name}
              </h3>
              <p className="text-sm sm:text-base text-[#E5EFE7]/85 leading-relaxed">
                {activeFacility.description}
              </p>

              <ul className="space-y-3 pt-4 border-t border-[#F7F5EE]/15">
                {activeFacility.equipmentHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#E5EFE7]/90">
                    <Check className="w-4 h-4 text-[#F1DFA7] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href="/facilities"
                  onClick={(e) => handleLink(e, '/facilities')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F1DFA7] hover:underline underline-offset-4"
                >
                  Tour All Hospital Suites
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. WHY CHOOSE OUR CLINIC */}
      <section className="py-20 lg:py-28 bg-[#F7F5EE]" aria-labelledby="why-choose-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
              Clinical Principles
            </p>
            <h2
              id="why-choose-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174B40]"
            >
              Because Their Wellbeing{' '}
              <span className="font-serif italic font-medium">Comes First.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {WHY_CHOOSE_BLOCKS.map((block) => (
              <div
                key={block.index}
                className="pt-6 border-t border-[#174B40]/15 flex items-start gap-5"
              >
                <div className="shrink-0">
                  <ServiceSculpture type={block.sculpture} size={64} />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#174B40]/65 tabular-nums">
                    {block.index}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#174B40]">
                    {block.title}
                  </h3>
                  <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                    {block.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. PET HEALTHCARE JOURNEY TIMELINE */}
      <section
        className="py-20 lg:py-24 bg-[#E5EFE7]/60 border-y border-[#174B40]/10"
        aria-labelledby="journey-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
                Patient Experience
              </p>
              <h2
                id="journey-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174B40]"
              >
                Your Companion&apos;s Healthcare Journey
              </h2>
            </div>
            <p className="text-xs text-[#174B40]/75">
              Select any stage below to review what happens at each step
            </p>
          </div>

          {/* Connected 5-Step Horizontal Rail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
            {HEALTHCARE_JOURNEY.map((item, idx) => {
              const active = idx === activeJourneyIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveJourneyIdx(idx)}
                  className={`text-left p-5 rounded-2xl border transition-colors ${
                    active
                      ? 'bg-[#174B40] text-[#F7F5EE] border-[#174B40]'
                      : 'bg-[#F7F5EE] text-[#252C2A] border-[#174B40]/12 hover:border-[#174B40]/35'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold tabular-nums ${
                      active ? 'text-[#F1DFA7]' : 'text-[#174B40]/65'
                    }`}
                  >
                    Step {item.step}
                  </p>
                  <p className="font-display text-base font-semibold mt-1.5">
                    {item.title}
                  </p>
                  <p
                    className={`text-xs mt-1 ${
                      active ? 'text-[#B8CDB8]' : 'text-[#252C2A]/65'
                    }`}
                  >
                    {item.duration}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail */}
          <div className="bg-[#F7F5EE] rounded-2xl border border-[#174B40]/12 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#174B40]/70">
                Stage {activeJourney.step} · {activeJourney.duration}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#174B40]">
                {activeJourney.title}
              </h3>
            </div>
            <div className="lg:col-span-8 space-y-2">
              <p className="text-base font-medium text-[#174B40]">
                {activeJourney.summary}
              </p>
              <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                {activeJourney.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* I. PET PARENT TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-[#F7F5EE]" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
                Patient Case Stories
              </p>
              <h2
                id="testimonials-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174B40]"
              >
                Real Stories.{' '}
                <span className="font-serif italic font-medium">Healthier Lives.</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveStoryIdx((prev) =>
                    prev === 0 ? TESTIMONIAL_STORIES.length - 1 : prev - 1
                  )
                }
                aria-label="Previous pet story"
                className="w-11 h-11 rounded-full border border-[#174B40]/20 flex items-center justify-center text-[#174B40] hover:bg-[#E5EFE7] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="text-xs font-medium tabular-nums text-[#174B40]/75">
                0{activeStoryIdx + 1} / 0{TESTIMONIAL_STORIES.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveStoryIdx((prev) =>
                    prev === TESTIMONIAL_STORIES.length - 1 ? 0 : prev + 1
                  )
                }
                aria-label="Next pet story"
                className="w-11 h-11 rounded-full border border-[#174B40]/20 flex items-center justify-center text-[#174B40] hover:bg-[#E5EFE7] transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#E5EFE7]/45 rounded-3xl border border-[#174B40]/12 p-6 sm:p-10">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#174B40]/10">
                <ResilientImage
                  src={activeStory.image}
                  alt={`${activeStory.petName}, ${activeStory.speciesAndBreed}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#174B40]/75">
                <span className="font-semibold text-[#174B40]">{activeStory.petName}</span>
                <span aria-hidden="true">·</span>
                <span>{activeStory.speciesAndBreed}</span>
                <span aria-hidden="true">·</span>
                <span>{activeStory.serviceVisited}</span>
                <span aria-hidden="true">·</span>
                <span>{activeStory.visitMonth}</span>
              </div>

              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#174B40] leading-relaxed">
                &ldquo;{activeStory.quote}&rdquo;
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#174B40]/12 text-xs">
                <div>
                  <p className="font-semibold text-[#174B40]">Presenting Concern</p>
                  <p className="text-[#252C2A]/80 mt-1">{activeStory.beforeSummary}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#174B40]">Clinical Outcome</p>
                  <p className="text-[#252C2A]/80 mt-1">{activeStory.outcomeSummary}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <p className="text-sm font-semibold text-[#174B40]">
                  — {activeStory.petParent}, Pet Parent to {activeStory.petName}
                </p>
                <a
                  href="/testimonials"
                  onClick={(e) => handleLink(e, '/testimonials')}
                  className="text-xs font-semibold text-[#174B40] underline underline-offset-4"
                >
                  All Stories
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BotanicalDivider />
      </div>

      {/* J. PET HEALTH KNOWLEDGE HUB */}
      <section className="py-20 lg:py-28 bg-[#F7F5EE]" aria-labelledby="journal-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/75">
                Verdant Paws Editorial Publication
              </p>
              <h2
                id="journal-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174B40]"
              >
                Pet Health Knowledge Hub
              </h2>
            </div>
            <a
              href="/journal"
              onClick={(e) => handleLink(e, '/journal')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#174B40] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Read Full Publication
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#174B40]/12"
            role="group"
            aria-label="Filter pet health articles by category"
          >
            {JOURNAL_CATEGORIES.map((category) => {
              const active = journalFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setJournalFilter(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#174B40] text-[#F7F5EE]'
                      : 'bg-[#E5EFE7]/75 text-[#174B40] hover:bg-[#B8CDB8]/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Editorial 3-Tier Salience Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Tier 1: Lead Story */}
            <article className="lg:col-span-7 group flex flex-col justify-between bg-[#E5EFE7]/45 rounded-3xl border border-[#174B40]/12 overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={leadArticle.heroImage}
                  alt={leadArticle.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="p-7 sm:p-9 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#174B40]/75">
                  <span className="font-semibold text-[#174B40]">{leadArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readingTime}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#174B40] leading-snug">
                  <a
                    href={`/journal/${leadArticle.slug}`}
                    onClick={(e) => handleLink(e, `/journal/${leadArticle.slug}`)}
                    className="hover:underline underline-offset-4"
                  >
                    {leadArticle.title}
                  </a>
                </h3>
                <p className="text-sm sm:text-base text-[#252C2A]/85 leading-relaxed">
                  {leadArticle.excerpt}
                </p>
                <div className="pt-4 border-t border-[#174B40]/10 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#174B40]">
                    By {leadArticle.authorName}
                  </span>
                  <a
                    href={`/journal/${leadArticle.slug}`}
                    onClick={(e) => handleLink(e, `/journal/${leadArticle.slug}`)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#174B40] hover:underline"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            {/* Tier 2 & 3: Secondary Features + Archive List */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              {secondaryArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-[#F7F5EE] rounded-2xl border border-[#174B40]/12 p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start hover:border-[#174B40]/35 transition-colors"
                >
                  <div className="w-full sm:w-28 h-28 rounded-xl overflow-hidden shrink-0">
                    <ResilientImage
                      src={article.heroImage}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#174B40]/70">
                      <span className="font-semibold text-[#174B40]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#174B40] leading-snug">
                      <a
                        href={`/journal/${article.slug}`}
                        onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                        className="hover:underline"
                      >
                        {article.title}
                      </a>
                    </h3>
                    <p className="text-xs text-[#252C2A]/75">
                      {article.authorName}
                    </p>
                  </div>
                </article>
              ))}

              {archiveArticles.length > 0 && (
                <div className="pt-2 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#174B40]/65">
                    More Veterinary Guides
                  </p>
                  <div className="divide-y divide-[#174B40]/10 border-y border-[#174B40]/10">
                    {archiveArticles.map((article) => (
                      <a
                        key={article.slug}
                        href={`/journal/${article.slug}`}
                        onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                        className="py-3.5 flex items-center justify-between gap-4 group"
                      >
                        <div>
                          <span className="text-xs text-[#174B40]/70">
                            {article.category} · {article.readingTime}
                          </span>
                          <p className="text-sm font-semibold text-[#174B40] group-hover:underline mt-0.5">
                            {article.title}
                          </p>
                        </div>
                        <ArrowRight
                          className="w-4 h-4 text-[#174B40] shrink-0 group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* K. APPOINTMENT BOOKING EXPERIENCE */}
      <BookingSection />

      {/* L. CONTACT & LOCATION */}
      <ContactLocationSection />
    </div>
  );
};
