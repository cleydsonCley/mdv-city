import {SITE} from '@/lib/site'
export default function robots(){return {rules:{userAgent:'*',allow:'/',disallow:['/admin','/conta','/auth']},sitemap:SITE+'/sitemap.xml'}}
