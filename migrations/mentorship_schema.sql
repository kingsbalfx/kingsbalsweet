-- Mentorship & comments schema
create table if not exists profiles (
  id uuid primary key,
  full_name text,
  is_mentor boolean default false,
  is_vip boolean default false,
  subscription_tier text default 'basic', -- basic, premium, vip
  bio text,
  skills text[],
  avatar_url text
);

create table if not exists mentors (
  id uuid references profiles(id) on delete cascade,
  hourly_rate numeric,
  availability jsonb,
  primary key (id)
);

create table if not exists mentorship_requests (
  id uuid primary key default gen_random_uuid(),
  mentee_id uuid references profiles(id),
  mentor_id uuid references mentors(id),
  topic text,
  description text,
  proposed_start timestamptz,
  status text default 'pending',
  created_at timestamptz default now()
);

create table if not exists mentorship_sessions (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references mentorship_requests(id),
  scheduled_at timestamptz,
  duration_minutes int,
  meeting_link text,
  status text default 'scheduled'
);

create table if not exists mentorship_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references mentorship_sessions(id),
  sender_id uuid references profiles(id),
  content text,
  created_at timestamptz default now()
);

create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid,
  author_id uuid references profiles(id),
  parent_id uuid,
  content text,
  created_at timestamptz default now()
);