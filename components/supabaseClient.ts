
import { createClient } from '@supabase/supabase-js';

export const FAKE_USER_ID ='00000000-0000-0000-0000-000000000000'; // temporary fake user

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
