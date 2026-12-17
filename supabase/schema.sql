-- PeacockHue Production Normalized PostgreSQL Schema + Atomic 1-of-1 Lock
-- Run in Supabase SQL Editor when scaling from JSONB demo to full relational tables

create table if not exists sarees (
  id text primary key,
  sku text unique not null,
  title text not null,
  slug text unique not null,
  occasion text not null check (occasion in ('Casual Wear', 'Festive')),
  brand text not null check (brand in ('Collectives', 'Exclusives')),
  base_inr_price integer not null,
  sale_inr_price integer,
  color text not null,
  silk_type text not null,
  pattern text not null,
  border text not null,
  blouse_type text not null,
  embroidery_craft text not null,
  blouse_details text not null,
  dimensions text not null default '6.3 metres × 44 inches',
  blouse_length text not null default '80 cm',
  weight_grams integer not null default 520,
  allow_fall_pico boolean not null default true,
  allow_tassels boolean not null default true,
  care_instructions text not null,
  description text not null,
  images jsonb not null default '[]'::jsonb,
  status text not null default 'available' check (status in ('available', 'reserved', 'sold')),
  locked_until timestamptz,
  locked_by_session text,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists customers (
  id text primary key,
  name text not null,
  email text unique not null,
  phone text not null,
  country_code text not null default 'IN',
  total_orders integer not null default 0,
  lifetime_spend_inr integer not null default 0,
  is_vip boolean not null default false,
  notes text not null default '',
  last_order_at timestamptz not null default now()
);

create table if not exists orders (
  id text primary key,
  order_number text unique not null,
  saree_id text not null references sarees(id),
  customer_id text not null references customers(id),
  shipping_address jsonb not null,
  currency text not null check (currency in ('INR', 'USD')),
  amount_paid numeric not null,
  base_inr_price integer not null,
  multiplier_applied numeric not null default 1,
  add_on_cost numeric not null default 0,
  shipping_cost numeric not null default 0,
  tailoring_options jsonb not null,
  payment_status text not null default 'pending',
  razorpay_order_id text not null,
  razorpay_payment_id text,
  fulfilment_status text not null default 'Payment Confirmed',
  tailoring_status text not null default 'No Customisation',
  envia_awb text,
  envia_carrier text,
  envia_tracking_url text,
  created_at timestamptz not null default now()
);

create table if not exists b2b_leads (
  id text primary key,
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text not null default '',
  country text not null,
  estimated_volume text not null,
  interest text not null,
  stage text not null default 'New Lead',
  follow_up_date text,
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- Atomic 1-of-1 Checkout Reservation Function (Prevents concurrent double-booking)
create or replace function reserve_saree_atomic(
  p_saree_id text,
  p_session_id text,
  p_locked_until timestamptz
) returns boolean
language plpgsql
as $$
declare
  rows_updated integer;
begin
  update sarees
  set status = 'reserved',
      locked_until = p_locked_until,
      locked_by_session = p_session_id
  where id = p_saree_id
    and (
      status = 'available'
      or (status = 'reserved' and (locked_until <= now() or locked_by_session = p_session_id))
    );

  get diagnostics rows_updated = row_count;
  return rows_updated = 1;
end;
$$;
