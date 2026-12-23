// Marca do rodapé montada com blocos, como peças de construção.
const C=['pink','orange','gold','cyan','violet']
export default function Wordmark(){let k=0
 return <p className="blocks" role="img" aria-label="MDV CITY" data-r>{['MDV','CITY'].map(w=><span key={w} className="word" aria-hidden="true">{[...w].map(ch=><b key={ch+k} className={C[k++%5]} style={{'--i':k} as React.CSSProperties}>{ch}</b>)}</span>)}</p>}
