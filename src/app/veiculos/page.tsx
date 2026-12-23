import PageHead from '@/components/PageHead'
import Cards from '@/components/Cards'
import {pub} from '@/lib/public'
export const revalidate=60
export const metadata={title:'Veículos — MDV CITY'}
export default async function P(){const d=await pub('vehicles')
return <main className="wrap"><PageHead kicker="Garagem" title="Veículos">Carros, motos e utilitários que vão rodar pelas ruas da cidade.</PageHead><Cards empty="A galeria será publicada quando houver veículos confirmados." items={d.map(x=>({id:x.id,title:x.name,sub:x.category,text:x.description,img:x.image_url}))}/></main>}
