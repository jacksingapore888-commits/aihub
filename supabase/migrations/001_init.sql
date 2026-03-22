-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Tools table
create table tools (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  url text not null,
  description text not null,
  category text not null,
  pricing_model text not null,
  tags text[] default '{}',
  icon_url text,
  screenshot_url text,
  upvotes integer default 0,
  is_featured boolean default false,
  is_approved boolean default false,
  launched_at timestamptz default now(),
  created_at timestamptz default now()
);

-- Submissions table
create table submissions (
  id uuid primary key default uuid_generate_v4(),
  tool_name text not null,
  tool_url text not null,
  category text not null,
  pricing_model text not null,
  description text not null,
  tags text[] default '{}',
  contact_email text not null,
  plan text not null default 'free',
  stripe_session_id text,
  payment_status text default 'pending',
  review_status text default 'pending',
  created_at timestamptz default now()
);

-- Create indexes for better query performance
create index idx_tools_category on tools(category);
create index idx_tools_is_featured on tools(is_featured);
create index idx_tools_is_approved on tools(is_approved);
create index idx_tools_launched_at on tools(launched_at desc);
create index idx_submissions_review_status on submissions(review_status);
create index idx_submissions_payment_status on submissions(payment_status);

-- Enable Row Level Security (RLS)
alter table tools enable row level security;
alter table submissions enable row level security;

-- Public read access for approved tools
create policy "Public can view approved tools"
  on tools for select
  using (is_approved = true);

-- Admin full access (you'll need to set up admin role separately)
create policy "Admin can manage all tools"
  on tools for all
  using (true);

create policy "Admin can manage all submissions"
  on submissions for all
  using (true);

-- Allow anyone to create submissions
create policy "Anyone can create submissions"
  on submissions for insert
  with check (true);

-- Allow users to view their own submissions by email
create policy "Users can view their own submissions"
  on submissions for select
  using (contact_email = current_setting('request.jwt.claims', true)::json->>'email');
