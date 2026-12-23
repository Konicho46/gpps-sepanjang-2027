create table if not exists public.cms_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.cms_content (
  section text primary key check (
    section in ('home', 'connect', 'history', 'church-life', 'giving', 'servant', 'events', 'gallery', 'site')
  ),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.cms_content
  drop constraint if exists cms_content_section_check;
alter table public.cms_content
  add constraint cms_content_section_check
  check (section in ('home', 'connect', 'history', 'church-life', 'giving', 'servant', 'events', 'gallery', 'site'));

alter table public.cms_admins enable row level security;
alter table public.cms_content enable row level security;

create or replace function public.is_cms_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.cms_admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_cms_admin() from public;
grant execute on function public.is_cms_admin() to anon, authenticated;

drop policy if exists "Admins can read their own membership" on public.cms_admins;
create policy "Admins can read their own membership"
  on public.cms_admins for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "Public can read CMS content" on public.cms_content;
create policy "Public can read CMS content"
  on public.cms_content for select
  to anon, authenticated
  using (true);

drop policy if exists "CMS admins can insert content" on public.cms_content;
create policy "CMS admins can insert content"
  on public.cms_content for insert
  to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admins can update content" on public.cms_content;
create policy "CMS admins can update content"
  on public.cms_content for update
  to authenticated
  using (public.is_cms_admin())
  with check (public.is_cms_admin());

drop policy if exists "CMS admins can delete content" on public.cms_content;
create policy "CMS admins can delete content"
  on public.cms_content for delete
  to authenticated
  using (public.is_cms_admin());

grant select on public.cms_admins to authenticated;
grant select on public.cms_content to anon, authenticated;
grant insert, update, delete on public.cms_content to authenticated;

-- Create the user in Supabase Auth, then run this with the admin's email:
-- insert into public.cms_admins (user_id)
-- select id from auth.users where email = 'admin@example.com'
-- on conflict (user_id) do nothing;

insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Public can view CMS media" on storage.objects;
create policy "Public can view CMS media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists "CMS admins can upload media" on storage.objects;
create policy "CMS admins can upload media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'site-media'
    and public.is_cms_admin()
  );

drop policy if exists "CMS admins can update media" on storage.objects;
create policy "CMS admins can update media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'site-media' and public.is_cms_admin())
  with check (bucket_id = 'site-media' and public.is_cms_admin());

drop policy if exists "CMS admins can delete media" on storage.objects;
create policy "CMS admins can delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'site-media' and public.is_cms_admin());
