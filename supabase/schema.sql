create extension if not exists "uuid-ossp";

create type user_role as enum ('OWNER', 'STAFF');
create type submission_status as enum ('NOT_SENT', 'SENT', 'NEEDS_INFO', 'DECLINED', 'OFFER_RECEIVED');
create type task_type as enum ('INTAKE', 'SHOPPING', 'RENEWAL');
create type task_status as enum ('OPEN', 'DONE');

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role user_role not null default 'STAFF',
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists customers (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  phone text,
  address text,
  created_at timestamptz not null default now()
);

create table if not exists aircraft (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid not null references customers(id) on delete cascade,
  tail_number text not null,
  make text not null,
  model text not null,
  year int,
  hull_value numeric,
  usage text
);

create table if not exists pilots (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid not null references customers(id) on delete cascade,
  name text not null,
  total_hours int,
  make_model_hours int,
  ratings text
);

create table if not exists policies (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid not null references customers(id) on delete cascade,
  aircraft_id uuid references aircraft(id) on delete set null,
  effective_date date not null,
  expiration_date date not null,
  carrier_selected text,
  premium numeric,
  notes text
);

create table if not exists partners (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text,
  phone text,
  notes text
);

create table if not exists submissions (
  id uuid primary key default uuid_generate_v4(),
  policy_id uuid not null references policies(id) on delete cascade,
  partner_id uuid not null references partners(id) on delete cascade,
  status submission_status not null default 'NOT_SENT',
  last_contact_at timestamptz,
  notes text,
  attachments jsonb not null default '[]'::jsonb
);

create table if not exists tasks (
  id uuid primary key default uuid_generate_v4(),
  policy_id uuid not null references policies(id) on delete cascade,
  due_date date not null,
  type task_type not null,
  status task_status not null default 'OPEN',
  assignee uuid references profiles(id),
  notes text
);

create table if not exists renewal_change_checks (
  id uuid primary key default uuid_generate_v4(),
  policy_id uuid not null references policies(id) on delete cascade,
  policy_year int not null,
  pilots text,
  hours text,
  aircraft text,
  usage text,
  claims text,
  training text,
  hangar_location text,
  created_at timestamptz not null default now()
);

create table if not exists audit_log (
  id uuid primary key default uuid_generate_v4(),
  actor uuid references profiles(id),
  action text not null,
  entity text not null,
  entity_id uuid,
  metadata jsonb,
  created_at timestamptz not null default now()
);

-- RLS examples
alter table customers enable row level security;
create policy "staff can read customers" on customers for select using (auth.role() = 'authenticated');
create policy "staff can insert customers" on customers for insert with check (auth.role() = 'authenticated');
create policy "owners can delete customers" on customers for delete using (
  exists(select 1 from profiles p where p.id = auth.uid() and p.role = 'OWNER')
);
