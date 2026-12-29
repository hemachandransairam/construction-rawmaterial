# Sakthi Murugan Construction Materials E-Commerce — Setup & Deployment Guide

## 1. Local Development

```bash
npm install
npm run dev
```

When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are not yet set, the app runs in **Local Mode** with `localStorage` persistence so you can immediately test:
- Browsing all 9 construction material categories
- Dynamic quantity pricing and cart persistence
- Checkout (manual confirmation & quotation flow)
- Smart Construction Material Calculator
- Customer Account & Owner Admin Dashboard (via "Enter Admin Dashboard (Local Mode)")

## 2. Supabase Database & Authentication Setup

1. Create a new project at [supabase.com](https://supabase.com).
2. In the **Supabase SQL Editor**, run the files in order:
   - `supabase/schema.sql` (creates tables, foreign keys, and `handle_new_user` trigger)
   - `supabase/rls.sql` (enables Row Level Security policies and creates `product-images` storage bucket)
   - `supabase/seed.sql` (seeds editable `site_settings` and `delivery_configs`)
3. Promote your owner account to admin in SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where email = 'your-admin-email@example.com';
   ```
4. Copy `.env.example` to `.env` and fill in your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

## 3. Razorpay Payment Integration (Server-Side)

Payment secrets (`RAZORPAY_KEY_SECRET`) must **never** be exposed in the React frontend.
1. Install the Supabase CLI and deploy the Edge Functions:
   ```bash
   supabase functions deploy create-razorpay-order
   supabase functions deploy verify-razorpay-payment
   ```
2. Set your Razorpay secrets on Supabase:
   ```bash
   supabase secrets set RAZORPAY_KEY_ID=rzp_live_xxx RAZORPAY_KEY_SECRET=your_secret
   ```
3. Enable Razorpay in **Admin Dashboard > Settings & Delivery**.

## 4. Production Deployment (Vercel / Netlify)

```bash
npm run build
```
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and (optionally) `VITE_RAZORPAY_KEY_ID` in your hosting provider's dashboard.
- Configure SPA rewrite rules so all routes (`/products`, `/admin`, `/account`, etc.) serve `index.html`.
