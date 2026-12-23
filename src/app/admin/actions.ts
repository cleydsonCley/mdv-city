'use server'
import {requireAdmin} from '@/lib/supabase'
import {T} from '@/lib/admin'
import {redirect} from 'next/navigation'
import {revalidatePath} from 'next/cache'
const done=(p:string,m:string):never=>{revalidatePath('/','layout');redirect(p+'?msg='+encodeURIComponent(m))}
export async function save(f:FormData){
 const {s}=await requireAdmin(),t=String(f.get('table')),id=String(f.get('id')||''),cfg=Object.hasOwn(T,t)?T[t]:null
 if(!cfg)redirect('/admin')
 const path='/admin/'+t
 if(f.get('op')==='delete'){
  if(!f.get('confirm'))done(path,'Marque a confirmação para excluir.')
  const {error}=await s.from(t).delete().eq('id',id);done(path,error?'Erro ao excluir.':'Excluído.')}
 const row:Record<string,unknown>={}
 for(const x of cfg.f){
  if(x.t==='image')continue
  const v=String(f.get(x.k)??'').trim()
  if(x.req&&!v)done(path,`Preencha: ${x.l}`)
  if(v.length>10000)done(path,`${x.l} é longo demais.`)
  row[x.k]=x.t==='bool'?v==='on':x.t==='number'?Math.trunc(Number(v))||0:v||null}
 if(t==='news'){if(!/^[a-z0-9-]+$/.test(String(row.slug)))done(path,'Endereço: use letras minúsculas, números e hífen.')
  row.published_at=row.published?String(f.get('published_at')||new Date().toISOString()):null}
 for(const x of cfg.f.filter(x=>x.t==='image')){
  const file=f.get(x.k);if(!(file instanceof File)||!file.size)continue
  const ext=({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'} as Record<string,string>)[file.type]
  if(!ext||file.size>2097152)done(path,'Imagem inválida: use JPG, PNG ou WebP de até 2 MB.')
  const key=`${t}/${crypto.randomUUID()}.${ext}`,up=await s.storage.from('media').upload(key,file,{contentType:file.type})
  if(up.error)done(path,'Erro ao enviar a imagem.')
  await s.from('media_assets').insert({path:key})
  row[x.k]=s.storage.from('media').getPublicUrl(key).data.publicUrl}
 const {error}=await (id?s.from(t).update(row).eq('id',id):s.from(t).insert(row))
 done(path,error?'Erro ao salvar (nome ou endereço repetido?).':'Salvo.')
}
export async function saveLink(f:FormData){
 const {s}=await requireAdmin(),url=String(f.get('url')).trim()
 if(url&&!url.startsWith('https://www.roblox.com/'))done('/admin','Use um link https://www.roblox.com/…')
 const {error}=await s.from('site_settings').upsert({id:'roblox_url',value:url})
 done('/admin',error?'Erro ao salvar.':'Link salvo.')
}
