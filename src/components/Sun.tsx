// O sol listrado do ícone da MDV: faixas chapadas, recortes que engrossam perto do horizonte.
const slits=[[56,.9],[63,1.3],[69,1.8],[74.5,2.3],[79.5,2.8],[84,3.3],[88.5,3.8],[93,4.3]]
export default function Sun({id='s',className='sun'}:{id?:string;className?:string}){
 return <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
  <defs><mask id={id+'m'}><rect width="100" height="100" fill="#fff"/><g className="slits">{slits.map(([y,h])=><rect key={y} x="0" y={y} width="100" height={h} fill="#000"/>)}</g></mask>
  <clipPath id={id+'c'}><circle cx="50" cy="50" r="50"/></clipPath></defs>
  <g clipPath={`url(#${id}c)`} mask={`url(#${id}m)`}>
   <rect width="100" height="34" style={{fill:'var(--s1)'}}/><rect y="34" width="100" height="33" style={{fill:'var(--s2)'}}/><rect y="67" width="100" height="33" style={{fill:'var(--s3)'}}/>
  </g></svg>}
