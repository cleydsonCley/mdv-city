'use client'
import {useEffect,useState} from 'react'
import Sun from './Sun'
type P={n:string;sky:string;sea:string;s:[string,string,string];moon?:boolean}
const SUNSET:[string,string,string]=['#ffc857','#ff7a45','#ff2e88'],MOON:[string,string,string]=['#e6fbff','#20e3ff','#5b8cff']
const per=(h:number):P=>h<5?{n:'Madrugada',sky:'#070a22',sea:'#0c1446',s:MOON,moon:true}:h<8?{n:'Amanhecer',sky:'#3a1f6e',sea:'#1b2466',s:SUNSET}:h<16?{n:'Dia de praia',sky:'#1d4bb0',sea:'#0d2a72',s:['#fff1c2','#ffc857','#ff9a45']}:h<19?{n:'Pôr do sol',sky:'#5b1a7a',sea:'#22104c',s:SUNSET}:{n:'Noite',sky:'#0b0f2e',sea:'#080b28',s:MOON,moon:true}
const elev=(h:number)=>h>=5&&h<19?Math.sin(Math.PI*(h-5)/14):Math.sin(Math.PI*(((h-19)+24)%24)/10)
const nowSP=()=>{const [a,b]=new Date().toLocaleTimeString('en-GB',{timeZone:'America/Sao_Paulo',hour12:false}).split(':').map(Number);return Math.round((a+b/60)*4)/4}
const fmt=(h:number)=>`${String(Math.floor(h)).padStart(2,'0')}:${String(Math.round(h%1*60)).padStart(2,'0')}`
export default function SkyHero({children,stage}:{children:React.ReactNode;stage:React.ReactNode}){
 const [h,setH]=useState(17.5),[live,setLive]=useState(false),p=per(h)
 useEffect(()=>{setH(nowSP());setLive(true)},[])
 const vars={'--sky':p.sky,'--sea':p.sea,'--s1':p.s[0],'--s2':p.s[1],'--s3':p.s[2],'--e':elev(h).toFixed(3)} as React.CSSProperties
 return <section className={'sky'+(p.moon?' night':'')} style={vars}>
  <Sun id="hero" className="sun big"/>
  <div className="sea" aria-hidden="true"><i/><i/><i/><i/></div>
  <div className="sky-in"><div className="copy">{children}</div>{stage}</div>
  <div className="clock">
   <label htmlFor="hora">Hora na cidade</label>
   <input id="hora" type="range" min={0} max={23.75} step={.25} value={h} onChange={e=>{setH(+e.target.value);setLive(false)}} aria-valuetext={fmt(h)+', '+p.n}/>
   <output htmlFor="hora" aria-live="polite"><b>{fmt(h)}</b> {p.n}</output>
   {!live&&<button type="button" className="now" onClick={()=>{setH(nowSP());setLive(true)}}>Agora em Cabo Frio</button>}
  </div>
 </section>}
