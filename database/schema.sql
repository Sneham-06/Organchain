-- ─────────────────────────────────────────────────────────────
--  OrganChain Database Schema (Secure Multi-Tenant Version)
--  Run this in the Supabase SQL Editor to apply migrations
-- ─────────────────────────────────────────────────────────────

-- 1. Create PROFILES table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  role text check (role in ('hospital_admin', 'doctor')) not null default 'doctor',
  hospital_name text,
  created_at timestamptz default now()
);

-- Drop hospital_id if it exists as normal column and add as generated column
alter table public.profiles drop column if exists hospital_id cascade;
alter table public.profiles add column hospital_id uuid generated always as (md5(lower(trim(hospital_name)))::uuid) stored;

-- Enable RLS on profiles
alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Trigger to automatically create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role, hospital_name)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    coalesce(new.raw_user_meta_data->>'role', 'doctor'),
    new.raw_user_meta_data->>'hospital_name'
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- 2. Create DONORS table
create table if not exists public.donors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  age integer not null,
  blood_group text not null,
  organ text not null,
  hospital_name text,
  smoking_status text,
  medical_conditions text,
  status text check (status in ('pending', 'verified', 'rejected')) not null default 'pending',
  registered_at timestamptz default now(),
  verified_at timestamptz,
  tx_hash text,
  created_by uuid references auth.users on delete set null
);

-- Drop and recreate hospital_id as generated column
alter table public.donors drop column if exists hospital_id cascade;
alter table public.donors add column hospital_id uuid generated always as (md5(lower(trim(hospital_name)))::uuid) stored;

-- Enable RLS on donors
alter table public.donors enable row level security;

drop policy if exists "All authenticated users can select donors" on public.donors;
drop policy if exists "Users can insert donors" on public.donors;
drop policy if exists "Users can update donors" on public.donors;
drop policy if exists "Users can view own hospital donors" on public.donors;
drop policy if exists "Users can insert own hospital donors" on public.donors;
drop policy if exists "Users can update own hospital donors" on public.donors;

create policy "Users can view own hospital donors" on public.donors
  for select using (
    auth.role() = 'authenticated' 
    and hospital_id = (select hospital_id from public.profiles where id = auth.uid())
  );

create policy "Users can insert own hospital donors" on public.donors
  for insert with check (
    auth.role() = 'authenticated' 
    and hospital_id = (select hospital_id from public.profiles where id = auth.uid())
  );

create policy "Users can update own hospital donors" on public.donors
  for update using (
    auth.role() = 'authenticated' 
    and hospital_id = (select hospital_id from public.profiles where id = auth.uid())
  );


-- 3. Create RECIPIENTS table
create table if not exists public.recipients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  age integer not null,
  blood_group text not null,
  required_organ text not null,
  urgency text check (urgency in ('critical', 'high', 'medium', 'low')) not null default 'medium',
  waiting_time_days integer not null default 0,
  medical_condition text,
  hospital_name text,
  status text check (status in ('pending', 'verified', 'rejected')) not null default 'pending',
  registered_at timestamptz default now(),
  verified_at timestamptz,
  tx_hash text,
  created_by uuid references auth.users on delete set null
);

-- Drop and recreate hospital_id as generated column
alter table public.recipients drop column if exists hospital_id cascade;
alter table public.recipients add column hospital_id uuid generated always as (md5(lower(trim(hospital_name)))::uuid) stored;

-- Enable RLS on recipients
alter table public.recipients enable row level security;

drop policy if exists "All authenticated users can select recipients" on public.recipients;
drop policy if exists "Users can insert recipients" on public.recipients;
drop policy if exists "Users can update recipients" on public.recipients;
drop policy if exists "Users can view own hospital recipients" on public.recipients;
drop policy if exists "Users can insert own hospital recipients" on public.recipients;
drop policy if exists "Users can update own hospital recipients" on public.recipients;

create policy "Users can view own hospital recipients" on public.recipients
  for select using (
    auth.role() = 'authenticated' 
    and hospital_id = (select hospital_id from public.profiles where id = auth.uid())
  );

create policy "Users can insert own hospital recipients" on public.recipients
  for insert with check (
    auth.role() = 'authenticated' 
    and hospital_id = (select hospital_id from public.profiles where id = auth.uid())
  );

create policy "Users can update own hospital recipients" on public.recipients
  for update using (
    auth.role() = 'authenticated' 
    and hospital_id = (select hospital_id from public.profiles where id = auth.uid())
  );


-- 4. Create BLOCKCHAIN TRANSACTIONS table
create table if not exists public.blockchain_transactions (
  id uuid primary key default gen_random_uuid(),
  tx_hash text not null unique,
  block_number bigint not null,
  action text check (action in ('donor_verified', 'recipient_verified', 'match_confirmed', 'organ_transferred')) not null,
  entity_id uuid not null,
  entity_type text check (entity_type in ('donor', 'recipient', 'match')) not null,
  performed_by uuid references auth.users on delete set null,
  created_at timestamptz default now()
);

-- Add hospital_id to blockchain_transactions
alter table public.blockchain_transactions add column if not exists hospital_id uuid;

-- Enable RLS on blockchain_transactions
alter table public.blockchain_transactions enable row level security;

drop policy if exists "All authenticated users can view transactions" on public.blockchain_transactions;
drop policy if exists "System can insert transactions" on public.blockchain_transactions;
drop policy if exists "Users can view own hospital transactions" on public.blockchain_transactions;
drop policy if exists "Users can insert own hospital transactions" on public.blockchain_transactions;

create policy "Users can view own hospital transactions" on public.blockchain_transactions
  for select using (
    auth.role() = 'authenticated' 
    and hospital_id = (select hospital_id from public.profiles where id = auth.uid())
  );

create policy "Users can insert own hospital transactions" on public.blockchain_transactions
  for insert with check (
    auth.role() = 'authenticated' 
    and hospital_id = (select hospital_id from public.profiles where id = auth.uid())
  );


-- 5. Create MATCH RESULTS table
create table if not exists public.match_results (
  id uuid primary key default gen_random_uuid(),
  donor_id uuid references donors on delete cascade,
  recipient_id uuid references recipients on delete cascade,
  overall_score integer not null,
  blood_compatibility integer not null,
  tissue_match integer not null,
  organ_viability integer not null,
  urgency_score integer not null,
  wait_time_rank integer not null,
  created_at timestamptz default now()
);

-- Enable RLS on match_results
alter table public.match_results enable row level security;

drop policy if exists "All authenticated users can view match results" on public.match_results;
drop policy if exists "Users can insert match results" on public.match_results;
drop policy if exists "Users can view own hospital matches" on public.match_results;
drop policy if exists "Users can insert own hospital matches" on public.match_results;

create policy "Users can view own hospital matches" on public.match_results
  for select using (
    auth.role() = 'authenticated'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and (
        p.hospital_id = (select hospital_id from public.donors where id = donor_id)
        or
        p.hospital_id = (select hospital_id from public.recipients where id = recipient_id)
      )
    )
  );

create policy "Users can insert own hospital matches" on public.match_results
  for insert with check (
    auth.role() = 'authenticated'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and (
        p.hospital_id = (select hospital_id from public.donors where id = donor_id)
        or
        p.hospital_id = (select hospital_id from public.recipients where id = recipient_id)
      )
    )
  );


-- 6. Trigger to automatically log DONOR verifications to blockchain_transactions
create or replace function public.log_donor_verification()
returns trigger as $$
begin
  if new.status = 'verified' and old.status = 'pending' then
    insert into public.blockchain_transactions (tx_hash, block_number, action, entity_id, entity_type, performed_by)
    values (
      new.tx_hash,
      floor(random() * 1000000 + 4821000)::bigint, -- mock block number
      'donor_verified',
      new.id,
      'donor',
      new.created_by
    );
  end if;
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_donor_verified
  after update on public.donors
  for each row execute procedure public.log_donor_verification();


-- 7. Trigger to automatically log RECIPIENT verifications to blockchain_transactions
create or replace function public.log_recipient_verification()
returns trigger as $$
begin
  if new.status = 'verified' and old.status = 'pending' then
    insert into public.blockchain_transactions (tx_hash, block_number, action, entity_id, entity_type, performed_by)
    values (
      new.tx_hash,
      floor(random() * 1000000 + 4821000)::bigint, -- mock block number
      'recipient_verified',
      new.id,
      'recipient',
      new.created_by
    );
  end if;
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_recipient_verified
  after update on public.recipients
  for each row execute procedure public.log_recipient_verification();


-- 8. Trigger to automatically log MATCH confirmations to blockchain_transactions
create or replace function public.log_match_confirmation()
returns trigger as $$
begin
  insert into public.blockchain_transactions (tx_hash, block_number, action, entity_id, entity_type, performed_by)
  values (
    '0x' || encode(sha256(new.id::text::bytea), 'hex'),
    floor(random() * 1000000 + 4821000)::bigint,
    'match_confirmed',
    new.id,
    'match',
    auth.uid()
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_match_confirmed
  after insert on public.match_results
  for each row execute procedure public.log_match_confirmation();


-- 9. Trigger on blockchain_transactions to automatically resolve and log hospital_id before insert
create or replace function public.log_blockchain_transaction_hospital()
returns trigger as $$
declare
  hosp_id uuid;
begin
  if new.entity_type = 'donor' then
    select hospital_id into hosp_id from public.donors where id = new.entity_id;
  elsif new.entity_type = 'recipient' then
    select hospital_id into hosp_id from public.recipients where id = new.entity_id;
  elsif new.entity_type = 'match' then
    -- If entity is a match_result
    select r.hospital_id into hosp_id 
    from public.match_results m
    join public.recipients r on m.recipient_id = r.id
    where m.id = new.entity_id;
    
    -- Fallback: If entity_id is actually the recipient ID (as in organ_transferred log)
    if hosp_id is null then
      select hospital_id into hosp_id from public.recipients where id = new.entity_id;
    end if;

    -- Fallback: Try donors
    if hosp_id is null then
      select hospital_id into hosp_id from public.donors where id = new.entity_id;
    end if;
  end if;
  
  -- Fallback to performed_by profile's hospital_id
  if hosp_id is null and new.performed_by is not null then
    select hospital_id into hosp_id from public.profiles where id = new.performed_by;
  end if;

  new.hospital_id := hosp_id;
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_blockchain_transaction_insert
  before insert on public.blockchain_transactions
  for each row execute procedure public.log_blockchain_transaction_hospital();


-- 10. Backfill existing blockchain_transactions data (if tables already populated)
update public.blockchain_transactions bt
set hospital_id = d.hospital_id
from public.donors d
where bt.entity_type = 'donor' and bt.entity_id = d.id and bt.hospital_id is null;

update public.blockchain_transactions bt
set hospital_id = r.hospital_id
from public.recipients r
where bt.entity_type = 'recipient' and bt.entity_id = r.id and bt.hospital_id is null;

update public.blockchain_transactions bt
set hospital_id = r.hospital_id
from public.match_results m
join public.recipients r on m.recipient_id = r.id
where bt.entity_type = 'match' and bt.entity_id = m.id and bt.hospital_id is null;

update public.blockchain_transactions bt
set hospital_id = r.hospital_id
from public.recipients r
where bt.entity_type = 'match' and bt.entity_id = r.id and bt.hospital_id is null;
