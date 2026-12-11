import React from 'react';

interface ClinicLogoProps {
  variant?: 'light' | 'dark';
  showMark?: boolean;
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({
  variant = 'light',
  showMark = true,
}) => {
  const textColor = variant === 'light' ? 'text-[#F7F5EE]' : 'text-[#174B40]';
  const strokeMain = variant === 'light' ? '#F1DFA7' : '#174B40';
  const accentFill = '#E58B73';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${textColor}`}>
      {showMark && (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="2"
            y="2"
            width="28"
            height="28"
            rx="9"
            stroke={strokeMain}
            strokeWidth="1.5"
          />
          <path
            d="M16 7.5C11.5 11.5 10 15.2 10 18.5C10 21.8 12.7 24.5 16 24.5C19.3 24.5 22 21.8 22 18.5C22 15.2 20.5 11.5 16 7.5Z"
            stroke={strokeMain}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="17.5" r="2.6" fill={accentFill} />
        </svg>
      )}
      <span className="font-display font-semibold tracking-tight text-lg">
        Verdant Paws
      </span>
    </span>
  );
};

export const BotanicalDivider: React.FC<{ tone?: 'light' | 'dark' }> = ({ tone = 'dark' }) => {
  const line = tone === 'light' ? 'bg-[#F7F5EE]/15' : 'bg-[#174B40]/15';
  const stroke = tone === 'light' ? '#F1DFA7' : '#174B40';

  return (
    <div className="flex items-center gap-4 my-2" aria-hidden="true">
      <div className={`h-px flex-1 ${line}`} />
      <svg width="36" height="16" viewBox="0 0 36 16" fill="none">
        <path
          d="M2 8H12M24 8H34"
          stroke={stroke}
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M18 3C15.5 5.5 15.5 10.5 18 13C20.5 10.5 20.5 5.5 18 3Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <circle cx="18" cy="8" r="1.5" fill="#E58B73" />
      </svg>
      <div className={`h-px flex-1 ${line}`} />
    </div>
  );
};
