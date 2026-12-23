import {notFound} from 'next/navigation'
import {pub,date} from '@/lib/public'
type Props={params:Promise<{slug:string}>}
async function get(p:Props['params']){const {slug}=await p;if(!/^[a-z0-9-]+$/.test(slug))notFound()
 const [n]=await pub('news',`published=eq.true&slug=eq.${slug}`);if(!n)notFound();return n}
export async function generateMetadata({params}:Props){const n=await get(params);return {title:n.title+' — MDV CITY',description:n.description}}
export default async function P({params}:Props){const n=await get(params)
return <main className="wrap"><article className="prose"><a href="/noticias" className="more back">Todas as notícias</a><small className="fine" style={{display:"block",marginTop:"1.5rem"}}>{date(n.published_at)}</small><h1 className="title">{n.title}</h1>{n.description&&<p className="lead">{n.description}</p>}{n.cover_url&&<img className="cover" src={n.cover_url} alt=""/>}<p className="text">{n.body??n.description}</p></article></main>}
