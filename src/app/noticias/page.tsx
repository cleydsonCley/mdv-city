import PageHead from '@/components/PageHead'
import Link from 'next/link'
import {pub,date} from '@/lib/public'
export const revalidate=60
export const metadata={title:'Notícias — MDV CITY'}
export default async function P(){const n=await pub('news','published=eq.true&order=published_at.desc'),c=await pub('news_categories')
return <main className="wrap"><PageHead kicker="Diário da cidade" title="Notícias">Atualizações do desenvolvimento e da comunidade.</PageHead>{!n.length&&<p className="empty">Nenhuma notícia publicada ainda.</p>}<ul className="grid">{n.map(x=><li key={x.id} className="card news">{x.cover_url&&<img src={x.cover_url} alt="" loading="lazy"/>}<small>{date(x.published_at)}{c.find(k=>k.id===x.category_id)&&' · '+c.find(k=>k.id===x.category_id)?.name}</small><h2 className="h3"><Link href={'/noticias/'+x.slug}>{x.title}</Link></h2><p>{x.description}</p></li>)}</ul></main>}
