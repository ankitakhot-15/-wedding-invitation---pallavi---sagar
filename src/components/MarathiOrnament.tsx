import React from 'react';

export const LotusDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 my-6 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 max-w-[112px] bg-gradient-to-r from-transparent to-[#A98A46]/65" />
    <svg
      width="34"
      height="22"
      viewBox="0 0 34 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#A98A46] shrink-0"
    >
      <path
        d="M17 2.5C15.1 7.2 15.1 11.4 17 15C18.9 11.4 18.9 7.2 17 2.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        fill="#E6A6BD"
        fillOpacity="0.45"
      />
      <path
        d="M17 15C12.8 13.4 10.2 9.8 9.2 6.2C12.6 7.3 15.1 10.4 17 15Z"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="#EFC0CE"
        fillOpacity="0.35"
      />
      <path
        d="M17 15C21.2 13.4 23.8 9.8 24.8 6.2C21.4 7.3 18.9 10.4 17 15Z"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="#EFC0CE"
        fillOpacity="0.35"
      />
      <path
        d="M17 16.5C11.3 16.5 7.2 13.8 4.6 10.8C8.2 11.3 12.3 13 17 16.5Z"
        stroke="currentColor"
        strokeWidth="1.05"
      />
      <path
        d="M17 16.5C22.7 16.5 26.8 13.8 29.4 10.8C25.8 11.3 21.7 13 17 16.5Z"
        stroke="currentColor"
        strokeWidth="1.05"
      />
      <circle cx="17" cy="18.6" r="1.4" fill="#D3A03E" />
    </svg>
    <span className="h-px flex-1 max-w-[112px] bg-gradient-to-l from-transparent to-[#A98A46]/65" />
  </div>
);

export const LotusBlossom: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="lotusCore" cx="50%" cy="62%" r="55%">
        <stop offset="0%" stopColor="#FFF0F5" />
        <stop offset="55%" stopColor="#E47CA0" />
        <stop offset="100%" stopColor="#B83B64" />
      </radialGradient>
      <linearGradient id="lotusGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5D78E" />
        <stop offset="100%" stopColor="#B48228" />
      </linearGradient>
    </defs>
    <path
      d="M32 48C20 47 10 40 7 31C16 32 25 36 32 48Z"
      fill="#F3B8CC"
      stroke="url(#lotusGold)"
      strokeWidth="1.2"
    />
    <path
      d="M32 48C44 47 54 40 57 31C48 32 39 36 32 48Z"
      fill="#F3B8CC"
      stroke="url(#lotusGold)"
      strokeWidth="1.2"
    />
    <path
      d="M32 46C22 41 15 31 15 19C23 23 29 33 32 46Z"
      fill="#E991B0"
      stroke="url(#lotusGold)"
      strokeWidth="1.2"
    />
    <path
      d="M32 46C42 41 49 31 49 19C41 23 35 33 32 46Z"
      fill="#E991B0"
      stroke="url(#lotusGold)"
      strokeWidth="1.2"
    />
    <path
      d="M32 10C25 22 25 35 32 47C39 35 39 22 32 10Z"
      fill="url(#lotusCore)"
      stroke="url(#lotusGold)"
      strokeWidth="1.3"
    />
    <circle cx="32" cy="49" r="3.2" fill="#D3A03E" />
  </svg>
);

export const KalashCrest: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
    <path
      d="M22 10C20.3 13 20.3 16 22 18C23.7 16 23.7 13 22 10Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M15.5 16.5C17 15 19.5 16.5 20 18.5M28.5 16.5C27 15 24.5 16.5 24 18.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M16.5 21H27.5L26 24.5C28.5 26.2 28.8 30.2 26 32.5H18C15.2 30.2 15.5 26.2 18 24.5L16.5 21Z"
      stroke="currentColor"
      strokeWidth="1.35"
      fill="currentColor"
      fillOpacity="0.14"
      strokeLinejoin="round"
    />
    <path d="M18.5 27.5H25.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M16 34.5H28" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const DholIllustration: React.FC<{ className?: string }> = ({ className = 'w-44 h-36' }) => (
  <svg
    viewBox="0 0 220 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="dholWood" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#B86B27" />
        <stop offset="45%" stopColor="#8A4216" />
        <stop offset="100%" stopColor="#4F1E09" />
      </linearGradient>
      <linearGradient id="dholHead" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF7E2" />
        <stop offset="100%" stopColor="#DEC28E" />
      </linearGradient>
      <linearGradient id="dholGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F5D582" />
        <stop offset="50%" stopColor="#D39D36" />
        <stop offset="100%" stopColor="#F5D582" />
      </linearGradient>
    </defs>
    <path
      d="M46 38C82 22 138 22 174 38L174 122C138 138 82 138 46 122Z"
      fill="url(#dholWood)"
      stroke="url(#dholGold)"
      strokeWidth="2.5"
    />
    <path
      d="M92 27C104 25 116 25 128 27L128 133C116 135 104 135 92 133Z"
      fill="#8C1A2B"
      fillOpacity="0.88"
    />
    <path d="M92 27V133M128 27V133" stroke="#F4CE74" strokeWidth="2" />
    <path
      d="M52 44L84 124M74 34L108 130M108 30L144 128M144 34L168 116M52 116L84 36M74 126L108 30M108 130L144 32M144 126L168 44"
      stroke="#F5DCA0"
      strokeWidth="2.2"
      strokeOpacity="0.85"
      strokeLinecap="round"
    />
    <ellipse cx="46" cy="80" rx="18" ry="44" fill="url(#dholHead)" stroke="#D3A03E" strokeWidth="3.5" />
    <ellipse cx="46" cy="80" rx="10" ry="26" stroke="#9A3340" strokeWidth="1.4" strokeDasharray="3 3" />
    <ellipse cx="174" cy="80" rx="18" ry="44" fill="url(#dholHead)" stroke="#D3A03E" strokeWidth="3.5" />
    <ellipse cx="174" cy="80" rx="10" ry="26" stroke="#9A3340" strokeWidth="1.4" strokeDasharray="3 3" />
    <circle cx="84" cy="80" r="6" fill="#E6B958" stroke="#5E270E" strokeWidth="1.5" />
    <circle cx="136" cy="80" r="6" fill="#E6B958" stroke="#5E270E" strokeWidth="1.5" />
    <line x1="70" y1="12" x2="152" y2="54" stroke="#F4D38B" strokeWidth="4.5" strokeLinecap="round" />
    <line x1="150" y1="12" x2="68" y2="54" stroke="#E5B351" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="68" cy="11" r="5" fill="#FFF3D2" />
    <circle cx="152" cy="11" r="5" fill="#FFF3D2" />
  </svg>
);

export const ButterflyMark: React.FC<{
  className?: string;
  primaryColor?: string;
  accentColor?: string;
}> = ({ className = 'w-14 h-12', primaryColor = '#D3A03E', accentColor = '#E26A93' }) => (
  <svg
    viewBox="0 0 64 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M31 25C25 10 9 4 5 14C2 22 14 28 24 27C13 30 8 40 16 44C23 47 29 37 31 29Z"
      fill={primaryColor}
      fillOpacity="0.92"
      stroke="#FFF4D4"
      strokeWidth="1"
    />
    <circle cx="16" cy="17" r="3" fill={accentColor} fillOpacity="0.85" />
    <path
      d="M33 25C39 10 55 4 59 14C62 22 50 28 40 27C51 30 56 40 48 44C41 47 35 37 33 29Z"
      fill={primaryColor}
      fillOpacity="0.92"
      stroke="#FFF4D4"
      strokeWidth="1"
    />
    <circle cx="48" cy="17" r="3" fill={accentColor} fillOpacity="0.85" />
    <ellipse cx="32" cy="27" rx="2.2" ry="9" fill="#4A3524" />
    <path d="M31 18C29 12 26 9 24 9M33 18C35 12 38 9 40 9" stroke="#4A3524" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const BrideCrestIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 5C13.5 10 13.5 15 16 19.5C18.5 15 18.5 10 16 5Z"
      fill="#FFF7FA"
      fillOpacity="0.92"
    />
    <path d="M16 19.5C10.5 18 7 14 6 9.5C10.8 11 14 14.5 16 19.5Z" fill="#FFD9E6" />
    <path d="M16 19.5C21.5 18 25 14 26 9.5C21.2 11 18 14.5 16 19.5Z" fill="#FFD9E6" />
    <path d="M9 22.5C12.5 21.5 19.5 21.5 23 22.5" stroke="#FFF7FA" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16" cy="25.5" r="1.8" fill="#FFF2C2" />
  </svg>
);

export const GroomCrestIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M6 21L9 11L16 16L23 11L26 21H6Z"
      fill="#FFF8E5"
      fillOpacity="0.92"
      stroke="#FFF8E5"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="8.5" r="2" fill="#FFF8E5" />
    <circle cx="9" cy="9.5" r="1.4" fill="#FFF2C2" />
    <circle cx="23" cy="9.5" r="1.4" fill="#FFF2C2" />
    <line x1="7" y1="24.5" x2="25" y2="24.5" stroke="#FFF8E5" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
