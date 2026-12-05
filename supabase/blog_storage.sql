-- Run this in Supabase SQL Editor if blog tables exist but file uploads need storage.
-- Safe to run more than once.

insert into storage.buckets (id, name, public)
values ('blog-attachments', 'blog-attachments', true)
on conflict (id) do nothing;

drop policy if exists "Public read access for blog attachments" on storage.objects;
create policy "Public read access for blog attachments"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'blog-attachments');

drop policy if exists "Authenticated users can upload blog attachments" on storage.objects;
create policy "Authenticated users can upload blog attachments"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'blog-attachments');

drop policy if exists "Authenticated users can delete blog attachments" on storage.objects;
create policy "Authenticated users can delete blog attachments"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'blog-attachments');