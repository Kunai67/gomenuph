create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  business_name text not null,
  plan text not null,
  message text,
  status text default 'new' check (status in ('new', 'contacted', 'converted', 'archived')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists contact_inquiries_status_idx on public.contact_inquiries(status);
create index if not exists contact_inquiries_created_at_idx on public.contact_inquiries(created_at desc);
create index if not exists contact_inquiries_email_idx on public.contact_inquiries(email);

alter table public.contact_inquiries enable row level security;

create policy "Only authenticated users can view contact inquiries"
  on public.contact_inquiries for select
  to authenticated
  using (true);

create policy "Anyone can create contact inquiries"
  on public.contact_inquiries for insert
  to anon, authenticated
  with check (true);

create policy "Only authenticated users can update contact inquiries"
  on public.contact_inquiries for update
  to authenticated
  using (true);

create or replace function public.update_contact_inquiry_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_contact_inquiries_updated_at
  before update on public.contact_inquiries
  for each row
  execute function public.update_contact_inquiry_updated_at();
