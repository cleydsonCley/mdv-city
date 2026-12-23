import {list} from '@/lib/data'
import Map from '@/components/Map'
import PageHead from '@/components/PageHead'
import {DISTRICTS} from '@/lib/status'
export const revalidate=60
export const metadata={title:'A cidade — MDV CITY',description:'Conheça os bairros de MDV City.'}
export default async function P(){const d=await list('districts',DISTRICTS)
return <main className="wrap"><PageHead kicker="Mapa" title="A cidade">Regiões com nomes de trabalho, sujeitos a mudança.</PageHead>
<div className="split map"><Map names={d.map(x=>x.name)}/>
<ol className="districts">{d.map((x,i)=><li key={x.name} id={'r'+i} className="card">{x.image_url&&<img src={x.image_url} alt={x.name} loading="lazy"/>}<span className="num">{String(i+1).padStart(2,'0')}</span><h2 className="h3">{x.name}</h2><p>{x.description??'Descrição em breve.'}</p></li>)}</ol></div></main>}
