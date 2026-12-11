import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <div>
      <section className="bg-[#174B40] text-[#F7F5EE] py-14 lg:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F1DFA7]">
            Hospital Policies · {CLINIC_INFO.fullName}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="text-xs text-[#B8CDB8]">Last updated: November 2026</p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F7F5EE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#252C2A]/85 leading-relaxed">
          {isPrivacy ? (
            <>
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#174B40]">
                  01. Information Collected for Patient Care
                </h2>
                <p>
                  Verdant Paws Veterinary Hospital collects pet parent contact information, companion medical histories, diagnostic imaging, and vaccination records strictly to provide safe veterinary treatment, coordinate specialist referrals, and deliver appointment reminders.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#174B40]">
                  02. Confidentiality of Veterinary Records
                </h2>
                <p>
                  Medical records are shared exclusively with authorized pet parents, designated emergency hospitals during urgent transfers, or prior/referring veterinarians upon your explicit request. We never sell or distribute client data to third-party advertisers.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#174B40]">
                  03. Contact & Record Requests
                </h2>
                <p>
                  You may request copies of digital radiographs, laboratory results, or data corrections at any time by writing to{' '}
                  <a href={`mailto:${CLINIC_INFO.email}`} className="font-semibold text-[#174B40] underline">
                    {CLINIC_INFO.email}
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#174B40]">
                  01. Veterinary Appointments & Rescheduling
                </h2>
                <p>
                  Because each consultation reserves forty dedicated minutes in our canine or feline wings, we kindly ask for 24 hours’ notice when rescheduling non-urgent visits so families needing prompt care can step into the slot.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#174B40]">
                  02. Informed Consent & Clinical Estimates
                </h2>
                <p>
                  Written diagnostic and surgical estimates are reviewed with you prior to anesthesia, imaging, or hospitalization. In acute life-threatening emergencies, immediate stabilization proceeds under verbal or standing triage consent while updates are communicated continuously.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#174B40]">
                  03. Hospital Safety & Carrier Guidelines
                </h2>
                <p>
                  For the comfort and protection of every patient, dogs enter on non-retractable leashes and cats travel inside secure carriers. Our nursing team is happy to assist from your vehicle upon arrival.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
