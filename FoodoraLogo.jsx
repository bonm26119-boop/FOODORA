import React from 'react';

/**
 * Custom FOODORA Ethiopia brand mark.
 * Combines a stylized Ethiopian mesob / cloche silhouette with a rising spice aroma arc.
 */
export default function FoodoraLogo({ variant = 'light', size = 'md', showTagline = false }) {
  const isDarkSurface = variant === 'dark';

  const sizeMap = {
    sm: { box: 'w-9 h-9', title: 'text-lg', sub: 'text-[10px]' },
    md: { box: 'w-10 h-10', title: 'text-xl', sub: 'text-[11px]' },
    lg: { box: 'w-12 h-12', title: 'text-2xl', sub: 'text-xs' },
  };

  const dims = sizeMap[size] || sizeMap.md;

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${dims.box} rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105 ${
          isDarkSurface
            ? 'bg-injera/10 border border-injera/20'
            : 'bg-forest border border-forest-600'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          {/* Spice aroma arc */}
          <path
            d="M14 11.5C15.5 8.5 18.5 7 20 6C21.5 7 24.5 8.5 26 11.5"
            stroke="#E98236"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Dome / Cloche */}
          <path
            d="M8.5 24C8.5 17.6487 13.6487 12.5 20 12.5C26.3513 12.5 31.5 17.6487 31.5 24H8.5Z"
            fill="#F7F1E5"
          />
          {/* Mesob base trapezoid */}
          <path
            d="M11 26.5H29L25.5 33.5H14.5L11 26.5Z"
            fill="#E98236"
          />
          {/* Geometric center diamond */}
          <path
            d="M20 16.5L23 19.5L20 22.5L17 19.5L20 16.5Z"
            fill="#173D32"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-display font-extrabold tracking-tight ${dims.title} ${
              isDarkSurface ? 'text-injera' : 'text-forest'
            }`}
          >
            FOODORA
          </span>
          <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-spice text-white">
            ET
          </span>
        </div>
        {showTagline && (
          <span
            className={`${dims.sub} font-medium tracking-wide mt-0.5 ${
              isDarkSurface ? 'text-injera/75' : 'text-charcoal/65'
            }`}
          >
            Your Cravings, Our Delivery.
          </span>
        )}
      </div>
    </div>
  );
}
