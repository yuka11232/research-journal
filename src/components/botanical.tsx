export function Botanical({ className = "", light = false }: { className?: string; light?: boolean }) {
  const leaf = "M0 0 C-29 -8 -43 -41 -37 -67 C-12 -61 8 -29 0 0Z";
  const positions = [
    [115, 390, -32, 1.05], [128, 346, 35, .92], [140, 300, -45, 1],
    [153, 253, 36, .88], [160, 208, -37, .84], [165, 166, 38, .72],
    [166, 124, -28, .66], [168, 91, 15, .6],
  ];
  return (
    <svg className={`botanical ${className}`} viewBox="0 0 280 500" fill="none" aria-hidden="true">
      <g stroke={light ? "#d0d8bf" : "#69734e"} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M88 478C105 403 143 317 160 216C171 155 162 102 174 42" />
        <path d="M123 365C92 337 62 315 45 268M149 274C184 254 215 226 239 189M160 219C132 195 112 173 99 137" />
        {positions.map(([x,y,r,s],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <path d={leaf} fill={light ? "#a8b5a218" : "#a1aa791f"}/>
          <path d="M0 0L-34 -61M-8 -16L-28 -22M-15 -30L-12 -46M-21 -40L-35 -43" opacity=".6"/>
        </g>)}
        <g transform="translate(75 318) rotate(-45) scale(.68)"><path d={leaf} fill="#9ca67921"/><path d="M0 0L-34 -61"/></g>
        <g transform="translate(198 234) rotate(92) scale(.7)"><path d={leaf} fill="#9ca67921"/><path d="M0 0L-34 -61"/></g>
        <g transform="translate(215 213) rotate(40) scale(.66)"><path d={leaf} fill="#9ca67921"/><path d="M0 0L-34 -61"/></g>
        <g transform="translate(127 179) rotate(-35) scale(.55)"><path d={leaf} fill="#9ca67921"/><path d="M0 0L-34 -61"/></g>
        <g transform="translate(173 57) rotate(28) scale(.47)"><path d={leaf} fill="#9ca67921"/><path d="M0 0L-34 -61"/></g>
        <path d="M80 473L68 485M85 475L80 491M91 470L99 480" />
      </g>
    </svg>
  );
}

export function BotanicalMark({ className = "" }: { className?: string }) {
  return <svg className={className} width="30" height="40" viewBox="0 0 30 40" fill="none" aria-hidden="true"><path d="M9 37C12 23 20 16 22 3M15 22C1 23 0 14 2 9C12 9 17 15 15 22ZM19 14C17 4 22 1 28 1C29 9 25 14 19 14Z" stroke="currentColor" strokeWidth="1.2"/></svg>;
}
