# RenewalRadar

RenewalRadar is a small-business web app for aviation insurance brokers to collect client intake data, shop submissions with insurance partners, and proactively manage renewals.

## What it does
- Intake workflow for customer + aircraft + pilots + policy term.
- Submission tracking board by partner status (`NOT_SENT`, `SENT`, `NEEDS_INFO`, `DECLINED`, `OFFER_RECEIVED`).
- Renewal radar dashboard with 120-day buckets.
- Auto-task generation for 90/60/45/30/14/7-day renewal checkpoints.
- Renewal change-check questionnaire for each policy year.
- Metrics API for operational reporting.

## Stack
- Next.js (App Router) + TypeScript + Tailwind
- Supabase (Postgres/Auth/Storage)
- Vitest unit tests

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```
3. Apply DB schema in Supabase SQL editor:
   - Run `supabase/schema.sql`
4. Seed sample data:
   ```bash
   npm run seed
   ```
5. Start app:
   ```bash
   npm run dev
   ```

## Auth + RBAC
- Supabase email/password auth.
- `profiles.role` supports `OWNER` and `STAFF`.
- Owner-only operations (e.g., deleting records, managing partner list) are enforced by RLS + app checks.

## File uploads
- Use Supabase Storage bucket (e.g., `submission-attachments`) and upload files from intake/submission screens.
- Accepted file types in UI: PDF/JPG/PNG.

## Tests
```bash
npm test
```

## Deploy
- Deploy Next.js app to Vercel.
- Set the environment variables above in Vercel project settings.
- Point to your Supabase project.
