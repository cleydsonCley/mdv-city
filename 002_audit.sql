create function audit() returns trigger language plpgsql security definer set search_path=public as $$begin
 insert into audit_logs(actor,action,entity) values(auth.uid(),tg_op,tg_table_name||':'||case when tg_op='DELETE' then old.id::text else new.id::text end);
 if tg_op='DELETE' then return old;end if;new.updated_at=now();return new;end$$;
do $$declare t text;begin foreach t in array array['news','districts','game_systems','vehicles','team_members','faq','site_settings'] loop
 execute format('create trigger audit before insert or update or delete on %I for each row execute function audit()',t);end loop;end$$;
