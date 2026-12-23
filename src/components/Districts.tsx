'use client'
import Link from 'next/link'
import {useState} from 'react'
type D={name:string;img:string;thumb:string;text:string}
export default function Districts({items}:{items:D[]}){
 const [i,setI]=useState(0),d=items[i]
 return <div className="plate" data-r>
  <figure className="shut sunmask" key={d.img}><img src={d.img} alt={'Arte conceitual: '+d.name} width={1152} height={864}/></figure>
  <div className="pick">
   <h2 className="h2">Seis bairros, um litoral inteiro</h2>
   <div role="tablist" aria-label="Bairros" className="tabs">{items.map((x,k)=><button key={x.name} role="tab" aria-selected={k===i} onClick={()=>setI(k)}><img src={x.thumb} alt="" width={40} height={40}/>{x.name}</button>)}</div>
   <div role="tabpanel" className="tabtext" key={i}><h3>{d.name}</h3><p>{d.text}</p></div>
   <p className="actions"><Link href="/cidade" className="btn ghost">Ver o mapa</Link></p>
  </div></div>}
