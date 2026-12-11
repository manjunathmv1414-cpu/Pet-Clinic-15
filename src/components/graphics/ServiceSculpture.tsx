import React from 'react';
import type { SculptureKey } from '../../types';

interface ServiceSculptureProps {
  type: SculptureKey;
  size?: number;
  className?: string;
}

/**
 * Custom 3D-inspired sculptural veterinary medical graphics crafted with
 * multi-layered matte ceramic gradients, brushed brass highlights, and organic shadows.
 */
export const ServiceSculpture: React.FC<ServiceSculptureProps> = ({
  type,
  size = 84,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none transition-transform duration-300 ease-out ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sage3d-${type}`} x1="14" y1="10" x2="82" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D6E6D6" />
          <stop offset="55%" stopColor="#9DB89E" />
          <stop offset="100%" stopColor="#5D8476" />
        </linearGradient>
        <linearGradient id={`emerald3d-${type}`} x1="20" y1="12" x2="78" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A6E5F" />
          <stop offset="100%" stopColor="#10382F" />
        </linearGradient>
        <linearGradient id={`coral3d-${type}`} x1="20" y1="16" x2="76" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F2A995" />
          <stop offset="65%" stopColor="#E58B73" />
          <stop offset="100%" stopColor="#B85F49" />
        </linearGradient>
        <linearGradient id={`butter3d-${type}`} x1="18" y1="18" x2="74" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAF0C8" />
          <stop offset="100%" stopColor="#D9BE74" />
        </linearGradient>
        <radialGradient id={`shadow3d-${type}`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(48 83) rotate(90) scale(7 28)">
          <stop stopColor="#174B40" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#174B40" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft grounded studio plinth shadow */}
      <ellipse cx="48" cy="83" rx="28" ry="6.5" fill={`url(#shadow3d-${type})`} />

      {type === 'consultation' && (
        <g>
          {/* Matte ceramic plinth disc */}
          <circle cx="48" cy="46" r="30" fill={`url(#sage3d-${type})`} />
          <circle cx="48" cy="44" r="24" fill="#F7F5EE" fillOpacity="0.88" />
          {/* Sculptural 3D stethoscope loop */}
          <path
            d="M35 32V44C35 51.18 40.82 57 48 57C55.18 57 61 51.18 61 44V32"
            stroke={`url(#emerald3d-${type})`}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M48 57V64C48 68 51.5 70 55 70C59 70 62 66.8 62 62.5V54"
            stroke={`url(#emerald3d-${type})`}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Coral ceramic chestpiece */}
          <circle cx="62" cy="51" r="7.5" fill={`url(#coral3d-${type})`} />
          <circle cx="62" cy="51" r="3.2" fill={`url(#butter3d-${type})`} />
          {/* Ear tips */}
          <circle cx="35" cy="30" r="3" fill={`url(#butter3d-${type})`} />
          <circle cx="61" cy="30" r="3" fill={`url(#butter3d-${type})`} />
        </g>
      )}

      {type === 'preventive' && (
        <g>
          {/* Sculptural layered organic shield */}
          <path
            d="M48 14L74 25V46C74 62.5 62.8 74.5 48 80C33.2 74.5 22 62.5 22 46V25L48 14Z"
            fill={`url(#emerald3d-${type})`}
          />
          <path
            d="M48 20L68 28.5V45.5C68 58.5 59.3 68 48 72.5C36.7 68 28 58.5 28 45.5V28.5L48 20Z"
            fill={`url(#sage3d-${type})`}
          />
          {/* Botanical heart leaf relief */}
          <path
            d="M48 31C42 36.5 39 42.5 39 47.5C39 52.5 43 56.5 48 56.5C53 56.5 57 52.5 57 47.5C57 42.5 54 36.5 48 31Z"
            fill={`url(#coral3d-${type})`}
          />
          <path d="M48 38V53" stroke="#F7F5EE" strokeWidth="2" strokeLinecap="round" />
          <circle cx="48" cy="45" r="2.2" fill={`url(#butter3d-${type})`} />
        </g>
      )}

      {type === 'vaccination' && (
        <g>
          {/* Ceramic protective ring */}
          <circle cx="48" cy="47" r="28" fill={`url(#butter3d-${type})`} fillOpacity="0.55" />
          {/* Tilted 3D precision vial & dropper */}
          <g transform="rotate(-32 48 47)">
            <rect x="38" y="24" width="20" height="44" rx="9" fill={`url(#emerald3d-${type})`} />
            <rect x="41.5" y="31" width="13" height="28" rx="6" fill={`url(#sage3d-${type})`} />
            <rect x="41.5" y="42" width="13" height="17" rx="5" fill={`url(#coral3d-${type})`} />
            <rect x="41" y="17" width="14" height="7" rx="3" fill={`url(#butter3d-${type})`} />
          </g>
          <circle cx="66" cy="31" r="6" fill={`url(#coral3d-${type})`} />
          <path d="M63.5 31L65.3 32.8L68.8 29.2" stroke="#F7F5EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {type === 'surgery' && (
        <g>
          {/* Architectural sterile ring */}
          <rect x="18" y="20" width="60" height="54" rx="18" fill={`url(#emerald3d-${type})`} />
          <rect x="24" y="26" width="48" height="42" rx="13" fill="#F7F5EE" fillOpacity="0.92" />
          {/* Precision suture & pulse arch */}
          <path
            d="M31 48H39L43.5 37L49.5 57L54.5 45L58 48H65"
            stroke={`url(#coral3d-${type})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="67" cy="27" r="8" fill={`url(#butter3d-${type})`} />
          <path d="M67 23.5V30.5M63.5 27H70.5" stroke="#174B40" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {type === 'diagnostics' && (
        <g>
          {/* Layered lens & acoustic ultrasound wave */}
          <circle cx="44" cy="45" r="24" fill={`url(#sage3d-${type})`} />
          <circle cx="44" cy="45" r="16" fill={`url(#emerald3d-${type})`} />
          <circle cx="44" cy="45" r="9" fill={`url(#butter3d-${type})`} />
          <circle cx="41" cy="42" r="2.5" fill="#F7F5EE" />
          {/* Sculptural probe arm & coral wave */}
          <path
            d="M60 61L74 75"
            stroke={`url(#emerald3d-${type})`}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M55 24C63 26 70 33 72 41"
            stroke={`url(#coral3d-${type})`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M57 17C68 20 76 28 79 39"
            stroke={`url(#coral3d-${type})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
        </g>
      )}

      {type === 'dental' && (
        <g>
          {/* Soft sage pedestal */}
          <circle cx="48" cy="47" r="29" fill={`url(#sage3d-${type})`} fillOpacity="0.55" />
          {/* Sculptural matte-ivory molar contour */}
          <path
            d="M32 32C32 24.5 38.5 21 44 24.5C46.5 26 49.5 26 52 24.5C57.5 21 64 24.5 64 32C64 41 60.5 47 59 57C58 63 54 68 51.5 68C49.2 68 49 60 48 60C47 60 46.8 68 44.5 68C42 68 38 63 37 57C35.5 47 32 41 32 32Z"
            fill="#F7F5EE"
            stroke={`url(#emerald3d-${type})`}
            strokeWidth="2.8"
          />
          <circle cx="58" cy="31" r="7" fill={`url(#coral3d-${type})`} />
          <path d="M55.5 31L57.5 33L61 29.2" stroke="#F7F5EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="38" cy="33" r="2.5" fill={`url(#butter3d-${type})`} />
        </g>
      )}

      {type === 'nutrition' && (
        <g>
          {/* Ceramic bowl vessel */}
          <path
            d="M22 48C22 46 24 44 26 44H70C72 44 74 46 74 48C74 62 63 72 48 72C33 72 22 62 22 48Z"
            fill={`url(#emerald3d-${type})`}
          />
          <ellipse cx="48" cy="44" rx="25" ry="6" fill={`url(#butter3d-${type})`} />
          {/* Botanical nutrient spheres & leaf */}
          <circle cx="39" cy="41" r="6" fill={`url(#coral3d-${type})`} />
          <circle cx="52" cy="40" r="7" fill={`url(#sage3d-${type})`} />
          <path
            d="M52 21C46.5 25 45 31 47.5 35.5C52.5 35 57.5 30 57.5 24.5C56 23 54 21.8 52 21Z"
            fill={`url(#emerald3d-${type})`}
          />
        </g>
      )}

      {type === 'senior' && (
        <g>
          {/* Overlapping golden-hour horizon circles */}
          <circle cx="48" cy="46" r="29" fill={`url(#butter3d-${type})`} />
          <circle cx="48" cy="46" r="21" fill={`url(#sage3d-${type})`} />
          {/* Gentle intertwined care rings */}
          <circle cx="42" cy="46" r="10" stroke={`url(#emerald3d-${type})`} strokeWidth="4.5" />
          <circle cx="54" cy="46" r="10" stroke={`url(#coral3d-${type})`} strokeWidth="4.5" />
          <circle cx="48" cy="46" r="3" fill="#F7F5EE" />
        </g>
      )}

      {type === 'emergency' && (
        <g>
          {/* High-visibility coral sculptural cross capsule */}
          <rect x="20" y="20" width="56" height="54" rx="20" fill={`url(#coral3d-${type})`} />
          <rect x="42" y="30" width="12" height="34" rx="4" fill="#F7F5EE" />
          <rect x="31" y="41" width="34" height="12" rx="4" fill="#F7F5EE" />
          <circle cx="67" cy="27" r="7" fill={`url(#emerald3d-${type})`} />
          <circle cx="67" cy="27" r="2.8" fill={`url(#butter3d-${type})`} />
        </g>
      )}
    </svg>
  );
};
