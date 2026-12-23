import {createServerClient} from '@supabase/ssr'
import {NextResponse,type NextRequest} from 'next/server'
export async function middleware(req:NextRequest){
 let res=NextResponse.next({request:req})
 const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
 if(!u||!k)return res
 const s=createServerClient(u,k,{cookies:{getAll:()=>req.cookies.getAll(),setAll:l=>{l.forEach(x=>req.cookies.set(x.name,x.value));res=NextResponse.next({request:req});l.forEach(x=>res.cookies.set(x.name,x.value,x.options))}}})
 await s.auth.getUser()
 return res
}
export const config={matcher:['/admin/:path*','/conta','/entrar']}
