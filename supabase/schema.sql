-- Products
create table if not exists products (
  id text primary key,
  slug text unique not null,
  title text not null,
  subtitle text,
  description_factual text,
  price_zar numeric(10,2) not null,
  image_url text,
  local_ship boolean default true,
  compliance_flags jsonb default '[]'::jsonb,
  trend_score numeric(5,2) default 0,
  status text default 'draft' check (status in ('active','draft','archived')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_products_status on products(status);
create index if not exists idx_products_trend on products(trend_score desc);

-- Orders
create table if not exists orders (
  id text primary key,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  total_zar numeric(10,2) not null,
  payment_method text not null,
  status text default 'pending_payment',
  items jsonb not null,
  bank_reference text,
  paid_at timestamptz,
  created_at timestamptz default now()
);

create index if not exists idx_orders_status on orders(status);

-- Agent logs (memory / audit trail)
create table if not exists agent_logs (
  id uuid primary key default gen_random_uuid(),
  agent text not null,
  status text not null,
  message text,
  metadata jsonb,
  created_at timestamptz default now()
);
