import PageHead from '@/components/PageHead'
import {db} from '@/lib/supabase'
import {redirect} from 'next/navigation'
import {headers} from 'next/headers'
async function auth(f:FormData){'use server'
 const s=await db(),email=String(f.get('email')).trim(),password=String(f.get('password')),op=f.get('op')
 const h=await headers(),back=`${h.get('origin')}/auth/callback`
 const say=(m:string):never=>redirect('/entrar?msg='+encodeURIComponent(m))
 if(!/^\S+@\S+\.\S+$/.test(email))say('Informe um e-mail válido.')
 if(op==='reset'){await s.auth.resetPasswordForEmail(email,{redirectTo:back});say('Se o e-mail existir, você receberá um link. Abra neste navegador e defina a nova senha em Minha conta.')}
 if(password.length<8)say('A senha precisa de pelo menos 8 caracteres.')
 if(op==='signup'){const {error}=await s.auth.signUp({email,password,options:{emailRedirectTo:back}});say(error?'Não foi possível cadastrar.':'Confira seu e-mail para confirmar o cadastro.')}
 const {error}=await s.auth.signInWithPassword({email,password})
 if(error)say('E-mail ou senha incorretos.')
 redirect('/conta')
}
export default async function P({searchParams}:{searchParams:Promise<{msg?:string}>}){const {msg}=await searchParams
return <main className="wrap narrow"><PageHead kicker="Sua conta" title="Entrar"/>{msg&&<p role="status" className="note">{msg}</p>}<form action={auth} className="panel">
<label>E-mail<input name="email" type="email" required/></label>
<label>Senha<input name="password" type="password" autoComplete="current-password"/></label>
<button className="btn" name="op" value="login">Entrar</button><div className="actions"><button className="btn ghost" name="op" value="signup">Criar conta</button><button className="link" name="op" value="reset">Esqueci a senha</button></div>
</form></main>}
