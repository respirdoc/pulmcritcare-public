-- PulmCritCare Supabase schema
-- Run this in the Supabase SQL Editor for a new project.

-- Profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  display_name text,
  created_at timestamptz not null default now()
);

-- Blog posts
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  cover_image_url text,
  tags text[] not null default '{}',
  published boolean not null default false,
  author_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blog_posts_published_created_idx
  on public.blog_posts (published, created_at desc);

create index if not exists blog_posts_slug_idx on public.blog_posts (slug);

create index if not exists blog_posts_tags_idx
  on public.blog_posts using gin (tags);

-- Blog attachments metadata
create table if not exists public.blog_attachments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.blog_posts (id) on delete cascade,
  file_name text not null,
  file_url text not null,
  file_size bigint,
  mime_type text,
  created_at timestamptz not null default now()
);

create index if not exists blog_attachments_post_id_idx
  on public.blog_attachments (post_id);

-- Contact form submissions
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists blog_posts_set_updated_at on public.blog_posts;
create trigger blog_posts_set_updated_at
  before update on public.blog_posts
  for each row execute function public.set_updated_at();

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.blog_posts enable row level security;
alter table public.blog_attachments enable row level security;
alter table public.contact_submissions enable row level security;

-- Profiles policies
create policy "Profiles are viewable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id);

-- Blog posts policies
create policy "Published posts are public"
  on public.blog_posts for select
  to anon, authenticated
  using (published = true);

create policy "Authenticated users can view all posts"
  on public.blog_posts for select
  to authenticated
  using (true);

create policy "Authenticated users can create posts"
  on public.blog_posts for insert
  to authenticated
  with check (auth.uid() = author_id);

create policy "Authenticated users can update posts"
  on public.blog_posts for update
  to authenticated
  using (true);

create policy "Authenticated users can delete posts"
  on public.blog_posts for delete
  to authenticated
  using (true);

-- Attachments policies
create policy "Attachments for published posts are public"
  on public.blog_attachments for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.blog_posts
      where blog_posts.id = blog_attachments.post_id
        and blog_posts.published = true
    )
  );

create policy "Authenticated users can view all attachments"
  on public.blog_attachments for select
  to authenticated
  using (true);

create policy "Authenticated users can insert attachments"
  on public.blog_attachments for insert
  to authenticated
  with check (true);

create policy "Authenticated users can delete attachments"
  on public.blog_attachments for delete
  to authenticated
  using (true);

-- Contact submissions policies
create policy "Anyone can submit contact form"
  on public.contact_submissions for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated users can view contact submissions"
  on public.contact_submissions for select
  to authenticated
  using (true);

-- Storage bucket for PDFs and files
insert into storage.buckets (id, name, public)
values ('blog-attachments', 'blog-attachments', true)
on conflict (id) do nothing;

-- Storage policies
create policy "Public read access for blog attachments"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'blog-attachments');

create policy "Authenticated users can upload blog attachments"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'blog-attachments');

create policy "Authenticated users can delete blog attachments"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'blog-attachments');