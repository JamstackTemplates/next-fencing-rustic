import { useId } from 'react';

export function BrandIron({ className }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 56 56" fill="none">
    <path d="M5 10 16 4h25l10 7v34l-10 7H15L5 44Z" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 13 18 8h21l8 5v29l-8 6H17l-8-6Z" stroke="currentColor" strokeWidth=".7"/>
    <path d="M14 17h9m-4.5 0v22M14 39h9m8-22v22m10-22v22m-10-11h10m-13 2-4 4m2-11c-6-4-6 5 1 10l2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
  </svg>;
}

function SprigDrawing() {
  return <g strokeLinejoin="round">
    <path d="M2 35C28 32 23 10 47 9M20 28l-5-11m10 6 13 3m-6-13-2-9m-3 16 1 5m9-13 7 5" fill="none" stroke="currentColor" strokeWidth="1.55"/>
    <path d="M20 24C11 23 15 16 9 11c7 0 13 5 11 13ZM27 17C19 16 21 8 18 3c8 3 12 8 9 14ZM33 19c4-7 12-3 15-6-1 7-10 10-15 6Z" fill="var(--lichen)" stroke="currentColor" strokeWidth=".65"/>
    <path d="M41 7c-3-5 3-7 5-3 4-4 8 0 5 3 5 2 3 7-1 6 0 5-6 5-6 0-5 2-7-3-3-6Z" fill="var(--surface)" stroke="currentColor" strokeWidth=".9"/>
    <circle cx="46" cy="9" r="1.4" fill="var(--berry)"/>
    <g fill="var(--berry)" stroke="currentColor" strokeWidth=".65"><circle cx="37" cy="26" r="3"/><circle cx="43" cy="26" r="2.7"/><circle cx="40" cy="31" r="3.3"/></g>
  </g>;
}

export function HawthornSprig({ className }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 55 38" className={className}><SprigDrawing /></svg>;
}

function Grain({ id }: { id: string }) {
  return <pattern id={id} width="65" height="22" patternUnits="userSpaceOnUse">
    <path d="M-4 8q16-5 33-2t38-2M4 13l11-1m7 4q13-5 28-2m6 4 14-2M10 21l21-1m11-11 8-1M0 1l9-1" fill="none" stroke="currentColor" strokeWidth=".95" opacity=".52"/>
  </pattern>;
}

function GateDrawing({ interactive = true }: { interactive?: boolean }) {
  const grain = useId();
  return <g className={interactive ? 'gate-drawing gate-movable' : 'gate-drawing'} stroke="var(--iron)" strokeWidth="2.15" strokeLinejoin="round">
    <defs><Grain id={grain}/></defs>
    <path d="M0 181q89-13 180-10t175 4" fill="none" opacity=".75"/>
    <path d="M25 169q140-6 305 1m-293 6 276-1" fill="none" stroke="var(--tape)" strokeWidth="5"/>
    <path d="M38 168v5m15-5v3m15-4v3m15-4v5m15-6v3m15-4v3m15-3v5m15-6v3m15-3v3m15-3v5m15-5v3m15-3v3m15-3v5m15-5v3m15-3v3m15-3v5m15-4v3m15-2v3m15-3v5m15-4v3m15-3v3" fill="none" strokeWidth="1"/>
    <g className="gate-sprig" transform="translate(218 90) scale(1.7) rotate(-12 26 20)"><SprigDrawing/></g>
    <path d="M5 190 4 28 14 15l15 8 2 165ZM317 185l2-149 10-10 15 6 2 152Z" fill="var(--timber-deep)"/>
    <path d="m11 183 2-152 9-9m-1 153 3-138m298 140 4-136 10-9m2 140-1-122" fill="none" stroke="var(--art-light)" opacity=".64" strokeWidth="1.45"/>
    <g transform="translate(29 102)">
      <g className="gate-leaf">
        <path d="m0-56 294 4-4 112L2 66Z" fill="var(--gate-fill)"/>
        <path d="m0-56 294 4-4 112L2 66Z" fill={`url(#${grain})`}/>
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${11 + i*20} -55l${(i%4)-2} 118`} fill="none" opacity=".63" strokeWidth="1.2"/>)}
        <path d="M4 53 277-47l11 1L23 58 4 62Z" fill="var(--timber)" />
        <path d="M0-58 295-54l-1 15L0-43Zm0 112 291-5-1 15L0 70Z" fill="var(--timber)"/>
        <path d="M0-57 295-53l-1 14L0-43Zm0 111 291-5-1 15L0 70ZM4 53 277-47l11 1L23 58 4 62Z" fill={`url(#${grain})`} strokeWidth=".8"/>
        <path d="M-9-40h41l14-5-14-5H-9Zm0 91 36-1 17 3-14 7-39 1Z" fill="var(--iron)"/>
        <g fill="var(--art-light)" strokeWidth=".6"><circle cx="4" cy="-45" r="2"/><circle cx="27" cy="-45" r="2"/><circle cx="4" cy="56" r="2"/><circle cx="27" cy="55" r="2"/></g>
        <path d="m274-13 30 1-1 6-30-1z" fill="var(--berry)"/><circle cx="280" cy="-10" r="1.2" fill="var(--surface)" stroke="none"/>
      </g>
    </g>
    <path d="m4 188-5-13m6 14 4-14m-2 15 9-7m319 4-1-16m1 17 9-13m-6 14 15-4" fill="none"/>
  </g>;
}

export function SwingGate({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={`boundary-art ${className}`} viewBox="-17 0 390 202"><GateDrawing/></svg>;
}

export function TapeRule() {
  return <svg aria-hidden="true" className="boundary-art tape-rule" viewBox="0 0 1200 30" preserveAspectRatio="none">
    <path d="M14 2h1186v25H14L3 22V7Z" fill="var(--tape)" stroke="var(--iron)" strokeWidth="1"/>
    <path d="M9 7v15m5-16v17m7-20v23" stroke="var(--iron)" strokeWidth="1.5"/>
    {Array.from({length: 100}, (_, i) => <path key={i} d={`M${28+i*11.82} 3v${i%10===0 ? 12 : i%5===0 ? 8 : 4}`} stroke="var(--iron)" strokeWidth="1"/>)}
    {Array.from({length: 10}, (_, i) => <text key={i} x={32+i*118.2} y="22" fill="var(--text)" fontSize="10" fontWeight="700">{i*100}</text>)}
  </svg>;
}

export function FenceLine({ material }: { material?: 'timber' | 'steel' | 'pool' }) {
  const grain = useId();
  return <svg className="boundary-art fence-line-svg" aria-hidden="true" viewBox={material ? `${['timber','steel','pool'].indexOf(material)*320} 0 320 145` : '0 0 960 145'}>
    <defs><Grain id={grain}/></defs>
    <g fill="none" stroke="var(--iron)" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M2 125q160-7 299 0 157-5 326-1 165-10 331-2m-952 7 87-1m404 4 80-4m227 1 147-3" opacity=".64"/>
      <g fill="var(--timber)">
        {Array.from({length:19}, (_, i) => <path key={i} d={`M${i*17+11} ${36+i%3}l8-6 9 4-1 86-16 1Z`}/>)}
        <path d="m7 31 310 1 1 9-312-2Zm0 69 312-3v6L7 109Z"/>
        <path d="M9 38h307v83H9Z" fill={`url(#${grain})`} stroke="none"/>
      </g>
      <path d="M321 51h318v6H321Zm0 47h318v6H321Z" fill="var(--galvanised)"/>
      {Array.from({length:22}, (_, i) => <path key={i} d={`M${322+i*14.7} 116V${i>8 ? 35 : 41}${i>8 ? 'l-3-4 5-10 5 10-3 4' : 'q2-3 4 0'}v${i>8 ? 81 : 75}Z`} fill="var(--iron)"/>)}
      {[644,744,844].map(x => <g key={x}>
        <path d={`M${x+5} 49l93-3-1 65-91 1Z`} fill="var(--glass)" />
        <path d={`M${x+18} 80l24-24m-14 27 29-29m11 47 18-21`} stroke="var(--art-light)" strokeWidth="2"/>
        <path d={`M${x+17} 105h8v18h-8Zm57 0h8v18h-8Z`} fill="var(--galvanised)"/>
      </g>)}
      {[8,320,640,952].map((x,i) => <g key={x}>
        <path d={`M${x-7} 128V32l7-8 7 7v97Z`} fill={i < 2 ? 'var(--timber-deep)' : 'var(--galvanised)'}/>
        <path d={`M${x-3} 120V35l4-4`} stroke="var(--art-light)" opacity=".74"/>
        <circle cx={x} cy="54" r="2.4" fill="var(--berry)"/>
      </g>)}
      {Array.from({length:37},(_,i) => <path key={i} d={`M${13+i*26} 129l-2-${3+i%5}m2 ${3+i%5} 4-4`} opacity=".65"/>)}
    </g>
  </svg>;
}

const marks: Record<string, string> = {
  timber: 'M3 22V5l3-3 3 3v17m0-14h6m0 14V5l3-3 3 3v17M3 17h18',
  steel: 'M2 8h20M2 19h20M5 22V5l2-3 2 3-2 2m5 15V5l2-3 2 3-2 2m5 15V5l2-3 2 3-2 2',
  pool: 'M2 18V4h20v14ZM5 17v5m14-5v5M6 12l5-5m-2 7 6-6',
  'hardwood-paling': 'M2 5h20M3 6v15m4-15v15m5-15v15m5-15v15m4-15v15M2 21h20',
  'cypress-picket': 'M2 11h20M2 17h20M4 22V5l2-3 2 3v17m2 0V5l2-3 2 3v17m2 0V5l2-3 2 3v17',
  'post-and-rail': 'M3 22V3m18 19V3M3 7h18M3 12h18M3 17h18',
  'steel-sheet': 'M2 6h20v14H2ZM6 7v12m4-12v12m4-12v12m4-12v12',
  'tubular-steel': 'M2 7h20M2 18h20M4 4v18m5-18v18m6-18v18m5-18v18',
  'pool-tubular': 'M2 7h20M2 18h20M4 4v18m5-18v18m6-18v18m5-18v18m-3-10h4',
  'timber-ledge-gate': 'M2 22V3m20 19V3M4 6h16v14H4Zm1 13L19 7M8 7v12m4-12v12m4-12v12',
  'steel-framed-gate': 'M2 22V3m20 19V3M5 5h14v15H5Zm4 1v13m5-13v13m2-8h3',
  'double-swing-driveway': 'M2 22V4m20 18V4M3 18h18M3 8l8 4 10-4M7 10v8m5-6v8m5-10v8',
  'sliding-driveway': 'M2 22h21M3 3v16m18-16v16M4 7h16v11H4Zm4 0v11m4-11v11m4-11v11',
  'pool-self-closing': 'M2 22V3m20 19V3M5 6h14v14H5Zm3 8 5-5m4-1h4',
  'farm-gate': 'M2 22V3m20 19V3M4 6h16v13H4Zm1 12 13-11M4 10h16M4 15h16',
  privacy: 'M3 5h18v15H3ZM7 6v13m5-13v13m5-13v13',
  security: 'M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3m-4 4v3',
  stock: 'M6 17c-6-1-5-8 0-8 1-5 7-5 9 0 4-3 8 0 6 4l-3 2v4m-5-2v4m-7-4v4m0-4h7',
  frontage: 'M2 11 12 3l10 8m-17 0v9h14v-9m-9 9v-6h4v6',
};

export function MaterialMark({ kind, className = '' }: { kind: string; className?: string }) {
  const drawing = marks[kind] ?? (kind === 'forged-palisade' ? marks.steel : kind === 'pool-glass' ? marks.pool : undefined);
  return <svg aria-hidden="true" className={`boundary-art material-mark ${className}`} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={drawing}/></svg>;
}

export function StepArt({ kind }: { kind: 'ute' | 'line' | 'auger' | 'quote' }) {
  const hatch = useId();
  return <svg aria-hidden="true" className="boundary-art step-art" viewBox="0 0 176 104" fill="none" stroke="var(--iron)" strokeWidth="2" strokeLinejoin="round">
    <defs><Grain id={hatch}/></defs>
    {kind === 'ute' && <>
      <path d="M11 74V50h54l13-23h37l21 24 24 4 5 18-8 6H12Z" fill="var(--timber)"/>
      <path d="M11 74V50h54l13-23h37l21 24 24 4 5 18-8 6H12Z" fill={`url(#${hatch})`}/>
      <path d="m72 51 11-18h29l15 18Zm26-16v15m-29 7v17m44-19h9m32 2v8h10m-153-8h54" fill="var(--surface)"/>
      <path d="M38 48V32m5 16 6-17m-25 18V35l39-11m-6 3-6 21" strokeWidth="1.6"/>
      {[39,134].map(x => <g key={x}><circle cx={x} cy="78" r="14" fill="var(--iron)"/><circle cx={x} cy="78" r="6" fill="var(--galvanised)"/></g>)}
    </>}
    {kind === 'line' && <>
      <path d="M25 83V32l7-6 6 4v51l-7 12Zm105-18V15l8-6 6 5v54l-7 11Z" fill="var(--timber)"/>
      <path d="M22 50 146 26M22 55l124-24" stroke="var(--berry)"/>
      <path d="M31 32v42m5-32v14m101-39v42m-111 8 15-3m90-15 15-4M73 73l-8 20 38 2 5-16Z" fill={`url(#${hatch})`}/>
      <path d="M79 76v6m7-5v4m7-3v6m7-5v4" strokeWidth="1.1"/>
    </>}
    {kind === 'auger' && <>
      <path d="M72 20H31v9h42m28-9h39v9h-40" fill="var(--timber)"/>
      <path d="m67 20 7-8h25l7 7v17l-8 8H75l-8-9Z" fill="var(--timber)"/>
      <path d="M74 23h25m-25 5h25m-25 5h25M83 44v42l5 10 5-10V44" fill="var(--galvanised)"/>
      <path d="M64 58q49-15 46-3-3 7-40 15-15 5-4 9 6 3 38-5m1 1q14 5-18 16" strokeWidth="4"/>
      <path d="M57 84q-12 2-14 9l14 4m58-15q18 4 21 10l-13 6" strokeWidth="1.2"/>
    </>}
    {kind === 'quote' && <>
      <path d="m42 12 81 2 17 22-4 58-99-2Z" fill="var(--surface)"/>
      <path d="m122 14-2 24 18-2M51 30l56 1M50 40l55 1M50 50l73 2M49 61l40 1M49 71l36 1M47 82l27-1" strokeWidth="1.2"/>
      <g transform="rotate(-12 111 73)" stroke="var(--berry)"><path d="M89 62h41v22H89Zm3 3h35v16H92Z"/><path d="m101 71 4 5 13-7" strokeWidth="2.5"/></g>
    </>}
    <path d="M5 97q49-3 94 0l71-4M13 101l32-2m83 1 33-3" strokeWidth="1.25" opacity=".61"/>
  </svg>;
}

export function Hedge({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={`boundary-art ${className}`} viewBox="0 0 1200 44" preserveAspectRatio="none">
    <path fill="currentColor" d="M0 34h1200v10H0Z"/>
    {Array.from({length: 75}, (_, i) => {
      const x = i*16.1;
      const y = 18+(i*7%13);
      return <path key={i} fill="currentColor" d={`M${x-8} 38q-4-5 2-10 0-${33-y} 7-${35-y} 4-7 9-3 3-3 6 2 8-2 8 9 7 1 7 10v9Z`}/>;
    })}
    <path d="M0 37q51-11 96-6t115 2q84-12 171-3t124 1q103-13 181 1 62 9 154 0t159 0 200-4" fill="none" stroke="var(--berry)" opacity=".65" strokeWidth="1.4"/>
  </svg>;
}

export function BrokenGate() {
  return <svg aria-hidden="true" className="boundary-art broken-gate" viewBox="0 0 580 300" fill="none" stroke="var(--iron)" strokeWidth="2.3" strokeLinejoin="round">
    <path d="M25 276q134-17 245-8t276 3" stroke="var(--lichen)" strokeWidth="4"/>
    <g transform="translate(92 82) rotate(12 29 102)"><GateDrawing interactive={false}/></g>
    <path d="M417 273V96l13-15 17 10 3 179Z" fill="var(--timber-deep)"/>
    <path d="M424 265V103l9-9m5 155 3-129" stroke="var(--art-light)" strokeWidth="1.3"/>
    <path d="M427 82q8-9 0-14c-8-4-9-11-7-16-14 1-19 7-33 1 15 0 27-18 45-17 3-11 9-16 18-12l7 8 14 4-14 3c0 13-6 20-18 24l3 19Z" fill="var(--iron)"/>
    <circle cx="449" cy="33" r="1.7" fill="var(--surface)" stroke="none"/>
    <path d="m186 258 89 8-9 5 27 8m22-6 18 3-13 6 181 3" stroke="var(--berry)" strokeWidth="3"/>
    {Array.from({length:32},(_,i) => <path key={i} d={`M${37+i*16} ${278+i%5}l-8-${9+i*13%22}m8 ${9+i*13%22} 2-${6+i*7%28}m-2 ${6+i*7%28} 8-${9+i*3%11}`} strokeWidth="1.35"/>)}
  </svg>;
}
