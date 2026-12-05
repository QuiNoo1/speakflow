-- SpeakFlow AI - Supabase PostgreSQL Schema (Listening & Speaking B1 / TOEIC 600+)

create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  current_level text default 'B1 (TOEIC 600+)',
  target_goal text default 'office_communication', -- 'office_communication' | 'toeic_ls_650'
  roadmap_days integer default 30 check (roadmap_days in (30, 60)),
  streak_days integer default 0,
  total_speaking_minutes numeric(8,2) default 0,
  xp_points integer default 0,
  last_practice_date date,
  created_at timestamptz default now()
);

create table if not exists public.skill_snapshots (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  pronunciation_score integer check (pronunciation_score between 0 and 100),
  fluency_score integer check (fluency_score between 0 and 100),
  listening_score integer check (listening_score between 0 and 100),
  vocabulary_score integer check (vocabulary_score between 0 and 100),
  recorded_at timestamptz default now()
);

create table if not exists public.speaking_attempts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  exercise_id text not null,
  exercise_type text not null check (exercise_type in ('read_aloud', 'describe_picture', 'respond_question', 'placement')),
  audio_storage_path text, -- path in Supabase Storage bucket 'recordings'
  transcript text not null,
  overall_score integer not null,
  accuracy_score integer not null,
  stress_score integer not null,
  intonation_score integer not null,
  fluency_wpm integer not null,
  word_feedback jsonb not null, -- [{ word, status: 'correct'|'warning'|'error', ipa, tip }]
  polished_suggestions jsonb,
  duration_seconds integer default 0,
  created_at timestamptz default now()
);

create table if not exists public.listening_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  lesson_id text not null,
  mode text not null check (mode in ('shadowing', 'dictation', 'toeic_quiz')),
  accuracy_percent integer,
  completed_segments integer default 0,
  updated_at timestamptz default now()
);

create table if not exists public.roleplay_sessions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  scenario_id text not null,
  messages jsonb not null default '[]'::jsonb,
  average_score integer,
  completed boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.vocab_mastery (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  phrase_id text not null,
  best_pronunciation_score integer default 0,
  review_count integer default 0,
  next_review_at timestamptz default now(),
  unique(user_id, phrase_id)
);

-- Auto-updated TOEIC Listening & Speaking Mock Exams (weekly feed or AI-generated)
create table if not exists public.toeic_mock_exams (
  id uuid default gen_random_uuid() primary key,
  exam_code text unique not null,
  title text not null,
  source text not null check (source in ('weekly-feed', 'ai-generated')),
  difficulty text not null,
  listening_questions jsonb not null,
  speaking_tasks jsonb not null,
  published_at timestamptz default now()
);

create table if not exists public.toeic_attempts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  exam_code text not null,
  listening_score_495 integer check (listening_score_495 between 5 and 495),
  speaking_score_200 integer check (speaking_score_200 between 0 and 200),
  speaking_level integer check (speaking_level between 1 and 8),
  part_breakdown jsonb not null, -- { part1, part2, part3, part4 }
  weak_areas jsonb not null,
  recommended_direction text,
  created_at timestamptz default now()
);

create table if not exists public.active_roadmaps (
  user_id uuid references public.profiles(id) on delete cascade primary key,
  source_label text not null,
  current_cefr text not null,
  estimated_listening_495 integer,
  estimated_speaking_200 integer,
  plan_days integer default 30 check (plan_days in (30, 60)),
  goal_type text default 'toeic',
  weaknesses jsonb not null default '[]'::jsonb,
  study_direction_summary text,
  weeks_plan jsonb not null default '[]'::jsonb,
  updated_at timestamptz default now()
);

-- Storage bucket for user voice recordings
insert into storage.buckets (id, name, public)
values ('recordings', 'recordings', false)
on conflict (id) do nothing;
