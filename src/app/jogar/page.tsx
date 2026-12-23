import PageHead from '@/components/PageHead'
export const metadata={title:'Jogar — MDV CITY'}
export const revalidate=60
export default async function P(){let url=process.env.NEXT_PUBLIC_ROBLOX_URL
const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
if(u&&k)try{const r=await fetch(`${u}/rest/v1/site_settings?id=eq.roblox_url&select=value`,{headers:{apikey:k},next:{revalidate:60}});if(r.ok)url=(await r.json())[0]?.value||url}catch{}
return <main className="wrap"><PageHead kicker="Entrar no servidor" title="Jogar"/><div className="panel play"><ol className="steps"><li>Crie uma conta gratuita no Roblox, se ainda não tiver.</li><li>Instale o app no PC, celular ou console compatível.</li><li>Abra a experiência MDV City pelo botão abaixo.</li></ol>
{url?<a className="btn" href={url} target="_blank" rel="noopener noreferrer">Abrir no Roblox</a>:<p>O link da experiência ainda não está disponível. Acompanhe as <a href="/noticias">notícias</a>.</p>}</div></main>}
