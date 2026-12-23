import PageHead from '@/components/PageHead'
import {requireAdmin} from '@/lib/supabase'
import {T} from '@/lib/admin'
import {saveLink} from './actions'
import Link from 'next/link'
export default async function P({searchParams}:{searchParams:Promise<{msg?:string}>}){
 const {s}=await requireAdmin(),{msg}=await searchParams
 const counts=await Promise.all(Object.keys(T).map(async t=>(await s.from(t).select('*',{count:'exact',head:true})).count??0))
 const {data:link}=await s.from('site_settings').select('value').eq('id','roblox_url').maybeSingle()
 const {data:inbox}=await s.from('contact_messages').select('*').order('created_at',{ascending:false}).limit(30)
 return <main className="wrap admin"><PageHead kicker="Administração" title="Painel"/>{msg&&<p role="status" className="note">{msg}</p>}<ul className="grid tiles">{Object.entries(T).map(([k,v],i)=><li key={k}><Link href={'/admin/'+k} className="card"><b>{counts[i]}</b>{v.label}</Link></li>)}</ul>
 <form action={saveLink} className="panel"><label>Link do jogo no Roblox<input name="url" type="url" defaultValue={String(link?.value??'')}/></label><button className="btn">Salvar link</button></form>
 <h2 className="h3">Mensagens</h2>{inbox?.length?<ul className="inbox">{inbox.map(m=><li key={m.id} className="card"><b>{m.name}</b> <a href={'mailto:'+m.email}>{m.email}</a><p>{m.message}</p></li>)}</ul>:<p className="empty">Nenhuma mensagem recebida.</p>}</main>}
