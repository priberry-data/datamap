-- A Lovable-style app with open and closed tables. All names and data are made up.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  phone text,
  date_of_birth date,
  avatar_url text,
  email_verified boolean default false,
  created_at timestamptz default now()
);
-- Row Level Security is never turned on for profiles: anyone with the anon key can read it.

create table public.orders (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id),
  shipping_address text,
  pincode text,
  payment_last4 text,
  total numeric(10, 2)
);
alter table public.orders enable row level security;
create policy "Orders are viewable by everyone" on public.orders for select using (true);
create policy "Users insert their own orders" on public.orders for insert to authenticated with check ((select auth.uid()) = user_id);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users (id),
  message text not null,
  sender_ip inet,
  created_at timestamptz default now()
);
alter table public.messages enable row level security;
create policy "Users read their own messages" on public.messages for select to authenticated using ((select auth.uid()) = sender_id);

create table public.kyc_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id),
  aadhaar_number text,
  pan_number text,
  bank_account_number text,
  ifsc text
);
alter table public.kyc_records enable row level security;
create policy "Signed in users can read kyc" on public.kyc_records for select to authenticated using (auth.uid() is not null);

create table public.health_notes (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid references auth.users (id),
  diagnosis text,
  blood_group text
);
alter table public.health_notes enable row level security;
-- No policies: only the service role reads health_notes.

create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  price numeric(10, 2),
  stock integer
);
alter table public.products enable row level security;
create policy "Products are public" on public.products for select using (true);

-- A view without security_invoker reads profiles with its owner's rights.
create view public.public_profiles as select id, full_name, email from public.profiles;
