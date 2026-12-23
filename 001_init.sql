create type app_role as enum ('admin','editor');
create table profiles(id uuid primary key references auth.users on delete cascade,display_name text check(length(display_name)<=60),avatar_url text);
create table user_roles(id uuid primary key references profiles on delete cascade,role app_role not null);
create table news_categories(id uuid primary key default gen_random_uuid(),name text not null unique);
create table news(id uuid primary key default gen_random_uuid(),slug text not null unique,title text not null,description text,body text,cover_url text,category_id uuid references news_categories on delete set null,published boolean not null default false,published_at timestamptz);
create table districts(id uuid primary key default gen_random_uuid(),name text not null unique,description text,image_url text,features text[],sort int not null default 0);
create table game_systems(id uuid primary key default gen_random_uuid(),name text not null unique,description text,icon text,image_url text,status text not null default 'planned' check(status in('available','development','planned')),sort int not null default 0);
create table vehicles(id uuid primary key default gen_random_uuid(),name text not null,category text,description text,image_url text);
create table team_members(id uuid primary key default gen_random_uuid(),name text not null,role text,bio text,photo_url text,socials jsonb not null default '{}');
create table faq(id uuid primary key default gen_random_uuid(),question text not null,answer text not null,sort int not null default 0);
create table site_settings(id text primary key,value jsonb not null);
create table media_assets(id uuid primary key default gen_random_uuid(),path text not null unique,uploaded_by uuid references profiles);
create table contact_messages(id uuid primary key default gen_random_uuid(),name text not null check(length(name)<=80),email text not null check(length(email)<=200),message text not null check(length(message)<=2000));
create table audit_logs(id uuid primary key default gen_random_uuid(),actor uuid references profiles,action text not null,entity text not null);
create index on news(published,published_at desc);
create function is_admin() returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from user_roles where id=auth.uid() and role='admin')$$;
create function new_profile() returns trigger language plpgsql security definer set search_path=public as $$begin insert into profiles(id) values(new.id);return new;end$$;
create trigger on_signup after insert on auth.users for each row execute function new_profile();
do $$declare t text;begin
foreach t in array array['profiles','user_roles','news_categories','news','districts','game_systems','vehicles','team_members','faq','site_settings','media_assets','contact_messages','audit_logs'] loop
 execute format('alter table %I add created_at timestamptz not null default now(), add updated_at timestamptz not null default now()',t);
 execute format('alter table %I enable row level security',t);
 execute format('create policy admin_all on %I for all using(is_admin()) with check(is_admin())',t);
end loop;
foreach t in array array['news_categories','districts','game_systems','vehicles','team_members','faq','site_settings'] loop
 execute format('create policy public_read on %I for select using(true)',t);
end loop;end$$;
create policy published on news for select using(published);
create policy own_read on profiles for select using(id=auth.uid());
create policy own_update on profiles for update using(id=auth.uid()) with check(id=auth.uid());
create policy send on contact_messages for insert with check(true);
