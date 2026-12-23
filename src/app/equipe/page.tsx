import PageHead from '@/components/PageHead'
import Cards from '@/components/Cards'
import {pub} from '@/lib/public'
export const revalidate=60
export const metadata={title:'Equipe MDV Games — MDV CITY'}
export default async function P(){const d=await pub('team_members')
return <main className="wrap"><PageHead kicker="Quem faz" title="Equipe">As pessoas da MDV Games por trás da cidade.</PageHead><Cards empty="Os perfis da equipe serão publicados em breve." items={d.map(x=>({id:x.id,title:x.name,sub:x.role,text:x.bio,link:x.social_url,img:x.photo_url}))}/></main>}
