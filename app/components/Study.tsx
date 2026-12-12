/** Hand-drawn plates for the index. The accompanying heading names each study. */
const drawings = {
  reader: (
    <>
      <path d="M16 34 69 49 122 34V87L69 103 16 87Z" fill="currentColor" fillOpacity=".25"/>
      <path d="M23 24Q44 20 69 42Q94 20 115 24V78Q94 74 69 96Q44 74 23 78Z" fill="#111a28"/>
      <path d="M69 42V96M82 33V61L87 53L92 55V27" fill="currentColor"/>
      {[0,1,2,3,4].map(i => <path key={i} d="M32 36Q46 37 60 48" transform={'translate(0 '+i*7+')'}/>)}
    </>
  ),
  canvas: (
    <>
      <path d="M28 15H109V96H28Z M28 55H109 M68 15V96" strokeDasharray="3 4"/>
      {[0,1,2,3,4,5,6,7,8].map(i => <rect key={i} x="42" y="18" width="53" height="74" rx="5" transform={'rotate('+i*8+' 68 55)'}/>)}
      <path d="M88 67 93 97 100 87 110 101 116 96 106 83 118 80Z" fill="#111a28"/>
    </>
  ),
  analytics: (
    <>
      <path d="M20 18V93H120 M20 33H120 M20 53H120 M20 73H120" strokeDasharray="2 4"/>
      {[36,49,28,45,64,54].map((y,i) => <rect key={i} x={29+i*15} y={93-y} width="10" height={y} fill="currentColor" fillOpacity={i===4?'.75':'.18'}/>)}
      <path d="M27 45 48 31 64 51 93 17 113 26"/>
      <circle cx="93" cy="17" r="4" fill="currentColor"/>
    </>
  ),
  engineering: (
    <>
      {[16,54,92].map((x,i) => <g key={x} transform={'translate('+x+' '+(i===1?39:17)+')'}>
        <path d="M0 6V46A14 6 0 0 0 28 46V6M0 18A14 6 0 0 0 28 18M0 30A14 6 0 0 0 28 30"/>
        <ellipse cx="14" cy="6" rx="14" ry="6" fill="currentColor" fillOpacity=".4"/>
      </g>)}
      <path d="M30 76V87H47L42 82M68 32V21H85L80 16"/>
    </>
  ),
  clanker: (
    <>
      <path d="M23 36H113V82H23Z M17 47H23V71H17Z M113 47H119V71H113Z M68 36V23M43 82V90H93V82"/>
      <circle cx="68" cy="18" r="5"/>
      <rect x="32" y="45" width="72" height="28" rx="14" fill="currentColor" fillOpacity=".16"/>
      {[49,87].map(x=><circle key={x} cx={x} cy="59" r="7" fill="currentColor"/>)}
    </>
  ),
  notebook: (
    <>
      <path d="M26 18H88V91H26Z M34 27H73 M34 36H73 M34 45H58 M34 56H73 M34 66H58 M34 75H57"/>
      <path d="M34 36H73" strokeWidth="5" opacity=".55"/>
      <path d="M91 75 111 95" strokeWidth="8"/>
      <circle cx="78" cy="62" r="21" fill="#111a28"/>
      <path d="M67 60 76 69 90 54" strokeWidth="3"/>
    </>
  ),
  'work-log': (
    <>
      <path d="M20 71H116 M35 71Q49 71 49 53V42Q49 29 63 29H86Q99 29 99 43V58Q99 71 111 71"/>
      {[[20,71],[48,71],[78,71],[116,71],[64,29],[86,29]].map(([x,y])=><circle key={x} cx={x} cy={y} r="6" fill={y===29?'currentColor':'#111a28'}/>)}
      <path d="M108 86 115 93 126 80" strokeWidth="3"/>
    </>
  ),
};

export function Study({id}: {id: string}) {
  return <svg aria-hidden="true" viewBox="0 0 136 110" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
    {drawings[id as keyof typeof drawings]}
  </svg>;
}
