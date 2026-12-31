type Mark = "portfolio" | "hub" | "dev" | "research" | "books" | "tattoo";

const series = (n: number) => Array.from({ length: n }, (_, i) => i);

function Sculpture({ id }: { id: Mark }) {
  switch (id) {
    case "portfolio":
      return <g transform="translate(96 59) rotate(-12)">
        {series(8).map(i => (
          <g key={i} transform={`translate(${i * 3 - 11} ${22 - i * 6})`}>
            <path d="M-61 0 0-26 61 0 0 26Z" fill="#101d39" />
            <path d="M-61 0 0-26 61 0 0 26Z" fill="currentColor" fillOpacity={i === 7 ? .32 : .06} />
          </g>
        ))}
        <path d="M-14-14 35-35M-6-11 43-32M2-8 51-29" strokeWidth="2"/>
      </g>;
    case "hub":
      return <g transform="translate(95 57)">
        {[[0,-27],[-26,-13],[26,-13],[0,1],[-52,0],[52,0],[-26,14],[26,14],[0,28],[0,-23]].map(([x,y],i) =>
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M0-24 22-12V12L0 24-22 12V-12Z" fill="#20133f"/>
            <path d="M0-24 22-12 0 0-22-12Z" fill="currentColor" fillOpacity={i===9 ? .9 : .44}/>
            <path d="M0 0 22-12V12L0 24Z" fill="currentColor" fillOpacity=".18"/>
          </g>)}
      </g>;
    case "dev":
      return <g transform="translate(94 57) rotate(-22)">
        {[[-54,-36],[64,29],[73,-12],[-72,16]].map(([x,y])=>
          <path key={x} transform={`translate(${x} ${y})`} d="M-5 0H5M0-5V5"/>)}
        <circle r="40" fill="#132049"/>
        {series(15).map(i=><ellipse key={i} cy={i*5-35} rx={Math.sqrt(1600-(i*5-35)**2)} ry="4" opacity=".65"/>)}
        {series(5).map(i=><path key={i} d={`M${-58-i*5} 0 a${58+i*5} ${12+i*2} 0 1 0 ${116+i*10} 0 M${58+i*5} 0 Q${58+i*5} -11 39 -13 M${-58-i*5} 0 Q${-58-i*5} -11 -39 -13`} />)}
      </g>;
    case "research":
      return <g transform="translate(95 57) scale(1.34 1)">
        {series(30).map(i=><ellipse key={i} rx="49" ry="19" transform={`rotate(${i*6}) translate(0 ${9*Math.sin(i*Math.PI/5)})`} strokeWidth=".85"/>)}
        <circle r="5" fill="currentColor"/>
      </g>;
    case "books":
      return <g transform="translate(95 90)">
        {[-1,1].map(sign=><g key={sign} transform={`scale(${sign} 1)`}>
          {series(10).map(i=><path key={i} d={`M0 4 Q24 ${-21-i*2} ${72-i*3} ${-6-i*6} l-5 -23 Q14 ${-35-i*5} 0 -14Z`} fill="#132734"/>)}
        </g>)}
        <path d="M-78-22V2Q-34-8 0 9Q34-8 78 2V-22" strokeWidth="2"/>
      </g>;
    case "tattoo":
      return <g transform="translate(94 55)">
        <circle r="48" opacity=".65"/><circle r="41" fill="currentColor" stroke="none"/>
        {series(32).map(i=><path key={i} d="M0-51V-54" transform={`rotate(${i*11.25})`} />)}
        <path d="M-68 47Q-43 28-38-4Q-30-43 11-30L29-19Q61-18 75 5Q59-3 31 0L17 7 9 24 7 14-3 43-7 30-22 54-21 39-42 52-34 38Z" fill="#170f1b"/>
        <path d="M7-12 22-15 12-9Z" fill="currentColor"/><path d="M25-12 59-5M-26-8Q-12-24 8-23M-32 19-19-4M-23 23-12 1M-12 23-6 7M-4 17 2 9"/>
      </g>;
  }
}

export function ResourceArt({ id }: { id: Mark }) {
  return (
    <svg className="resource-art" viewBox="0 0 190 114" width="190" height="114"
      fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" aria-hidden="true">
      <Sculpture id={id} />
    </svg>
  );
}
