alter table team_members add social_url text check(social_url ~ '^https://');
create trigger audit before insert or update or delete on news_categories for each row execute function audit();
