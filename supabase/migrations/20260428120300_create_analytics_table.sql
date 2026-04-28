create table if not exists public.page_views (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  user_agent text,
  referrer text,
  ip_address text,
  created_at timestamp with time zone default now()
);

create index if not exists page_views_path_idx on public.page_views(path);
create index if not exists page_views_created_at_idx on public.page_views(created_at desc);

alter table public.page_views enable row level security;

create policy "Only authenticated users can view analytics"
  on public.page_views for select
  to authenticated
  using (true);

create policy "Anyone can track page views"
  on public.page_views for insert
  to anon, authenticated
  with check (true);

create table if not exists public.qr_scans (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid references public.venues(id) on delete cascade,
  user_agent text,
  ip_address text,
  created_at timestamp with time zone default now()
);

create index if not exists qr_scans_venue_id_idx on public.qr_scans(venue_id);
create index if not exists qr_scans_created_at_idx on public.qr_scans(created_at desc);

alter table public.qr_scans enable row level security;

create policy "Venue owners can view their QR scans"
  on public.qr_scans for select
  to authenticated
  using (
    venue_id in (
      select id from public.venues where user_id = auth.uid()
    )
  );

create policy "Anyone can track QR scans"
  on public.qr_scans for insert
  to anon, authenticated
  with check (true);
