import React from 'react';

interface SeedGrowLogoProps {
  className?: string;
}

export const SeedGrowLogo: React.FC<SeedGrowLogoProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width="64"
    height="64"
    fill="none"
    role="img"
    aria-label="Seed & Grow"
    className={`shrink-0 ${className}`}
  >
    <rect width="64" height="64" rx="16" fill="#012d1d" />
    <path
      d="M32 10L50 18V33C50 44.2 42.3 52.8 32 56C21.7 52.8 14 44.2 14 33V18L32 10Z"
      fill="#006c48"
      fillOpacity="0.35"
      stroke="#92f7c3"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M32 45V27" stroke="#92f7c3" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M32 33C32 25.5 37.5 21 44 21C44 28 39 33 32 33Z" fill="#92f7c3" />
    <path d="M32 37C32 30.5 27 26.5 21 26.5C21 33 25.5 37 32 37Z" fill="#ffffff" fillOpacity="0.92" />
    <circle cx="32" cy="46.5" r="2.4" fill="#92f7c3" />
  </svg>
);
