// Imagens e textos padrão dos bairros (artes conceituais geradas para o site).
// Se o admin cadastrar imagem/descrição no painel, elas têm prioridade.
const D:Record<string,[string,string]>={
 'Orla Atlântica':['orla','Areia branca, mar azul e ciclovia. O lugar de pegar sol, abrir um quiosque e ver o movimento.'],
 'Centro Porto':['porto','Barcos de pesca, armazéns coloridos e comércio. Onde a economia da cidade gira.'],
 'Morro Coroa':['morro','Casas empilhadas, escadarias e luzinhas. A vista mais bonita da cidade fica aqui em cima.'],
 'Pão de Açúcar':['pao','O pico de granito sobre a baía. Bondinho, veleiros e o melhor mirante do litoral.'],
 'Mangue Barra':['mangue','Passarelas de madeira sobre a água parada. Calmo de dia, misterioso à noite.'],
 'Serra Ilha':['serra','Estrada sinuosa, farol e mata. Para quem gosta de explorar longe do centro.'],
}
const keys=Object.values(D).map(v=>v[0])
export function district(name:string,i:number,x?:{description?:string|null;image_url?:string|null}){
 const d=D[name],k=d?.[0]??keys[i%keys.length]
 return {img:x?.image_url||`/img/${k}.webp`,thumb:`/img/${k}-sq.webp`,text:x?.description||d?.[1]||'Descrição em breve.'}
}
export async function robloxUrl(){let url=process.env.NEXT_PUBLIC_ROBLOX_URL
 const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
 if(u&&k)try{const r=await fetch(`${u}/rest/v1/site_settings?id=eq.roblox_url&select=value`,{headers:{apikey:k},next:{revalidate:60}});if(r.ok)url=(await r.json())[0]?.value||url}catch{}
 return url}
