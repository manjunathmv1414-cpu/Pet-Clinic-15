import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ClinicLogo } from '../graphics/ClinicLogo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const PRIMARY_NAV_LINKS = [
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Journal', path: '/journal' },
];

const MOBILE_ALL_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Our Clinic', path: '/about' },
  { label: 'Veterinary Services', path: '/services' },
  { label: 'Our Veterinarians', path: '/doctors' },
  { label: 'Clinic Facilities', path: '/facilities' },
  { label: 'Pet Care & Wellness', path: '/wellness' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Pet Health Journal', path: '/journal' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact Us', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#174B40]/95 backdrop-blur-md border-b border-[#F7F5EE]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1DFA7] rounded-md shrink-0"
          aria-label="Verdant Paws Veterinary Hospital Home"
        >
          <ClinicLogo variant="light" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {PRIMARY_NAV_LINKS.map((item) => {
            const isActive =
              currentPath === item.path || currentPath.startsWith(`${item.path}/`);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLink(e, item.path)}
                className={`relative py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1DFA7] rounded-sm ${
                  isActive
                    ? 'text-[#F1DFA7]'
                    : 'text-[#F7F5EE]/85 hover:text-[#F7F5EE]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-px transition-transform duration-200 origin-left ${
                    isActive
                      ? 'bg-[#E58B73] scale-x-100'
                      : 'bg-[#F1DFA7] scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/book"
            onClick={(e) => handleLink(e, '/book')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#174B40] bg-[#E58B73] hover:bg-[#eda08b] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1DFA7]"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F7F5EE] hover:bg-[#F7F5EE]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#F1DFA7]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#174B40] border-t border-[#F7F5EE]/12 px-6 py-6 max-h-[calc(100vh-68px)] overflow-y-auto">
          <nav className="grid grid-cols-1 gap-1" aria-label="Mobile navigation">
            {MOBILE_ALL_LINKS.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path !== '/' && currentPath.startsWith(`${item.path}/`));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLink(e, item.path)}
                  className={`py-3 px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F7F5EE]/10 text-[#F1DFA7]'
                      : 'text-[#F7F5EE]/90 hover:bg-[#F7F5EE]/8'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-5 pt-5 border-t border-[#F7F5EE]/15">
            <a
              href="/book"
              onClick={(e) => handleLink(e, '/book')}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-semibold text-[#174B40] bg-[#E58B73] rounded-lg"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
