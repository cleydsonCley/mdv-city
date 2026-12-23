# MDV CITY — site oficial (Parte 1)
## Rodar
`npm install && npm run dev` (verificação: `npm run typecheck`, `npm run build`)
## Banco
Crie um projeto no Supabase, execute `supabase/migrations/001_init.sql` no SQL Editor, copie `.env.example` para `.env.local` e preencha.
Primeiro admin: `insert into user_roles(id,role) values('<uuid do usuário>','admin');`
## GitHub e Vercel
`git init && git add . && git commit -m "MDV City" && git remote add origin <url> && git push -u origin HEAD`
Na Vercel, importe o repositório e cadastre as variáveis do `.env.example`.
## Parte 2
Execute também `002_audit.sql`. No Supabase, em Authentication > URL Configuration, informe a URL do site e adicione `<site>/auth/callback` aos redirecionamentos.
Teste: cadastro, login, recuperação, /admin sem permissão, criar, publicar e excluir.
## Parte 3
Execute `003_storage.sql`. Teste: envio de imagem, publicar notícia, formulário do FAQ. O formulário só tem um campo-armadilha contra robôs, sem limite de envios.
## Parte 4
Execute `004_extras.sql` e depois `supabase/seed.sql`. Defina `NEXT_PUBLIC_SITE_URL`. Modelo 3D: veja `public/models/LEIA.txt`. Imagens e textos são trocados em `/admin`.

Checklist: build; cadastro e recuperação; /admin sem permissão; publicar e despublicar; upload; formulário; celular; movimento reduzido; prévia de link; /sitemap.xml.

Limites conhecidos: sem limite de envios no formulário; imagens substituídas ficam no Storage; sem galeria de personagens; sem integração Open Cloud.
