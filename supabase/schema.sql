-- Sakthi Murugan Construction Materials E-Commerce Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null default '',
  phone text not null default '',
  email text not null default '',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  company_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Trigger to create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    'customer'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. CATEGORIES
create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  image_url text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. PRODUCTS
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  short_description text not null default '',
  description text not null default '',
  specifications jsonb not null default '{}'::jsonb,
  dimensions text not null default '',
  measurement_unit text not null default 'unit',
  base_price numeric(12,2) not null default 0,
  stock_quantity int not null default 0,
  min_order_qty int not null default 1,
  is_available boolean not null default true,
  is_featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. PRODUCT VARIANTS
create table if not exists public.product_variants (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references public.products(id) on delete cascade not null,
  name text not null,
  dimensions text not null default '',
  measurement_unit text not null default 'unit',
  price numeric(12,2) not null default 0,
  stock_quantity int not null default 0,
  is_available boolean not null default true,
  sort_order int not null default 0
);

-- 5. PRODUCT IMAGES
create table if not exists public.product_images (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references public.products(id) on delete cascade not null,
  image_url text not null,
  alt_text text not null default '',
  sort_order int not null default 0
);

-- 6. ADDRESSES
create table if not exists public.addresses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  label text not null default 'Site',
  recipient_name text not null,
  phone text not null,
  address_line text not null,
  city text not null,
  district text not null,
  state text not null default 'Tamil Nadu',
  pincode text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- 7. DELIVERY CONFIGURATIONS
create table if not exists public.delivery_configs (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  district text not null default '',
  pincode_prefix text not null default '',
  base_charge numeric(12,2) not null default 0,
  per_unit_charge numeric(12,2) not null default 0,
  free_above_amount numeric(12,2),
  requires_confirmation boolean not null default true,
  notes text not null default 'Heavy material delivery charges may require confirmation based on distance and quantity.',
  is_active boolean not null default true
);

-- 8. CART ITEMS
create table if not exists public.cart_items (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  variant_id uuid references public.product_variants(id) on delete cascade,
  quantity numeric(12,2) not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, product_id, variant_id)
);

-- 9. ORDERS
create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  order_number text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  customer_mobile text not null,
  customer_email text not null default '',
  delivery_address text not null,
  city text not null,
  district text not null,
  state text not null,
  pincode text not null,
  delivery_instructions text not null default '',
  subtotal numeric(12,2) not null default 0,
  delivery_charge numeric(12,2) not null default 0,
  delivery_confirmed boolean not null default false,
  total_amount numeric(12,2) not null default 0,
  payment_method text not null check (payment_method in ('razorpay', 'manual_confirmation', 'quote_request')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'pending_verification', 'paid', 'failed', 'refunded')),
  order_status text not null default 'Pending' check (order_status in ('Pending', 'Confirmed', 'Processing', 'Dispatched', 'Out for Delivery', 'Delivered', 'Cancelled')),
  admin_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. ORDER ITEMS
create table if not exists public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references public.orders(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  variant_name text,
  measurement_unit text not null,
  unit_price numeric(12,2) not null,
  quantity numeric(12,2) not null,
  subtotal numeric(12,2) not null
);

-- 11. PAYMENTS
create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references public.orders(id) on delete cascade not null,
  provider text not null default 'razorpay',
  provider_order_id text,
  provider_payment_id text,
  provider_signature text,
  amount numeric(12,2) not null,
  currency text not null default 'INR',
  status text not null default 'created' check (status in ('created', 'authorized', 'captured', 'failed', 'refunded')),
  raw_payload jsonb,
  created_at timestamptz not null default now()
);

-- 12. QUOTE REQUESTS
create table if not exists public.quote_requests (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete set null,
  name text not null,
  phone text not null,
  email text not null default '',
  company_name text not null default '',
  city text not null default '',
  items_summary text not null default '',
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'reviewed', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);

-- 13. SITE SETTINGS (Editable company contact info, about content, razorpay toggle)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
