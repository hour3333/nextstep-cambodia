-- NextStep Cambodia — security: roles, Row Level Security, functions, storage.
-- Principle: the public reads the catalogue; staff (editor/admin) write it;
-- students can only ever see and change their own rows.

-- ─── Role helpers (SECURITY DEFINER so they can read profiles under RLS) ─────
create or replace function is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role in ('editor', 'admin'));
$$;

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

-- ─── New user → profile ──────────────────────────────────────────────────────
create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120))
  on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users for each row execute function handle_new_user();

-- Students may edit their own profile but never their role.
-- Requests through the API always carry a JWT (auth.uid() is set); direct
-- database sessions (SQL editor, service role, migrations) have no uid and are
-- trusted — that is how the first admin is bootstrapped.
create or replace function guard_profile_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and auth.uid() is not null and not is_admin() then
    raise exception 'Only admins can change roles';
  end if;
  return new;
end $$;
create trigger profiles_guard_role before update on profiles for each row execute function guard_profile_role();

-- Reviews: stamp the author's display name; force pending for non-staff.
create or replace function prepare_review() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    new.author_name := (select nullif(split_part(full_name, ' ', 1), '') from profiles where id = new.user_id);
    if not is_staff() then
      new.status := 'pending';
    end if;
  end if;
  return new;
end $$;
create trigger reviews_prepare before insert on student_reviews for each row execute function prepare_review();

-- ─── Enable RLS everywhere ───────────────────────────────────────────────────
alter table provinces              enable row level security;
alter table profiles               enable row level security;
alter table universities           enable row level security;
alter table campuses               enable row level security;
alter table campus_points          enable row level security;
alter table faculties              enable row level security;
alter table departments            enable row level security;
alter table majors                 enable row level security;
alter table programs               enable row level security;
alter table tuition_fees           enable row level security;
alter table admission_requirements enable row level security;
alter table admission_periods      enable row level security;
alter table scholarships           enable row level security;
alter table ranking_sources        enable row level security;
alter table university_rankings    enable row level security;
alter table facilities             enable row level security;
alter table student_reviews        enable row level security;
alter table news                   enable row level security;
alter table saved_universities     enable row level security;
alter table saved_scholarships     enable row level security;
alter table saved_comparisons      enable row level security;
alter table applications           enable row level security;
alter table notifications          enable row level security;

-- ─── Public catalogue: everyone reads, staff write ───────────────────────────
do $$
declare t text;
begin
  foreach t in array array[
    'provinces', 'universities', 'campuses', 'faculties', 'departments', 'majors', 'programs',
    'tuition_fees', 'admission_requirements', 'admission_periods', 'scholarships',
    'ranking_sources', 'university_rankings', 'facilities'
  ] loop
    execute format('create policy "%1$s: public read" on %1$I for select using (true)', t);
    execute format('create policy "%1$s: staff insert" on %1$I for insert to authenticated with check (is_staff())', t);
    execute format('create policy "%1$s: staff update" on %1$I for update to authenticated using (is_staff()) with check (is_staff())', t);
    execute format('create policy "%1$s: staff delete" on %1$I for delete to authenticated using (is_staff())', t);
  end loop;
end $$;

-- Campus points: unverified points are visible to staff only.
create policy "campus_points: public read verified" on campus_points for select using (verified or is_staff());
create policy "campus_points: staff write" on campus_points for all to authenticated using (is_staff()) with check (is_staff());

-- News: scheduled (future) items hidden from the public.
create policy "news: public read published" on news for select using (published_at <= now() or is_staff());
create policy "news: staff write" on news for all to authenticated using (is_staff()) with check (is_staff());

-- ─── Profiles ────────────────────────────────────────────────────────────────
create policy "profiles: read own or staff" on profiles for select to authenticated using (id = auth.uid() or is_staff());
create policy "profiles: update own or admin" on profiles for update to authenticated
  using (id = auth.uid() or is_admin()) with check (id = auth.uid() or is_admin());

-- ─── Reviews ─────────────────────────────────────────────────────────────────
create policy "reviews: read own or staff" on student_reviews for select to authenticated using (user_id = auth.uid() or is_staff());
create policy "reviews: insert own" on student_reviews for insert to authenticated with check (user_id = auth.uid());
create policy "reviews: staff moderate" on student_reviews for update to authenticated using (is_staff()) with check (is_staff());
create policy "reviews: delete own or staff" on student_reviews for delete to authenticated using (user_id = auth.uid() or is_staff());

-- Public view of approved reviews. It runs with the owner's rights, so it is
-- the ONLY way anonymous visitors see reviews, and it never exposes user_id.
create view public_reviews as
  select id, university_id, author_name, rating, title, comment, status, created_at
  from student_reviews
  where status = 'approved';
grant select on public_reviews to anon, authenticated;

-- ─── Student-owned tables: owner only ────────────────────────────────────────
create policy "saved_universities: owner" on saved_universities for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "saved_scholarships: owner" on saved_scholarships for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "saved_comparisons: owner" on saved_comparisons for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "applications: owner" on applications for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "notifications: owner read" on notifications for select to authenticated using (user_id = auth.uid());
create policy "notifications: owner mark read" on notifications for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "notifications: owner delete" on notifications for delete to authenticated using (user_id = auth.uid());

-- Students may only change read_at on notifications.
revoke update on notifications from authenticated;
grant update (read_at) on notifications to authenticated;

-- ─── Staff RPCs ──────────────────────────────────────────────────────────────
create or replace function broadcast_notification(p_title text, p_body text, p_link text)
returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if not is_staff() then raise exception 'forbidden'; end if;
  insert into notifications (user_id, title, body, link)
    select id, left(p_title, 140), p_body, p_link from profiles where role = 'student';
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function admin_stats() returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'forbidden'; end if;
  return json_build_object(
    'users',              (select count(*) from profiles),
    'pending_reviews',    (select count(*) from student_reviews where status = 'pending'),
    'applications',       (select count(*) from applications),
    'saved_universities', (select count(*) from saved_universities)
  );
end $$;

revoke execute on function broadcast_notification(text, text, text) from anon;
revoke execute on function admin_stats() from anon;

-- ─── Storage: university photos and logos ────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('university-media', 'university-media', true)
on conflict (id) do nothing;

create policy "university-media: public read" on storage.objects for select
  using (bucket_id = 'university-media');
create policy "university-media: staff upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'university-media' and is_staff());
create policy "university-media: staff update" on storage.objects for update to authenticated
  using (bucket_id = 'university-media' and is_staff());
create policy "university-media: staff delete" on storage.objects for delete to authenticated
  using (bucket_id = 'university-media' and is_staff());
