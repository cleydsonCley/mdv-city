'use client'
import {useState} from 'react'
const STATUS:Record<string,string>={available:'Disponível',development:'Em desenvolvimento',planned:'Planejado'}
export default function Paths({items}:{items:{say:string;sys:string;status:string}[]}){
 const [on,setOn]=useState<boolean[]>(items.map((_,i)=>i<2)),n=on.filter(Boolean).length,ready=items.filter((x,i)=>on[i]&&x.status==='available').length
 return <div className="paths">
  <ul>{items.map((x,i)=><li key={x.say} data-r style={{'--d':i} as React.CSSProperties} className={on[i]?'on':''}>
   <label><span className="say">{x.say}</span><input type="checkbox" role="switch" checked={on[i]} onChange={()=>setOn(on.map((v,k)=>k===i?!v:v))}/><span className="sw" aria-hidden="true"/></label>
   <p className="then">Depende de {x.sys}. Status hoje: <b className={'st '+x.status}>{STATUS[x.status]}</b>.</p></li>)}</ul>
  <p className="sum" aria-live="polite">{n===0?'Nenhum caminho escolhido. Ligue pelo menos um.':`Você escolheu ${n} ${n===1?'caminho':'caminhos'}. ${ready===n?'Todos já estão disponíveis.':ready?`${ready} já ${ready===1?'está disponível':'estão disponíveis'}, o resto chega nas próximas atualizações.`:'Eles chegam nas próximas atualizações do jogo.'}`}</p>
 </div>}
