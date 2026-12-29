-- Sakthi Murugan Row Level Security (RLS) Policies
-- Run AFTER schema.sql

-- Helper function to check if current user is admin
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer stable;

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.addresses enable row level security;
alter table public.delivery_configs enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.quote_requests enable row level security;
alter table public.site_settings enable row level security;

-- PROFILES
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

create policy "Admins can update any profile" on public.profiles
  for update using (public.is_admin());

-- CATEGORIES (Public read, Admin write)
create policy "Public can read categories" on public.categories
  for select using (true);
create policy "Admins can manage categories" on public.categories
  for all using (public.is_admin());

-- PRODUCTS (Public read, Admin write)
create policy "Public can read products" on public.products
  for select using (true);
create policy "Admins can manage products" on public.products
  for all using (public.is_admin());

-- PRODUCT VARIANTS (Public read, Admin write)
create policy "Public can read variants" on public.product_variants
  for select using (true);
create policy "Admins can manage variants" on public.product_variants
  for all using (public.is_admin());

-- PRODUCT IMAGES (Public read, Admin write)
create policy "Public can read product images" on public.product_images
  for select using (true);
create policy "Admins can manage product images" on public.product_images
  for all using (public.is_admin());

-- DELIVERY CONFIGS (Public read, Admin write)
create policy "Public can read delivery configs" on public.delivery_configs
  for select using (true);
create policy "Admins can manage delivery configs" on public.delivery_configs
  for all using (public.is_admin());

-- SITE SETTINGS (Public read, Admin write)
create policy "Public can read site settings" on public.site_settings
  for select using (true);
create policy "Admins can manage site settings" on public.site_settings
  for all using (public.is_admin());

-- ADDRESSES (Own user only)
create policy "Users manage own addresses" on public.addresses
  for all using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

-- CART ITEMS (Own user only)
create policy "Users manage own cart" on public.cart_items
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ORDERS (Customer sees own, Admin sees & updates all)
create policy "Users can view own orders" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());

create policy "Authenticated or guest can create orders" on public.orders
  for insert with check (
    (auth.uid() = user_id or user_id is null)
    and payment_status in ('unpaid', 'pending_verification')
    and order_status = 'Pending'
  );

create policy "Admins can update orders" on public.orders
  for update using (public.is_admin());

-- ORDER ITEMS
create policy "Users view own order items" on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Users insert own order items" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (o.user_id = auth.uid() or o.user_id is null)
    )
  );

-- PAYMENTS (Read own, write only via service role / Edge Functions or admin)
create policy "Users view own payments" on public.payments
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Admins manage payments" on public.payments
  for all using (public.is_admin());

-- QUOTE REQUESTS
create policy "Anyone can submit quote requests" on public.quote_requests
  for insert with check (true);
create policy "Users view own quotes and admins view all" on public.quote_requests
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Admins update quotes" on public.quote_requests
  for update using (public.is_admin());

-- STORAGE BUCKET for Product Images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public read product-images" on storage.objects
  for select using (bucket_id = 'product-images');

create policy "Admins upload product-images" on storage.objects
  for insert with check (bucket_id = 'product-images' and public.is_admin());

create policy "Admins delete product-images" on storage.objects
  for delete using (bucket_id = 'product-images' and public.is_admin());
