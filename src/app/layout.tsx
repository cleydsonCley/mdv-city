import './globals.css'
import Link from 'next/link'
import Nav from '@/components/Nav'
import {SITE} from '@/lib/site'
export const metadata={metadataBase:new URL(SITE),openGraph:{type:'website',locale:'pt_BR',siteName:'MDV CITY'},twitter:{card:'summary_large_image' as const},title:'MDV CITY — Uma cidade, infinitas histórias',description:'Entre em MDV City, uma experiência brasileira de Roleplay no Roblox. Viva, trabalhe, explore e construa seu próprio legado.'}
export const viewport={themeColor:'#0b0f2e'}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>
<a href="#conteudo" className="skip">Pular para o conteúdo</a>
<Nav/>
<div id="conteudo">{children}</div>
<footer className="foot"><div>
 <p className="logo">MDV CITY</p><p>Roleplay brasileiro no Roblox, feito pela MDV Games · Mocidade de Valor.</p>
 <p className="fine">MDV City não é afiliado à Roblox Corporation.</p></div>
 <nav aria-label="Rodapé"><Link href="/cidade">A cidade</Link><Link href="/sistemas">Sistemas</Link><Link href="/noticias">Notícias</Link><Link href="/equipe">Equipe</Link><Link href="/faq">FAQ e contato</Link><Link href="/jogar">Jogar</Link></nav>
</footer></body></html>}
