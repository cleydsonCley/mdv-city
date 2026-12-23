import PageHead from '@/components/PageHead'
import {requireAdmin} from '@/lib/supabase'
import {T,type Field} from '@/lib/admin'
import {save} from '../actions'
import {notFound} from 'next/navigation'
import Link from 'next/link'
function input(x:Field,v:any,cats:any[]){const p={name:x.k,required:x.req}
 if(x.t==='category')return <select name={x.k} defaultValue={v??''}><option value="">Sem categoria</option>{cats.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>
 if(x.t==='image')return <>{v&&<img src={v} alt="Imagem atual" width={160}/>}<input type="file" name={x.k} accept="image/jpeg,image/png,image/webp"/></>
 if(x.t==='area')return <textarea {...p} rows={4} defaultValue={v??''}/>
 if(x.t==='bool')return <input className="toggle" type="checkbox" name={x.k} defaultChecked={!!v}/>
 if(x.t==='status')return <select name={x.k} defaultValue={v??'planned'}><option value="planned">Planejado</option><option value="development">Em desenvolvimento</option><option value="available">Disponível</option></select>
 return <input {...p} type={x.t??'text'} defaultValue={v??''}/>}
export default async function P({params,searchParams}:{params:Promise<{table:string}>;searchParams:Promise<{msg?:string}>}){
 const {table}=await params,{msg}=await searchParams,{s}=await requireAdmin()
 if(!Object.hasOwn(T,table))notFound()
 const c=T[table],{data,error}=await s.from(table).select('*').order('created_at',{ascending:false})
 const cats=table==='news'?(await s.from('news_categories').select('id,name')).data??[]:[]
 return <main className="wrap admin"><Link href="/admin" className="more back">Voltar ao painel</Link><PageHead kicker="Administração" title={c.label}/>{msg&&<p role="status" className="note">{msg}</p>}{error&&<p className="note">Não foi possível carregar.</p>}
 {[null,...(data??[])].map((r:any)=><details key={r?.id??'new'} className="item" open={!r&&!data?.length}><summary>{r?r[c.title]:'+ Adicionar novo'}{r&&'published' in r&&<span className={'badge '+(r.published?'available':'planned')}>{r.published?'Publicada':'Rascunho'}</span>}</summary><form action={save}>
 <input type="hidden" name="table" value={table}/><input type="hidden" name="id" value={r?.id??''}/><input type="hidden" name="published_at" value={r?.published_at??''}/>
 {c.f.map(x=><label key={x.k}>{x.l}{input(x,r?.[x.k],cats)}</label>)}
 <button className="btn">Salvar</button>
 {r&&<><label className="check"><input type="checkbox" name="confirm"/> Confirmo a exclusão</label><button name="op" value="delete" formNoValidate className="btn danger">Excluir</button></>}
 </form></details>)}</main>}
