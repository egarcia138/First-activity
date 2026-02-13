import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const createBrowserClient = () => createClient(url, anonKey);
export const createServiceClient = () =>
  createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!);
