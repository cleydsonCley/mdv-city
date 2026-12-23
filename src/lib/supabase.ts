import {createServerClient} from '@supabase/ssr'
import {cookies} from 'next/headers'
import {redirect} from 'next/navigation'
export async function db(){
 const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
 const c=await cookies()
 if(!u||!k)redirect('/entrar?msg=Supabase+ainda+não+configurado')
 return createServerClient(u,k,{cookies:{getAll:()=>c.getAll(),setAll:l=>{try{l.forEach(x=>c.set(x.name,x.value,x.options))}catch{}}}})
}
export async function requireAdmin(){
 const s=await db(),{data:{user}}=await s.auth.getUser()
 if(!user)redirect('/entrar')
 const {data}=await s.rpc('is_admin')
 if(!data)redirect('/conta?msg=Sem+permissão+de+administrador')
 return {s,user}
}
