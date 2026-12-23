import Link from 'next/link'
import Hero3D from '@/components/Hero3D'
import SkyHero from '@/components/SkyHero'
import Districts from '@/components/Districts'
import Paths from '@/components/Paths'
import Start from '@/components/Start'
import Sun from '@/components/Sun'
import {existsSync} from 'fs'
import {list} from '@/lib/data'
import {pub,date} from '@/lib/public'
import {district,robloxUrl} from '@/lib/look'
import {STATUS,DISTRICTS,SYSTEMS} from '@/lib/status'
export const revalidate=60
const PATHS:[string,string][]=[['Patrulhar a orla como policial','Polícia e segurança'],['Bater ponto num emprego de verdade','Empregos e profissões'],['Juntar dinheiro e abrir conta no banco','Economia e banco'],['Tirar o primeiro carro da concessionária','Veículos e concessionária'],['Montar o visual do seu personagem','Personagens e personalização']]
const T=({k,alt}:{k:string;alt:string})=><img className="inl" src={`/img/${k}-sq.webp`} alt={alt} width={96} height={96}/>
export default async function Home(){
 const [d,s,n,url]=await Promise.all([list('districts',DISTRICTS),list('game_systems',SYSTEMS),pub('news','published=eq.true&order=published_at.desc&limit=3'),robloxUrl()])
 const ds=d.map((x,i)=>({name:x.name,...district(x.name,i,x)}))
 const st=(name:string)=>s.find(x=>x.name===name)?.status??'planned'
 const groups=Object.keys(STATUS).map(k=>[k,s.filter(x=>(x.status??'planned')===k)] as const).filter(([,v])=>v.length)
 return <main className="home">
 <SkyHero stage={<Hero3D glb={existsSync(process.cwd()+'/public/models/mdv-character.glb')}/>}>
  <h1>Uma cidade. Infinitas histórias.</h1>
  <p className="lead">Roleplay brasileiro no Roblox, num litoral inspirado em Cabo Frio. Viva, trabalhe e construa seu nome na cidade.</p>
  <div className="actions"><Link href="/jogar" className="btn">Jogar agora</Link><Link href="/cidade" className="btn ghost">Conhecer a cidade</Link></div>
  <p className="fine">Em desenvolvimento. Clique no personagem para ele acenar, e arraste o sol pela hora do dia.</p>
 </SkyHero>

 <section className="wrap intro"><p className="say" data-r>Pegue sol na <T k="orla" alt="Orla"/> orla, feche negócio no <T k="porto" alt="Porto"/> porto, suba o <T k="morro" alt="Morro"/> morro e termine a noite no <T k="noite" alt="Centro à noite"/> centro.</p></section>

 <section className="wrap"><Districts items={ds}/></section>

 <section className="stripe" aria-label="Bairros de MDV City"><div className="run">{[0,1].map(r=><ul key={r} aria-hidden={r===1||undefined}>{ds.map(x=><li key={x.name}><img src={x.thumb} alt="" width={56} height={56}/>{x.name}</li>)}</ul>)}</div></section>

 <section className="wrap">
  <div className="row"><h2 className="h2" data-r>Escolha seu caminho</h2><p className="muted" data-r>Ligue o que você quer fazer na cidade e veja o que já dá pra jogar.</p></div>
  <Paths items={PATHS.map(([say,sys])=>({say,sys,status:st(sys)}))}/>
 </section>

 <section className="wrap">
  <div className="row"><h2 className="h2" data-r>Todos os sistemas</h2><Link href="/sistemas" className="more" data-r>Detalhes de cada um</Link></div>
  <div className="lineup" data-r>{groups.map(([k,v])=><div key={k} className="grp"><h3><span className={'dot '+k}/>{STATUS[k]}<small>{v.length}</small></h3><ul>{v.map(x=><li key={x.name}>{x.name}</li>)}</ul></div>)}</div>
 </section>

 <section className="night">
  <img src="/img/noite.webp" alt="Arte conceitual: o centro de MDV City à noite, com letreiros de neon e uma viatura" width={1344} height={756} loading="lazy"/>
  <div className="wrap"><h2 className="big" data-r>Quando o sol se põe, a cidade acorda.</h2>
   {n.length?<ul className="news">{n.map((x,i)=><li key={x.id} data-r style={{'--d':i} as React.CSSProperties}><small>{date(x.published_at)}</small><Link href={'/noticias/'+x.slug}>{x.title}</Link></li>)}</ul>
   :<p data-r>As notícias do desenvolvimento saem por aqui. <Link href="/noticias" className="more">Ver notícias</Link></p>}
  </div></section>

 <section className="cta"><div className="wrap split">
  <div><Sun id="cta" className="sun cta-sun"/><h2 className="big" data-r>Bora pra cidade?</h2><p data-r>Escolha um nome, abra o Roblox e comece pela orla. Dúvidas? <Link href="/faq">Fale com a equipe</Link>.</p></div>
  <Start url={url}/>
 </div></section>
 </main>}
