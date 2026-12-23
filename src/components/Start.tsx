'use client'
import {useEffect,useState} from 'react'
export default function Start({url}:{url?:string}){
 const [n,setN]=useState('')
 useEffect(()=>{setN(localStorage.getItem('mdv-nome')??'')},[])
 const nm=n.trim().slice(0,24)
 return <div className="start" data-r>
  <label htmlFor="nome">Como vão te chamar na cidade?</label>
  <input id="nome" value={n} maxLength={24} placeholder="Seu nome de personagem" autoComplete="nickname" onChange={e=>{setN(e.target.value);localStorage.setItem('mdv-nome',e.target.value)}}/>
  <a className="btn dark" href={url||'/jogar'} {...(url?{target:'_blank',rel:'noopener noreferrer'}:{})}>{nm?`Entrar como ${nm}`:'Entrar na cidade'}</a>
  <small>Abre a experiência MDV City no Roblox. O nome é só pra você, fica salvo neste navegador.</small>
 </div>}
