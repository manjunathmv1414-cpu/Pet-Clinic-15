import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Mail, Clock, ExternalLink, AlertCircle } from 'lucide-react';
import { CLINIC_INFO, IMAGES } from '../../data/clinicData';
import { ResilientImage } from '../ui/ResilientImage';

type MapFocus = 'canine' | 'feline' | 'parking';

export const ContactLocationSection: React.FC = () => {
  const [mapFocus, setMapFocus] = useState<MapFocus>('canine');

  const focusDescriptions: Record<MapFocus, string> = {
    canine: 'Main limestone entrance on Waverly Place opening directly into sunlit canine greeting bays.',
    feline: 'Dedicated quiet side portico off Botanical Mews—screened from dogs with direct feline suite access.',
    parking: 'Six reserved caregiver bays with zero-step ramp access for orthopedic & senior patients.',
  };

  return (
    <section className="py-20 lg:py-24 bg-[#F7F5EE]" aria-labelledby="contact-location-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Clinic Details & Direct Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-widest uppercase text-[#174B40]/70">
                Botanical Quarter · Portland
              </p>
              <h2
                id="contact-location-heading"
                className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#174B40]"
              >
                Visit Our Hospital
              </h2>
              <p className="text-sm text-[#252C2A]/80 leading-relaxed">
                Thoughtfully sited on Waverly Place with step-free arrival, separate feline entry, and tranquil garden views from every consultation suite.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#174B40]/12 pt-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#174B40] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#174B40]/70 uppercase tracking-wider">
                    Clinic Address
                  </p>
                  <p className="text-sm font-medium text-[#252C2A] mt-0.5">
                    {CLINIC_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#174B40] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="w-full">
                  <p className="text-xs font-semibold text-[#174B40]/70 uppercase tracking-wider mb-1.5">
                    Opening Hours
                  </p>
                  <div className="space-y-1">
                    {CLINIC_INFO.hours.map((item) => (
                      <div key={item.days} className="flex justify-between text-sm max-w-xs">
                        <span className="text-[#252C2A]/80">{item.days}</span>
                        <span className="font-semibold text-[#174B40] tabular-nums">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <AlertCircle className="w-5 h-5 text-[#B85F49] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#B85F49] uppercase tracking-wider">
                    Urgent Triage Line
                  </p>
                  <p className="text-sm text-[#252C2A] mt-0.5">
                    Call{' '}
                    <a
                      href={CLINIC_INFO.emergencyPhoneHref}
                      className="font-semibold text-[#174B40] underline tabular-nums"
                    >
                      {CLINIC_INFO.emergencyPhoneDisplay}
                    </a>{' '}
                    ahead of arrival for immediate daytime stabilization (08:00 – 22:00).
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#174B40] text-[#F7F5EE] hover:bg-[#1f5e50] rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F1DFA7]" aria-hidden="true" />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#E5EFE7] text-[#174B40] hover:bg-[#B8CDB8]/55 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#174B40]/20 text-[#174B40] hover:bg-[#E5EFE7]/60 rounded-lg transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Clinic
              </a>
            </div>
          </div>

          {/* Right Column: Split Architectural Map + Clinic Photography */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Interactive Architectural District Map */}
            <div className="md:col-span-7 bg-[#E5EFE7] rounded-2xl border border-[#174B40]/12 p-5 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#174B40]">
                  Hospital Arrival Wayfinding
                </span>
                <a
                  href={CLINIC_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B40] hover:underline"
                >
                  Open Google Maps
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              {/* Interactive SVG Campus Map */}
              <div className="relative rounded-xl overflow-hidden bg-[#F7F5EE] border border-[#174B40]/10 p-3">
                <svg
                  viewBox="0 0 360 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Architectural site map of Verdant Paws Veterinary Hospital at 418 Waverly Place"
                >
                  {/* District blocks */}
                  <rect width="360" height="220" fill="#F7F5EE" />
                  {/* Streets */}
                  <path d="M0 165H360" stroke="#B8CDB8" strokeWidth="18" strokeOpacity="0.45" />
                  <path d="M275 0V220" stroke="#B8CDB8" strokeWidth="14" strokeOpacity="0.45" />
                  <text x="18" y="169" fill="#174B40" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.75">
                    WAVERLY PLACE
                  </text>
                  <text x="282" y="95" fill="#174B40" fontSize="7.5" fontFamily="DM Sans, sans-serif" opacity="0.75" transform="rotate(90 282 95)">
                    BOTANICAL MEWS
                  </text>

                  {/* Hospital Footprint */}
                  <rect x="44" y="34" width="196" height="106" rx="14" fill="#174B40" />
                  <rect x="54" y="44" width="90" height="86" rx="8" fill="#215F52" />
                  <rect x="152" y="44" width="78" height="86" rx="8" fill="#215F52" />
                  <text x="64" y="64" fill="#F1DFA7" fontSize="8.5" fontWeight="600" fontFamily="Sora, sans-serif">
                    CANINE WING
                  </text>
                  <text x="160" y="64" fill="#E5EFE7" fontSize="8.5" fontWeight="600" fontFamily="Sora, sans-serif">
                    FELINE WING
                  </text>
                  <text x="64" y="82" fill="#B8CDB8" fontSize="7" fontFamily="DM Sans, sans-serif">
                    Suites 1–2 · Imaging
                  </text>
                  <text x="160" y="82" fill="#B8CDB8" fontSize="7" fontFamily="DM Sans, sans-serif">
                    Quiet Suites 3–4
                  </text>

                  {/* Interactive Markers */}
                  <g
                    onClick={() => setMapFocus('canine')}
                    className="cursor-pointer"
                  >
                    <circle
                      cx="98"
                      cy="144"
                      r={mapFocus === 'canine' ? 11 : 8}
                      fill={mapFocus === 'canine' ? '#E58B73' : '#F1DFA7'}
                      stroke="#174B40"
                      strokeWidth="2"
                    />
                    <text x="98" y="147" textAnchor="middle" fill="#174B40" fontSize="8" fontWeight="700">
                      1
                    </text>
                  </g>

                  <g
                    onClick={() => setMapFocus('feline')}
                    className="cursor-pointer"
                  >
                    <circle
                      cx="244"
                      cy="88"
                      r={mapFocus === 'feline' ? 11 : 8}
                      fill={mapFocus === 'feline' ? '#E58B73' : '#F1DFA7'}
                      stroke="#174B40"
                      strokeWidth="2"
                    />
                    <text x="244" y="91" textAnchor="middle" fill="#174B40" fontSize="8" fontWeight="700">
                      2
                    </text>
                  </g>

                  <g
                    onClick={() => setMapFocus('parking')}
                    className="cursor-pointer"
                  >
                    <rect x="300" y="34" width="44" height="106" rx="8" fill="#E5EFE7" stroke="#B8CDB8" />
                    <circle
                      cx="322"
                      cy="88"
                      r={mapFocus === 'parking' ? 11 : 8}
                      fill={mapFocus === 'parking' ? '#E58B73' : '#F1DFA7'}
                      stroke="#174B40"
                      strokeWidth="2"
                    />
                    <text x="322" y="91" textAnchor="middle" fill="#174B40" fontSize="8" fontWeight="700">
                      P
                    </text>
                  </g>
                </svg>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { key: 'canine' as const, label: '1. Main Canine Entry' },
                    { key: 'feline' as const, label: '2. Quiet Feline Portico' },
                    { key: 'parking' as const, label: 'P. Step-Free Parking' },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setMapFocus(tab.key)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                        mapFocus === tab.key
                          ? 'bg-[#174B40] text-[#F7F5EE]'
                          : 'bg-[#F7F5EE] text-[#174B40] hover:bg-[#B8CDB8]/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#252C2A]/85 leading-relaxed">
                  {focusDescriptions[mapFocus]}
                </p>
              </div>
            </div>

            {/* Clinic Architectural Photo Frame */}
            <div className="md:col-span-5 rounded-2xl overflow-hidden border border-[#174B40]/12 relative min-h-[260px]">
              <ResilientImage
                src={IMAGES.consultationSuite}
                alt="Sunlit consultation room inside Verdant Paws Veterinary Hospital"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#174B40]/90 via-[#174B40]/50 to-transparent text-[#F7F5EE]">
                <p className="text-xs font-medium text-[#F1DFA7]">Waverly Place Interior</p>
                <p className="text-xs mt-0.5 text-[#F7F5EE]/90">
                  Arched limestone daylight & calm acoustic timber suites
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
