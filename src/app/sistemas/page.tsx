import {list} from '@/lib/data'
import PageHead from '@/components/PageHead'
import {STATUS,SYSTEMS} from '@/lib/status'
export const revalidate=60
export const metadata={title:'Sistemas — MDV CITY',description:'Os sistemas planejados e em desenvolvimento em MDV City.'}
export default async function P(){const s=await list('game_systems',SYSTEMS)
 const count=(k:string)=>s.filter(x=>(x.status??'planned')===k).length
 return <main className="wrap"><PageHead kicker="O jogo" title="Sistemas">O status de cada sistema é atualizado pela equipe conforme o desenvolvimento avança.</PageHead>
 <ul className="legend">{Object.entries(STATUS).map(([k,v])=><li key={k}><span className={'badge '+k}>{v}</span> {count(k)}</li>)}</ul>
 <ul className="grid">{s.map(x=><li key={x.name} className="card">{x.image_url&&<img src={x.image_url} alt="" loading="lazy"/>}<span className={'badge '+(x.status??'planned')}>{STATUS[x.status??'planned']}</span><h2 className="h3">{x.name}</h2>{x.description&&<p>{x.description}</p>}</li>)}</ul></main>}
