-- Run in Supabase SQL Editor if blog saves fail or author profiles are missing.

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

-- Ensure every auth user has a profile row
insert into public.profiles (id, email, display_name)
select
  u.id,
  u.email,
  coalesce(u.raw_user_meta_data ->> 'display_name', split_part(u.email, '@', 1))
from auth.users u
on conflict (id) do nothing;

-- Point blog_posts.author_id at profiles so Supabase can join author data
alter table public.blog_posts
  drop constraint if exists blog_posts_author_id_fkey;

alter table public.blog_posts
  add constraint blog_posts_author_id_fkey
  foreign key (author_id) references public.profiles (id) on delete cascade;