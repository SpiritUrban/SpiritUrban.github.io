// Decorative line drawings for the home page. All geometry is rendered on the server.
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);

const signs = {
  absent: "M12 41a20 20 0 1 1 40 0 M20 47q12-20 24 0 M39 26a7 7 0 1 1-14 0a7 7 0 0 1 14 0 M7 52h24m6 0h6m6 0h4",
  code: "M22 17 7 32l15 15m20-30 15 15-15 15M36 10 28 54M39 10 31 54",
  risk: "M32 6 59 54H5ZM32 16 15 47h34ZM32 27v8m0 5v1",
  cost: "M7 52h50M12 45V33h8v12m8 0V26h8v19m8 0V19h8v26M7 25 29 14l6 3L54 6M44 6h10v9",
  compass: "M56 32a24 24 0 1 1-48 0 24 24 0 1 1 48 0ZM32 3v10m0 38v10M3 32h10m38 0h10M44 18 36 36 20 46 28 28ZM28 28l8 8",
  history: "M12 19a24 24 0 1 1-2 22M12 7v13h13M32 17v16l11 8",
  wrench: "M10 45 29 26Q25 6 44 8L34 18l11 11 11-10Q57 39 38 35L19 54Q7 60 10 45ZM16 48l1-1",
  branch: "M15 18v28m0-5C15 26 49 39 49 18M21 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M21 52a6 6 0 1 1-12 0 6 6 0 1 1 12 0M55 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0",
  talk: "M8 11h48v34H30L16 55V45H8ZM18 22h28M18 31h18",
  signal: "M29 32a3 3 0 1 0 6 0 3 3 0 1 0-6 0M22 21q-11 11 0 22m20-22q11 11 0 22M15 13q-19 19 0 38m34-38q19 19 0 38"
};

export function Sign({ group, index }: { group: "pain" | "trust"; index: number }) {
  const ids = group === "pain"
    ? ["absent", "code", "risk", "cost", "compass"] as const
    : ["history", "wrench", "branch", "talk", "signal"] as const;
  return <svg className="home-sign" width="48" height="48" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={signs[ids[index]]} />
  </svg>;
}

function Mini({ kind }: { kind: number }) {
  switch (kind) {
    case 0:
      return <>{seq(23).map(i => {
        const y = [5,9,14,10,24,15,6,13,22,32,19,12,16,25,11,6,15,24,17,9,13,7,4][i];
        return <path key={i} d={`M${i*5-55} -${y}v${2*y}`} strokeWidth="2.4"/>;
      })}</>;
    case 1:
      return <g transform="translate(-5 -3)">
        {[10,20,30].map(r=><circle key={r} r={r} opacity=".68"/>)}
        <path d="M-38 0H38M0-36V36M0 0 22-20A30 30 0 0 1 30 0Z" fill="currentColor" fillOpacity=".25"/>
        <circle cx="-13" cy="-10" r="3" fill="currentColor"/><circle cx="16" cy="-6" r="3" fill="currentColor"/>
      </g>;
    case 2:
      return <><path d="M-52 20h23Q-6 20-6 0T18-20H50" strokeDasharray="4 4"/>
        {[-50,-6,48].map((x,i)=><g key={x} transform={`translate(${x} ${20-20*i})`}>
          <ellipse rx="13" ry="6"/><ellipse rx="8" ry="3"/><path d="M0 0v-17l12 4-12 5" fill="currentColor"/>
        </g>)}</>;
    case 3:
      return <g transform="rotate(40)">
        <path d="M0-40Q25-18 12 17H-12Q-25-18 0-40ZM-15 0-25 12V23L-12 14M15 0 25 12V23L12 14M-12-22H12M-7 22v12M0 22v22M7 22v12"/>
        <circle cy="-7" r="7"/><circle cy="-7" r="4" fill="currentColor"/>
        <path d="M-34 0v22M31-23V0M-25-27v11M22 31v8" opacity=".55"/>
      </g>;
    case 4:
      return <><path d="M-61-7 0-32 61-7 0 18ZM-36 5v16Q0 42 36 21V5M0-7 49 8V27M45 32l4-7 4 7" fill="currentColor" fillOpacity=".13"/>
        {seq(4).map(i=><path key={i} d={`M-35 ${9+i*3}Q0 ${30+i*3} 35 ${9+i*3}`} opacity=".6"/>)}</>;
    case 5:
      return <><circle cx="-8" cy="-6" r="28"/><circle cx="-8" cy="-6" r="23"/>
        <path d="M10 16 34 37 40 31 14 10M-45-5H-23L-17-16-9 6-3-11 3-5H26M28-22h14m-7-7v14"/>
      </>;
    case 6:
      return <><rect x="-48" y="-32" width="94" height="63" rx="6" fill="currentColor" fillOpacity=".09"/>
        <path d="M-47-18h93M-40-25h2m5 0h2m5 0h2M-15-4-27 6l12 10M14-4 26 6 14 16M4-8-5 20"/>
        <path d="M-54-24v51q0 11 11 11h77" opacity=".5"/></>;
    default:
      return <>{seq(3).map(i=><g key={i} transform={`translate(0 ${i*18-18})`}>
        <path d="M-46 0 0-17 46 0V7L0 24-46 7Z" fill="#201935"/>
        <path d="M-46 0 0 17 46 0 0-17Z" fill="currentColor" fillOpacity=".2"/>
        <path d="M-36 6l14 5M19 12l3-1m3-1 3-1"/>
      </g>)}</>;
  }
}

export function MiniArt({ kind }: { kind: number }) {
  return <svg className="home-mini" viewBox="-74 -48 148 96" width="148" height="96" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><Mini kind={kind}/></svg>;
}

function Blueprint() {
  return <g>
    <path d="M-147-43V60M147-43V60M0-105V9M0 25v116" strokeDasharray="4 6" opacity=".55"/>
    {[58,10,-43].map((y,i)=><g key={y} transform={`translate(0 ${y})`} color={["#ad82ff","#ff7acc","#56edff"][i]}>
      <path d="M-147 0 0-65 147 0V7L0 72-147 7Z" fill="#17142f"/>
      <path d="M-147 0 0 65 147 0 0-65Z" fill="currentColor" fillOpacity=".13"/>
      {i===2 && <g transform="matrix(1 .44 -1 .44 0 -65)">
        <path d="M1 23H146M12 12h3m6 0h3m6 0h3" strokeWidth="3"/>
        <path d="M12 35h65v68H12ZM90 36h43M90 47h34M90 58h39M90 69h28M90 85h28v15H90ZM12 117h120M12 128h82"/>
        <path d="M12 95 34 64 49 81 61 69 77 94" fill="currentColor" fillOpacity=".4"/><circle cx="57" cy="52" r="6"/>
      </g>}
    </g>)}
    <path d="M-158-57v-33h52M107 92h51V55M-80 107h-38v-13" opacity=".6"/>
  </g>;
}

function Routes() {
  return <g>
    <g transform="rotate(-20)" opacity=".58">
      <circle r="112"/>
      {seq(5).map(i=><ellipse key={i} rx={16+19*i} ry="112" strokeWidth="1"/>)}
      {seq(9).map(i=>{const y=i*22-88;return <ellipse key={i} cy={y} rx={Math.sqrt(112*112-y*y)} ry="9" strokeWidth="1"/>})}
    </g>
    <ellipse rx="158" ry="57" transform="rotate(-24)" strokeDasharray="3 7" opacity=".7"/>
    <g stroke="#ff92ca" strokeWidth="2.6">
      <path d="M-114 39Q-58-98 6-27T123-50M6-27Q57-41 68 64"/>
      {[[-114,39],[6,-27],[123,-50],[68,64]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
        <circle r="10" fill="#261331"/><circle r="4" fill="#ff92ca"/>
      </g>)}
    </g>
  </g>;
}

function Plane() {
  return <g transform="rotate(-9)">
    {seq(5).map(i=><path key={i} d={`M-144 ${i*10+36} Q-72 ${142+i*8} -15 32`} stroke="#d67cff" strokeDasharray="5 7" opacity={1-i*.15}/>)}
    <path d="M-111-21 134-91 54 98-11 39-50 67-48 19Z" fill="#15273c"/>
    <path d="M-111-21 134-91-48 19ZM134-91-23 27 54 98Z" fill="currentColor" fillOpacity=".23"/>
    <path d="M-50 67-23 27-11 39M-48 19 134-91M-33 28 134-91"/>
    {seq(9).map(i=><path key={i} d={`M${-19+i*8} ${31+i*7} 134-91`} opacity=".36" strokeWidth="1"/>)}
  </g>;
}

export function Scene({ kind }: { kind: "blueprint" | "routes" | "plane" }) {
  return <svg className={`home-scene scene-${kind}`} width="360" height="290" viewBox="-180 -145 360 290" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {kind === "blueprint" ? <Blueprint/> : kind === "routes" ? <Routes/> : <Plane/>}
    <path d="M-150-112h14m-7-7v14M133 112h14m-7-7v14M110-120h8m-4-4v8" opacity=".8"/>
  </svg>;
}
