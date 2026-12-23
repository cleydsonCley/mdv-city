import {db} from '@/lib/supabase'
import {NextResponse} from 'next/server'
export async function GET(r:Request){
 const q=new URL(r.url).searchParams,code=q.get('code')
 const ok=code&&!(await (await db()).auth.exchangeCodeForSession(code)).error
 return NextResponse.redirect(new URL(ok?'/conta':'/entrar?msg=Link+inválido+ou+expirado',r.url))
}
