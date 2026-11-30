-- SlotDrop Solo: schema
-- Paste into the Supabase SQL Editor of a blank project, then run db/seed.sql.
-- In SlotDrop, a "product" is one released workshop session: stock is the number of
-- released seats still for sale. The three-table shape follows the Individual Finals brief.

drop table if exists order_items;
drop table if exists orders;
drop table if exists products;

create table products (
  id         bigint generated always as identity primary key,
  sku        text    not null unique,
  name       text    not null,
  category   text    not null,
  studio     text    not null,
  area       text    not null,
  schedule   text    not null,
  price      numeric(10,2) not null check (price >= 0),
  stock      integer not null default 0 check (stock >= 0),
  image_url  text,
  created_at timestamptz not null default now()
);

create table orders (
  id             bigint generated always as identity primary key,
  token          uuid    not null default gen_random_uuid(),
  customer_name  text    not null,
  customer_email text    not null,
  subtotal       numeric(10,2) not null default 0,
  shipping       numeric(10,2) not null default 0,
  total          numeric(10,2) not null default 0,
  created_at     timestamptz not null default now()
);

create table order_items (
  id         bigint generated always as identity primary key,
  order_id   bigint  not null references orders(id) on delete cascade,
  product_id bigint  not null references products(id),
  quantity   integer not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  line_total numeric(10,2) not null
);

-- Security (brief section 3). RLS is on for all three tables.
-- Only products can be read by the browser key. orders and order_items have no read
-- policy and no grant, so nobody can list other people's orders.
alter table products    enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

create policy "anyone may read products"
  on products for select to anon using (true);

grant select on products to anon;   -- Supabase needs the grant AND the policy
