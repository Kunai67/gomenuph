create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  subscribed boolean default true,
  source text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists newsletter_subscribers_email_idx on public.newsletter_subscribers(email);
create index if not exists newsletter_subscribers_subscribed_idx on public.newsletter_subscribers(subscribed);

alter table public.newsletter_subscribers enable row level security;

create policy "Only authenticated users can view newsletter subscribers"
  on public.newsletter_subscribers for select
  to authenticated
  using (true);

create policy "Anyone can subscribe to newsletter"
  on public.newsletter_subscribers for insert
  to anon, authenticated
  with check (true);

create policy "Anyone can update their own subscription"
  on public.newsletter_subscribers for update
  to anon, authenticated
  using (true);

create or replace function public.update_newsletter_subscriber_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_newsletter_subscribers_updated_at
  before update on public.newsletter_subscribers
  for each row
  execute function public.update_newsletter_subscriber_updated_at();
