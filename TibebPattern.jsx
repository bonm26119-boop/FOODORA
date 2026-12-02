import React from 'react';

/**
 * Subtle Ethiopian-inspired Tibeb geometric diamond border strip.
 */
export default function TibebPattern({ className = '', tone = 'default' }) {
  const strokePrimary = tone === 'light' ? '#F7F1E5' : '#173D32';
  const strokeAccent = '#E98236';

  return (
    <div
      className={`w-full h-3 overflow-hidden opacity-85 ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`tibeb-strip-${tone}`}
            width="36"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 6 L9 1 L18 6 L9 11 Z"
              fill="none"
              stroke={strokePrimary}
              strokeWidth="1.4"
              strokeOpacity="0.45"
            />
            <path
              d="M18 6 L27 1 L36 6 L27 11 Z"
              fill="none"
              stroke={strokeAccent}
              strokeWidth="1.4"
              strokeOpacity="0.85"
            />
            <circle cx="9" cy="6" r="1.4" fill={strokeAccent} />
            <circle cx="27" cy="6" r="1.4" fill={strokePrimary} fillOpacity="0.65" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#tibeb-strip-${tone})`} />
      </svg>
    </div>
  );
}
