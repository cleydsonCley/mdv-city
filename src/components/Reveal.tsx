'use client'
import {usePathname} from 'next/navigation'
import {useEffect} from 'react'
// Entradas escalonadas ao rolar. Sem JS o conteúdo aparece normalmente.
export default function Reveal(){
 const p=usePathname()
 useEffect(()=>{const d=document.documentElement;d.classList.add('js')
  const els=Array.from(document.querySelectorAll<HTMLElement>('[data-r]:not(.in)'))
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'})
  els.forEach(e=>io.observe(e))
  const t=setTimeout(()=>els.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')}),1200)
  return()=>{io.disconnect();clearTimeout(t)}},[p])
 return null}
