create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  company text not null check (char_length(company) between 2 and 160),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) between 6 and 40),
  service text not null check (char_length(service) between 2 and 120),
  message text not null check (char_length(message) between 10 and 3000),
  status text not null default 'novo'
    check (status in ('novo', 'contactado', 'convertido'))
);

alter table public.leads enable row level security;

revoke all on table public.leads from anon, authenticated;
grant insert (name, company, email, phone, service, message)
  on table public.leads to anon, authenticated;
grant select on table public.leads to authenticated;
grant update (status) on table public.leads to authenticated;

drop policy if exists "Public can submit leads" on public.leads;
create policy "Public can submit leads"
  on public.leads for insert
  to anon, authenticated
  with check (
    status = 'novo'
    and name is not null
    and company is not null
    and email is not null
    and phone is not null
    and service is not null
    and message is not null
  );

drop policy if exists "Admins can read leads" on public.leads;
create policy "Admins can read leads"
  on public.leads for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can update leads" on public.leads;
create policy "Admins can update leads"
  on public.leads for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    and status in ('novo', 'contactado', 'convertido')
  );
