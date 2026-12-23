export default function Map({names}:{names:string[]}){
 return <figure><svg viewBox="0 0 360 260" role="img" aria-label="Mapa ilustrativo das regiões" width="100%" style={{maxWidth:640}}>
 <rect width="360" height="260" rx="12" fill="#10306b"/><path d="M0 0H290Q330 70 270 130T300 260H0Z" fill="#5b1a7a"/><path d="M290 0Q330 70 270 130T300 260" fill="none" stroke="#ffc857" strokeWidth="6"/>
 {names.slice(0,12).map((n,i)=>{const x=65+(i%2)*130,y=30+Math.floor(i/2)*40;return <a key={n} href={'#r'+i}><circle cx={x} cy={y} r="6" fill="#20e3ff"/><text x={x} y={y+20} fill="#fff" fontSize="12" textAnchor="middle">{n}</text></a>})}
 </svg><figcaption>Mapa ilustrativo. As posições não representam a geografia do jogo.</figcaption></figure>}
