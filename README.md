# MDV CITY — site oficial

Roleplay brasileiro no Roblox. Next.js 15 + Supabase + React Three Fiber.

## Rodar localmente
```
npm install
cp .env.example .env.local   # preencha as variáveis
npm run dev
```
Verificação: `npm run typecheck` e `npm run build`. Sem Supabase configurado, as páginas públicas mostram conteúdo padrão e as áreas de conta/admin avisam que o banco não está configurado.

## Banco (Supabase)
No SQL Editor, execute em ordem:
1. `supabase/migrations/001_init.sql`
2. `supabase/migrations/002_audit.sql`
3. `supabase/migrations/003_storage.sql`
4. `supabase/migrations/004_extras.sql`
5. `supabase/migrations/005_grants.sql`
6. `supabase/migrations/006_revoke.sql`
7. `supabase/seed.sql`

Primeiro admin (depois de criar a conta pelo site):
`insert into user_roles(id,role) values('<uuid do usuário>','admin');`

Em Authentication > URL Configuration, informe a URL do site e adicione `<site>/auth/callback` aos redirecionamentos.

## Deploy na Vercel
Importe este repositório e cadastre as variáveis do `.env.example`:
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_ROBLOX_URL` (também pode ser trocado em /admin)
- `NEXT_PUBLIC_SITE_URL` (ex.: https://mdvcity.com.br — usado no sitemap e na prévia de link)

## Conteúdo
Notícias, bairros, sistemas, veículos, equipe, FAQ, imagens e o link do Roblox são editados em `/admin`. Mensagens do formulário do FAQ aparecem no painel.

Modelo 3D: coloque `public/models/mdv-character.glb` (veja `public/models/LEIA.txt`) e faça o build de novo. Sem o arquivo, aparece o personagem padrão.

## Checklist
Build; cadastro e recuperação de senha; /admin sem permissão; publicar e despublicar notícia; upload de imagem; formulário do FAQ; celular; movimento reduzido; prévia de link; /sitemap.xml.

## Limites conhecidos
Formulário só tem campo-armadilha contra robôs (sem limite de envios); imagens substituídas continuam no Storage; sem galeria de personagens; sem integração Open Cloud.
