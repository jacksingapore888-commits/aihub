import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side client with service role (for admin operations)
export const supabaseAdmin = createClient(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

// Types
export type Tool = {
  id: string;
  name: string;
  slug: string;
  url: string;
  description: string;
  category: string;
  pricing_model: string;
  tags: string[];
  icon_url: string | null;
  screenshot_url: string | null;
  upvotes: number;
  is_featured: boolean;
  is_approved: boolean;
  launched_at: string;
  created_at: string;
};

export type Submission = {
  id: string;
  tool_name: string;
  tool_url: string;
  category: string;
  pricing_model: string;
  description: string;
  tags: string[];
  contact_email: string;
  plan: 'free' | 'basic' | 'featured';
  stripe_session_id: string | null;
  payment_status: 'pending' | 'paid' | 'failed';
  review_status: 'pending' | 'approved' | 'rejected';
  created_at: string;
};
