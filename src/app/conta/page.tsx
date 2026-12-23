import PageHead from '@/components/PageHead'
import {db} from '@/lib/supabase'
import {redirect} from 'next/navigation'
import Link from 'next/link'
async function save(f:FormData){'use server'
 const s=await db(),{data:{user}}=await s.auth.getUser();if(!user)redirect('/entrar')
 if(f.get('op')==='out'){await s.auth.signOut();redirect('/entrar')}
 const name=String(f.get('name')).trim().slice(0,60),pw=String(f.get('password'))
 let msg='Perfil salvo.'
 if((await s.from('profiles').update({display_name:name}).eq('id',user.id)).error)msg='Erro ao salvar o perfil.'
 if(pw){if(pw.length<8)msg='Senha curta: use 8 caracteres ou mais.';else if((await s.auth.updateUser({password:pw})).error)msg='Erro ao trocar a senha.'}
 redirect('/conta?msg='+encodeURIComponent(msg))
}
export default async function P({searchParams}:{searchParams:Promise<{msg?:string}>}){
 const s=await db(),{data:{user}}=await s.auth.getUser();if(!user)redirect('/entrar')
 const {data}=await s.from('profiles').select('display_name').eq('id',user.id).maybeSingle()
 const {data:adm}=await s.rpc('is_admin'),{msg}=await searchParams
 return <main className="wrap narrow"><PageHead kicker={user.email??''} title="Conta"/>{msg&&<p role="status" className="note">{msg}</p>}{adm&&<p><Link href="/admin" className="more">Abrir painel</Link></p>}<form action={save} className="panel">
 <label>Nome<input name="name" maxLength={60} defaultValue={data?.display_name??''}/></label>
 <label>Nova senha (opcional)<input name="password" type="password" autoComplete="new-password"/></label>
 <div className="actions"><button className="btn">Salvar</button><button className="btn ghost" name="op" value="out" formNoValidate>Sair</button></div></form></main>}
