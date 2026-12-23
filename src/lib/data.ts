type Item={name:string;description:string|null;status?:string;image_url?:string}
export async function list(table:'districts'|'game_systems',fallback:string[]):Promise<Item[]>{
 const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
 if(u&&k)try{const r=await fetch(`${u}/rest/v1/${table}?select=*&order=sort`,{headers:{apikey:k},next:{revalidate:60}})
  if(r.ok)return await r.json()}catch{}
 return fallback.map(name=>({name,description:null,status:table==='game_systems'?'planned':undefined}))
}
