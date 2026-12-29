/**
 * Original interactive vector cake illustration that reflects the customer's
 * selected shape, frosting colour, tiers, and message in real time.
 */
export default function CakePreviewSvg({ shape = 'Round', colorHex = '#F8D8D8', message = '', flavour = '' }) {
  const isTwoTier = shape === 'Two-tier'
  const isHeart = shape === 'Heart'
  const isBento = shape === 'Bento'
  const isSquare = shape === 'Square'

  // Slight contrast outline based on light/dark color
  const isDark = ['#492C28', '#5C1427', '#781D35', '#2D3A4B'].includes(colorHex.toUpperCase())
  const icingStroke = isDark ? '#FFF9F2' : '#492C28'
  const textColor = isDark ? '#FFF9F2' : '#492C28'

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 320 280" className="w-full max-w-[210px] sm:max-w-[280px] lg:max-w-[300px]" aria-label="Custom cake preview illustration">
        {/* Soft Shadow */}
        <ellipse cx="160" cy="242" rx="108" ry="14" fill="#492C28" opacity="0.1" />

        {/* Cake Stand */}
        <path d="M128 242C128 228 142 222 160 222C178 222 192 228 192 242H128Z" fill="#FFFDF9" stroke="#492C28" strokeWidth="2.2" />
        <rect x="151" y="198" width="18" height="25" fill="#FFFDF9" stroke="#492C28" strokeWidth="2.2" />
        <ellipse cx="160" cy="198" rx="96" ry="15" fill="#FFFDF9" stroke="#492C28" strokeWidth="2.2" />

        {/* Main Cake Body */}
        {isHeart ? (
          <g>
            {/* Heart side */}
            <path
              d="M90 132V178C90 198 160 212 160 212C160 212 230 198 230 178V132Z"
              fill={colorHex}
              stroke="#492C28"
              strokeWidth="2.2"
            />
            {/* Heart top */}
            <path
              d="M160 156C160 156 90 140 90 112C90 92 112 80 132 88C146 93 155 104 160 112C165 104 174 93 188 88C208 80 230 92 230 112C230 140 160 156 160 156Z"
              fill={colorHex}
              stroke="#492C28"
              strokeWidth="2.2"
            />
          </g>
        ) : isSquare ? (
          <g>
            <rect x="88" y="118" width="144" height="74" rx="8" fill={colorHex} stroke="#492C28" strokeWidth="2.2" />
            <rect x="88" y="106" width="144" height="24" rx="6" fill={colorHex} stroke="#492C28" strokeWidth="2.2" />
            {/* Piped border */}
            <path
              d="M92 118 Q104 108 116 118 T140 118 T164 118 T188 118 T212 118 T228 118"
              fill="none"
              stroke={icingStroke}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        ) : isBento ? (
          <g>
            <rect x="108" y="148" width="104" height="44" rx="14" fill={colorHex} stroke="#492C28" strokeWidth="2.2" />
            <ellipse cx="160" cy="148" rx="52" ry="15" fill={colorHex} stroke="#492C28" strokeWidth="2.2" />
            <ellipse cx="160" cy="148" rx="44" ry="10" fill="none" stroke={icingStroke} strokeWidth="1.4" strokeDasharray="4 4" />
          </g>
        ) : (
          <g>
            {/* Bottom Tier (Round or Two-Tier) */}
            <path
              d="M84 128V186C84 198 118 206 160 206C202 206 236 198 236 186V128Z"
              fill={colorHex}
              stroke="#492C28"
              strokeWidth="2.2"
            />
            <ellipse cx="160" cy="128" rx="76" ry="18" fill={colorHex} stroke="#492C28" strokeWidth="2.2" />
            {/* Lambeth piping */}
            <path
              d="M88 142 Q106 162 124 142 Q142 162 160 142 Q178 162 196 142 Q214 162 232 142"
              fill="none"
              stroke={icingStroke}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Second Tier */}
        {isTwoTier && (
          <g>
            <path
              d="M112 72V120C112 129 133 135 160 135C187 135 208 129 208 120V72Z"
              fill={colorHex}
              stroke="#492C28"
              strokeWidth="2.2"
            />
            <ellipse cx="160" cy="72" rx="48" ry="13" fill={colorHex} stroke="#492C28" strokeWidth="2.2" />
            <circle cx="160" cy="60" r="7" fill="#781D35" stroke="#492C28" strokeWidth="1.8" />
            <path d="M160 53C161 45 168 41 174 42" stroke="#492C28" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {/* Cherry garnish for non two-tier */}
        {!isTwoTier && (
          <g>
            <circle cx="160" cy={isBento ? 128 : 96} r="7" fill="#781D35" stroke="#492C28" strokeWidth="1.8" />
            <circle cx="158" cy={isBento ? 126 : 94} r="1.8" fill="#F8D8D8" />
            <path
              d={`M160 ${isBento ? 121 : 89}C161 ${isBento ? 113 : 81} 168 ${isBento ? 109 : 77} 174 ${isBento ? 110 : 78}`}
              stroke="#492C28"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Message on Cake */}
        {message && (
          <text
            x="160"
            y={isTwoTier ? 176 : isBento ? 175 : 172}
            textAnchor="middle"
            fill={textColor}
            style={{ fontFamily: 'Caveat, cursive', fontSize: '15px', fontWeight: 600 }}
          >
            {message.slice(0, 22)}
          </text>
        )}

        {/* Subtle sparkles */}
        <path d="M52 74L54 80L60 82L54 84L52 90L50 84L44 82L50 80L52 74Z" fill="#D87991" />
        <path d="M268 88L269.5 93L275 94.5L269.5 96L268 101L266.5 96L261 94.5L266.5 93L268 88Z" fill="#781D35" />
      </svg>

      <div className="mt-2 text-center">
        <p className="font-script text-xl text-burgundy">Live design sketch</p>
        <p className="text-xs text-cocoa">
          {shape} · {flavour || 'Your flavour'}
        </p>
      </div>
    </div>
  )
}
