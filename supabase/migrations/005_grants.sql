grant usage on schema public to anon,authenticated;
grant select on news_categories,news,districts,game_systems,vehicles,team_members,faq,site_settings to anon,authenticated;
grant insert on contact_messages to anon,authenticated;
grant select,insert,update,delete on all tables in schema public to authenticated;
grant execute on function is_admin() to anon,authenticated;
