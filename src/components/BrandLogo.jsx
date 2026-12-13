import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <rect width="38" height="38" rx="12" fill="#0B2E26" />
        <path
          d="M19 9V29M9 19H29"
          stroke="#F7F5F0"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="19" cy="19" r="4.5" fill="#D95D39" />
      </svg>
      <div className="leading-none">
        <span className="font-display text-xl font-semibold tracking-tight block">
          Clinique Aya
        </span>
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#5C6F68]">
          عيادة آية · Alger
        </span>
      </div>
    </div>
  );
}
