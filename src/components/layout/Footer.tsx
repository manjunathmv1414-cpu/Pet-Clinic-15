import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO, VETERINARY_SERVICES } from '../../data/clinicData';
import { ClinicLogo } from '../graphics/ClinicLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#174B40] text-[#F7F5EE] border-t border-[#F7F5EE]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Editorial Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#F7F5EE]/15">
          {/* Brand Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block focus-visible:outline-2 focus-visible:outline-[#F1DFA7] rounded-md"
            >
              <ClinicLogo variant="light" />
            </a>
            <p className="text-[#E5EFE7]/85 text-sm leading-relaxed max-w-sm">
              {CLINIC_INFO.trustStatement} An architectural veterinary hospital and preventive wellness centre designed for calm animal care and diagnostic precision.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F7F5EE] border border-[#F7F5EE]/25 hover:bg-[#F7F5EE]/10 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#F1DFA7]" aria-hidden="true" />
                WhatsApp Desk
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#F1DFA7]">
              Hospital
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5EFE7]/85">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Our Clinic', path: '/about' },
                { label: 'Our Veterinarians', path: '/doctors' },
                { label: 'Clinic Facilities', path: '/facilities' },
                { label: 'Pet Care & Wellness', path: '/wellness' },
                { label: 'Testimonials', path: '/testimonials' },
                { label: 'Pet Health Journal', path: '/journal' },
                { label: 'FAQs', path: '/faqs' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLink(e, link.path)}
                    className="hover:text-[#F1DFA7] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#F1DFA7]">
              Veterinary Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5EFE7]/85">
              {VETERINARY_SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => handleLink(e, `/services/${service.slug}`)}
                    className="hover:text-[#F1DFA7] transition-colors"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#F1DFA7]">
              Visit & Hours
            </h3>
            <div className="space-y-3 text-sm text-[#E5EFE7]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E58B73] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{CLINIC_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E58B73] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-[#F1DFA7] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
              <div className="pt-2 border-t border-[#F7F5EE]/12 space-y-1.5">
                {CLINIC_INFO.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-2 text-xs">
                    <span className="text-[#B8CDB8]">{row.days}</span>
                    <span className="tabular-nums font-medium text-[#F7F5EE]">{row.time}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F1DFA7] hover:underline"
                >
                  Directions & Urgent Triage Info
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8CDB8]">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.fullName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="hover:text-[#F7F5EE] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-[#F7F5EE] transition-colors"
            >
              Terms & Conditions
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="hover:text-[#F7F5EE] transition-colors"
            >
              Contact
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F5EE] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F5EE] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
