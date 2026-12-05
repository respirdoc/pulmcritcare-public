-- Add topic tags to blog posts (run in Supabase SQL Editor)

alter table public.blog_posts
  add column if not exists tags text[] not null default '{}';

create index if not exists blog_posts_tags_idx
  on public.blog_posts using gin (tags);

-- Refresh PostgREST schema cache so the API sees the new column
notify pgrst, 'reload schema';