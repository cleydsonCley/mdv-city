'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect,useState} from 'react'
const L=[['/cidade','A cidade'],['/sistemas','Sistemas'],['/personagens','Personagens'],['/veiculos','Veículos'],['/noticias','Notícias'],['/equipe','Equipe'],['/faq','FAQ']]
export default function Nav(){
 const p=usePathname(),[open,setOpen]=useState(false)
 useEffect(()=>setOpen(false),[p])
 const on=(h:string)=>p===h||p.startsWith(h+'/')
 return <header className="top"><div className="bar">
  <Link href="/" className="logo" aria-label="MDV CITY, início">MDV CITY</Link>
  <button className="menu" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}><span/><span/><span/><b className="sr">Menu</b></button>
  <nav id="nav" className={open?'open':''}>
   {L.map(([h,t])=><Link key={h} href={h} aria-current={on(h)?'page':undefined}>{t}</Link>)}
   <Link href="/conta" aria-current={on('/conta')||on('/entrar')?'page':undefined}>Conta</Link>
   <Link href="/jogar" className="btn">Jogar agora</Link>
  </nav></div></header>}
