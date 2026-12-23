import {SITE} from '@/lib/site'
import {pub} from '@/lib/public'
export const revalidate=3600
export default async function sitemap(){const n=await pub('news','published=eq.true')
return ['','/cidade','/sistemas','/personagens','/veiculos','/noticias','/equipe','/faq','/jogar',...n.map(x=>'/noticias/'+x.slug)].map(p=>({url:SITE+p}))}
