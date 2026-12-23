import PageHead from '@/components/PageHead'
import {robloxUrl} from '@/lib/look'
export const metadata={title:'Jogar — MDV CITY'}
export const revalidate=60
export default async function P(){const url=await robloxUrl()
return <main className="wrap"><PageHead title="Jogar">Três passos e você está na orla.</PageHead><div className="panel play" data-r>
<figure className="sunmask"><img src="/img/orla.webp" alt="Arte conceitual: a Orla Atlântica ao pôr do sol" width={1344} height={756}/></figure>
<div><ol className="steps"><li>Crie uma conta gratuita no Roblox, se ainda não tiver.</li><li>Instale o app no PC, celular ou console compatível.</li><li>Abra a experiência MDV City pelo botão abaixo.</li></ol>
{url?<a className="btn" href={url} target="_blank" rel="noopener noreferrer">Abrir no Roblox</a>:<p>O link da experiência ainda não está disponível. Acompanhe as <a href="/noticias">notícias</a>.</p>}</div></div></main>}
