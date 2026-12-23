import Link from 'next/link'
import Hero3D from '@/components/Hero3D'
import {existsSync} from 'fs'
import {list} from '@/lib/data'
import {pub,date} from '@/lib/public'
import {STATUS,DISTRICTS,SYSTEMS} from '@/lib/status'
export const revalidate=60
const pillars=[['Viva','Crie seu personagem, alugue um canto na orla e faça amigos pela cidade.'],['Trabalhe','Escolha uma profissão, ganhe dinheiro e suba na vida dentro da economia do jogo.'],['Explore','Do porto ao morro, cada bairro tem seu clima, suas regras e suas histórias.']]
export default async function Home(){
 const [d,s,n]=await Promise.all([list('districts',DISTRICTS),list('game_systems',SYSTEMS),pub('news','published=eq.true&order=published_at.desc&limit=3')])
 return <main className="home">
 <section className="hero"><div className="copy">
  <p className="kicker">Roleplay brasileiro no Roblox</p>
  <h1>Uma cidade.<br/>Infinitas histórias.</h1>
  <p className="lead">Uma cidade litorânea inspirada em Cabo Frio. Viva, trabalhe, conquiste e construa seu legado.</p>
  <div className="actions"><Link href="/jogar" className="btn">Jogar agora</Link><Link href="/cidade" className="btn ghost">Conhecer a cidade</Link></div>
  <p className="fine">Projeto em desenvolvimento. Clique no personagem para ele acenar.</p>
 </div><Hero3D glb={existsSync(process.cwd()+'/public/models/mdv-character.glb')}/></section>

 <section className="band"><ol className="pillars">{pillars.map(([t,x],i)=><li key={t}><span className="num">0{i+1}</span><h2>{t}</h2><p>{x}</p></li>)}</ol></section>

 <section className="wrap split">
  <div><p className="kicker">A cidade</p><h2 className="h2">{d.length} bairros, um litoral inteiro</h2><p>Praia, porto, morro e serra. Cada região tem trabalhos, pontos de encontro e segredos próprios.</p><Link href="/cidade" className="more">Ver todos os bairros</Link></div>
  <ul className="chips">{d.map(x=><li key={x.name}><Link href="/cidade">{x.name}</Link></li>)}</ul>
 </section>

 <section className="wrap"><div className="row"><div><p className="kicker">Sistemas</p><h2 className="h2">O que você vai poder fazer</h2></div><Link href="/sistemas" className="more">Todos os sistemas</Link></div>
  <ul className="grid">{s.slice(0,6).map(x=><li key={x.name} className="card"><span className={'badge '+(x.status??'planned')}>{STATUS[x.status??'planned']}</span><h3>{x.name}</h3>{x.description&&<p>{x.description}</p>}</li>)}</ul>
 </section>

 {n.length>0&&<section className="wrap"><div className="row"><div><p className="kicker">Notícias</p><h2 className="h2">Últimas da cidade</h2></div><Link href="/noticias" className="more">Todas as notícias</Link></div>
  <ul className="grid">{n.map(x=><li key={x.id} className="card news">{x.cover_url&&<img src={x.cover_url} alt="" loading="lazy"/>}<small>{date(x.published_at)}</small><h3><Link href={'/noticias/'+x.slug}>{x.title}</Link></h3><p>{x.description}</p></li>)}</ul>
 </section>}

 <section className="cta"><h2 className="h2">Sua história começa na orla.</h2><p>Entre no servidor, crie seu personagem e escolha seu caminho.</p><div className="actions"><Link href="/jogar" className="btn">Jogar no Roblox</Link><Link href="/faq" className="btn ghost">Tirar dúvidas</Link></div></section>
 </main>}
