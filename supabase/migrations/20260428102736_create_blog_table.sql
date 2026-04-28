create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null,
  author_id uuid references auth.users(id) on delete cascade,
  published boolean default false,
  featured_image text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists blog_posts_slug_idx on public.blog_posts(slug);
create index if not exists blog_posts_published_idx on public.blog_posts(published);
create index if not exists blog_posts_created_at_idx on public.blog_posts(created_at desc);

alter table public.blog_posts enable row level security;

create policy "Blog posts are viewable by everyone"
  on public.blog_posts for select
  using (published = true);

create policy "Authenticated users can create blog posts"
  on public.blog_posts for insert
  to authenticated
  with check (true);

create policy "Users can update their own blog posts"
  on public.blog_posts for update
  to authenticated
  using (auth.uid() = author_id);

create policy "Users can delete their own blog posts"
  on public.blog_posts for delete
  to authenticated
  using (auth.uid() = author_id);

create or replace function public.update_blog_post_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_blog_posts_updated_at
  before update on public.blog_posts
  for each row
  execute function public.update_blog_post_updated_at();
