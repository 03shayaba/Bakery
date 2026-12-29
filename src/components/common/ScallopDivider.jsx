/**
 * Scalloped decorative border inspired by vintage bakery packaging & paper doilies.
 */
export function ScallopDivider({ fill = '#781D35', bg = 'transparent', flip = false, className = '' }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="block h-5 w-full sm:h-7"
        fill={fill}
      >
        <path d="M0,32 L0,16 Q25,0 50,16 T100,16 T150,16 T200,16 T250,16 T300,16 T350,16 T400,16 T450,16 T500,16 T550,16 T600,16 T650,16 T700,16 T750,16 T800,16 T850,16 T900,16 T950,16 T1000,16 T1050,16 T1100,16 T1150,16 T1200,16 L1200,32 Z" />
      </svg>
    </div>
  )
}
