import {list} from '@/lib/data'
import Map from '@/components/Map'
import PageHead from '@/components/PageHead'
import {DISTRICTS} from '@/lib/status'
import {district} from '@/lib/look'
export const revalidate=60
export const metadata={title:'A cidade — MDV CITY',description:'Conheça os bairros de MDV City.'}
export default async function P(){const d=await list('districts',DISTRICTS)
return <main className="wrap"><PageHead title="A cidade">Seis bairros num litoral inspirado em Cabo Frio. Os nomes ainda podem mudar, e as imagens são artes conceituais.</PageHead>
<ol className="dlist">{d.map((x,i)=>{const v=district(x.name,i,x);return <li key={x.name} id={'r'+i} data-r><figure className="shut sunmask"><img src={v.img} alt={'Arte conceitual: '+x.name} loading="lazy" width={1152} height={864}/></figure><div><h2>{x.name}</h2><p>{v.text}</p></div></li>})}</ol>
<section className="map" data-r><h2 className="h2" style={{marginBottom:'1.2rem'}}>Mapa ilustrativo</h2><Map names={d.map(x=>x.name)}/></section></main>}
