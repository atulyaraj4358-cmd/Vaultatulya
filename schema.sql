-- A Vault on Supabase. Run once in SQL Editor. Table names start with vault_ so they do not touch your chat tables.
-- CHANGE THE ADMIN PASSWORD in vault_login below (currently 'admin').
create sequence if not exists vault_seq;
create table if not exists vault_items(
 id text primary key default substr(md5(random()::text||clock_timestamp()::text),1,10),
 kind text not null default 'files', title text not null, descr text default '', type text, size text default '',
 link text not null, icon text default '', tags text[] default '{}', date text default to_char(now(),'YYYY-MM-DD'),
 downloads int default 0, added_by text default 'Admin', deleted boolean default false, v bigint default nextval('vault_seq'));
create table if not exists vault_tokens(token text primary key, exp timestamptz not null);
create table if not exists vault_scores(id bigserial primary key, game text, name text, score int);
alter table vault_items enable row level security;
alter table vault_tokens enable row level security;
alter table vault_scores enable row level security;
drop policy if exists vault_read on vault_items; create policy vault_read on vault_items for select using (true);
drop policy if exists vault_sc on vault_scores; create policy vault_sc on vault_scores for select using (true);
grant select on vault_items, vault_scores to anon;
create or replace function vault_ok(t text) returns boolean language sql security definer set search_path=public as $$
 select exists(select 1 from vault_tokens where token=t and exp>now()) $$;
create or replace function vault_login(u text,p text) returns text language plpgsql security definer set search_path=public as $$
declare t text; begin
 perform pg_sleep(0.3);
 if u='Admin' and p='Raj' then
  t:=md5(random()::text||clock_timestamp()::text)||md5(random()::text);
  delete from vault_tokens where exp<now();
  insert into vault_tokens values(t,now()+interval '12 hours'); return t;
 end if; return null; end $$;
create or replace function vault_version() returns bigint language sql security definer set search_path=public as $$ select coalesce(max(v),0) from vault_items $$;
create or replace function vault_save(t text,i jsonb) returns text language plpgsql security definer set search_path=public as $$
declare rid text; k text:=case when i->>'kind'='apps' then 'apps' else 'files' end; ty text:=upper(coalesce(i->>'type',''));
begin
 if not vault_ok(t) then raise exception 'forbidden'; end if;
 if coalesce(trim(i->>'title'),'')='' then raise exception 'Title is required'; end if;
 if coalesce(i->>'link','') !~* '^https?://' then raise exception 'Link must be a valid http(s) URL'; end if;
 if k='apps' then ty:='APP'; elsif ty not in ('APK','PDF','ZIP') then raise exception 'Type must be APK, PDF or ZIP'; end if;
 if i->>'id' is not null then
  update vault_items set kind=k,title=left(i->>'title',80),descr=left(coalesce(i->>'desc',''),400),type=ty,size=left(coalesce(i->>'size',''),20),link=left(i->>'link',500),
   icon=coalesce(nullif(i->>'icon',''),icon),tags=coalesce(array(select jsonb_array_elements_text(i->'tags')),'{}'),v=nextval('vault_seq') where id=i->>'id' returning id into rid;
 else
  insert into vault_items(kind,title,descr,type,size,link,icon,tags) values(k,left(i->>'title',80),left(coalesce(i->>'desc',''),400),ty,left(coalesce(i->>'size',''),20),left(i->>'link',500),
   coalesce(nullif(i->>'icon',''),case ty when 'APK' then '🤖' when 'PDF' then '📄' when 'ZIP' then '🗜️' else '📱' end),coalesce(array(select jsonb_array_elements_text(i->'tags')),'{}')) returning id into rid;
 end if; return rid; end $$;
create or replace function vault_delete(t text,i text) returns void language plpgsql security definer set search_path=public as $$
begin if not vault_ok(t) then raise exception 'forbidden'; end if; update vault_items set deleted=true,v=nextval('vault_seq') where id=i; end $$;
create or replace function vault_download(i text) returns void language sql security definer set search_path=public as $$
 update vault_items set downloads=downloads+1,v=nextval('vault_seq') where id=i and not deleted $$;
create or replace function vault_score(g text,n text,s int) returns void language sql security definer set search_path=public as $$
 insert into vault_scores(game,name,score) values(left(g,20),left(n,16),s) $$;
insert into vault_items(id,kind,title,descr,type,link,icon,tags) values
('echomusic01','files','Echo Music (Android APK)','Modern Android music app: ad-free YouTube Music streaming, synced lyrics, offline downloads and song recognition. Open the release page and pick the APK.','APK','https://github.com/EchoMusicApp/Echo-Music/releases/latest','🎵','{music,android,github}'),
('echomusic02','files','Echo Music (Source Code ZIP)','Full source code of Echo Music from GitHub (GPL-3.0). Direct ZIP download.','ZIP','https://github.com/EchoMusicApp/Echo-Music/archive/refs/heads/main.zip','🗜️','{music,android,source}')
on conflict do nothing;
