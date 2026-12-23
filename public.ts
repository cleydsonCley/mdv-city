export async function pub(table:string,q='order=created_at.desc'):Promise<any[]>{
 const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
 if(u&&k)try{const r=await fetch(`${u}/rest/v1/${table}?select=*&${q}`,{headers:{apikey:k},next:{revalidate:60}});if(r.ok)return await r.json()}catch{}
 return []
}
export const date=(d?:string)=>d?new Date(d).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}):''
