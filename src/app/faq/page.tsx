import PageHead from '@/components/PageHead'
import {redirect} from 'next/navigation'
import {pub} from '@/lib/public'
async function send(f:FormData){'use server'
 const v=(k:string)=>String(f.get(k)??'').trim(),row={name:v('name'),email:v('email'),message:v('message')}
 const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
 let ok=false
 if(!v('site')&&u&&k&&row.name&&row.name.length<=80&&/^\S+@\S+\.\S+$/.test(row.email)&&row.message&&row.message.length<=2000)
  ok=(await fetch(`${u}/rest/v1/contact_messages`,{method:'POST',headers:{apikey:k,'content-type':'application/json'},body:JSON.stringify(row)})).ok
 redirect('/faq?msg='+(ok?'ok':'erro'))
}
const base=[['O que é MDV City?','Um Roleplay brasileiro no Roblox, em desenvolvimento pela equipe MDV.'],['Onde posso jogar?','No Roblox. Veja a página Jogar.'],['O jogo é gratuito?','Resposta em breve.'],['Como entrar?','Veja a página Jogar.'],['Como funciona o Roleplay?','Resposta em breve.'],['Como acompanhar atualizações?','Pela página Notícias.']]
export default async function P({searchParams}:{searchParams:Promise<{msg?:string}>}){
 const d=await pub('faq','order=sort'),{msg}=await searchParams
 const q=d.length?d.map(x=>[x.question,x.answer]):base
 return <main className="wrap"><PageHead kicker="Ajuda" title="FAQ"/><div className="split faq"><div className="qa">{q.map(([a,b])=><details key={a}><summary>{a}</summary><p>{b}</p></details>)}</div>
 <section className="panel"><h2 className="h3">Fale com a equipe</h2>{msg&&<p role="status">{msg==='ok'?'Mensagem enviada.':'Não foi possível enviar. Confira os campos e tente mais tarde.'}</p>}
 <form action={send}><label>Nome<input name="name" required maxLength={80}/></label><label>E-mail<input name="email" type="email" required maxLength={200}/></label><label>Mensagem<textarea name="message" rows={4} required maxLength={2000}/></label><input name="site" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true"/><button className="btn">Enviar mensagem</button></form></section></div></main>}
