import React from 'react'

/**
 * Hand-drawn original bakery logo mark (cherry + miniature cake)
 */
export function CherryCakeMark({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {/* Cherry stem */}
      <path
        d="M24 17C24 11 29 7 34 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M24 17C23 12 19 8 15 9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Leaf */}
      <path
        d="M29 8.5C32 6 36 7 37 10.5C33.5 11.5 30.5 11 29 8.5Z"
        fill="#DCE5CD"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Cherry berry */}
      <circle cx="24" cy="18.5" r="4.5" fill="#781D35" />
      <circle cx="22.5" cy="17" r="1.2" fill="#F8D8D8" />
      {/* Cake frosting top */}
      <path
        d="M11 28C11 24.5 15 23 24 23C33 23 37 24.5 37 28C35.2 30 33.4 30 31.8 28.5C30 30.5 27.6 30.5 26 28.5C24.4 30.5 22 30.5 20.2 28.5C18.4 30.5 16 30.5 14.4 28.5C12.8 30 11.5 29.8 11 28Z"
        fill="#F8D8D8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Cake base */}
      <path
        d="M13 28.5V36C13 37.1 14 38 15.2 38H32.8C34 38 35 37.1 35 36V28.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Plate */}
      <path
        d="M8 38.5H40"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Hand-drawn sparkle flourish
 */
export function SparkleDoodle({ className = 'w-6 h-6 text-rose' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 3C16.5 11 21 15.5 29 16C21 16.5 16.5 21 16 29C15.5 21 11 16.5 3 16C11 15.5 15.5 11 16 3Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * Hand-drawn whisk illustration
 */
export function WhiskIllustration({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 46L30 34"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect
        x="8"
        y="47"
        width="14"
        height="7"
        rx="3.5"
        transform="rotate(-45 8 47)"
        fill="#F8D8D8"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <ellipse
        cx="41"
        cy="23"
        rx="14"
        ry="9"
        transform="rotate(-45 41 23)"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <ellipse
        cx="41"
        cy="23"
        rx="14"
        ry="4.5"
        transform="rotate(-45 41 23)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line
        x1="31"
        y1="33"
        x2="51"
        y2="13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Hand-drawn twin cherries decoration
 */
export function TwinCherries({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 40C20 26 28 16 38 12M42 44C44 30 42 20 38 12"
        stroke="#492C28"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M38 12C43 9 50 11 52 16C46 18 41 16 38 12Z"
        fill="#DCE5CD"
        stroke="#492C28"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="44" r="9.5" fill="#781D35" stroke="#492C28" strokeWidth="1.6" />
      <circle cx="17" cy="41" r="2.2" fill="#F8D8D8" />
      <circle cx="41" cy="47" r="9" fill="#9E2A48" stroke="#492C28" strokeWidth="1.6" />
      <circle cx="38" cy="44" r="2.1" fill="#F8D8D8" />
    </svg>
  )
}

/**
 * Original 404 bakery illustration (dropped frosting swirl / empty cake stand)
 */
export function EmptyCakeStandIllustration({ className = 'w-48 h-48' }) {
  return (
    <svg viewBox="0 0 200 180" fill="none" className={className} aria-hidden="true">
      <ellipse cx="100" cy="148" rx="70" ry="12" fill="#F8D8D8" opacity="0.65" />
      {/* Pedestal base */}
      <path
        d="M72 146C72 135 84 128 100 128C116 128 128 135 128 146H72Z"
        fill="#FFFDF9"
        stroke="#492C28"
        strokeWidth="2.5"
      />
      <rect x="93" y="102" width="14" height="28" fill="#FFFDF9" stroke="#492C28" strokeWidth="2.5" />
      {/* Top plate */}
      <ellipse cx="100" cy="100" rx="64" ry="14" fill="#FFFDF9" stroke="#492C28" strokeWidth="2.5" />
      {/* Crumbs on plate */}
      <circle cx="76" cy="100" r="3" fill="#D87991" />
      <circle cx="88" cy="105" r="2" fill="#781D35" />
      <circle cx="116" cy="98" r="3.2" fill="#781D35" />
      <circle cx="128" cy="104" r="2.2" fill="#492C28" />
      <circle cx="102" cy="103" r="2.5" fill="#D87991" />
      {/* Floating glass cloche lifted slightly */}
      <path
        d="M48 76C48 44 71 26 100 26C129 26 152 44 152 76H48Z"
        fill="#FBE8DF"
        fillOpacity="0.4"
        stroke="#492C28"
        strokeWidth="2.2"
        strokeDasharray="6 4"
      />
      <circle cx="100" cy="20" r="6" fill="#781D35" stroke="#492C28" strokeWidth="2" />
      {/* Little sparkles */}
      <path d="M36 42L38 48L44 50L38 52L36 58L34 52L28 50L34 48L36 42Z" fill="#D87991" />
      <path d="M164 56L165.5 60.5L170 62L165.5 63.5L164 68L162.5 63.5L158 62L162.5 60.5L164 56Z" fill="#781D35" />
    </svg>
  )
}

/**
 * Pure veg / eggless green indicator icon
 */
export function EgglessBadge({ label = 'Eggless', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-700/25 bg-emerald-50/90 px-2.5 py-0.5 text-[11px] font-medium text-emerald-900 ${className}`}
      title="Eggless preparation"
    >
      <span className="flex h-3 w-3 items-center justify-center rounded-[2px] border border-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
      </span>
      {label}
    </span>
  )
}
