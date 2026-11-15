-- NextStep Cambodia — core schema
-- Normalised relational model. Bilingual text uses *_en / *_km columns.
-- Records that students rely on carry "trust" columns (spec §21):
--   source_url, verification_status, last_verified_at, academic_year, verified_by

-- gen_random_uuid() is built into Postgres 13+; no extension required.

-- ─── Enumerations ────────────────────────────────────────────────────────────
create type verification_status as enum ('verified', 'unverified', 'demo');
create type university_type     as enum ('public', 'private');
-- Ministry supervising a public institution (Education, Labour, Agriculture, Health, Post & Telecom, Culture, Finance, Defence).
create type supervising_ministry as enum ('moeys', 'mlvt', 'maff', 'moh', 'mptc', 'mcfa', 'mef', 'mod', 'other');
create type coordinate_accuracy as enum ('exact', 'approximate');
create type campus_point_kind   as enum ('entrance', 'academic_building', 'library', 'laboratory', 'dormitory', 'parking', 'landmark', 'transport');
create type major_category      as enum ('computing', 'engineering', 'business', 'health', 'law', 'education', 'arts', 'tourism', 'agriculture', 'languages');
create type degree_level        as enum ('associate', 'bachelor', 'master', 'doctorate');
create type fee_type            as enum ('tuition', 'registration', 'other');
create type fee_period          as enum ('year', 'semester', 'credit', 'once');
create type ranking_source_kind as enum ('official', 'third_party', 'platform');
create type facility_kind       as enum ('library', 'laboratory', 'classroom', 'dormitory', 'sports', 'student_service');
create type review_status       as enum ('pending', 'approved', 'rejected');
create type news_category       as enum ('admission', 'scholarship', 'university', 'guide');
create type application_status  as enum ('planning', 'preparing', 'submitted', 'accepted', 'rejected', 'enrolled');
create type user_role           as enum ('student', 'editor', 'admin');

-- Shared updated_at trigger
create or replace function set_updated_at() returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- ─── Reference data ──────────────────────────────────────────────────────────
create table provinces (
  id      uuid primary key default gen_random_uuid(),
  slug    text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name_en text not null,
  name_km text not null,
  lat     numeric(9,6) not null check (lat between 9 and 15),
  lng     numeric(9,6) not null check (lng between 102 and 108)
);

-- ─── Users (profile for auth.users) ──────────────────────────────────────────
create table profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text check (char_length(full_name) <= 120),
  role        user_role not null default 'student',
  province_id uuid references provinces(id) on delete set null,
  bac_year    smallint check (bac_year between 1990 and 2100),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger profiles_updated before update on profiles for each row execute function set_updated_at();

-- ─── Universities and structure ──────────────────────────────────────────────
create table universities (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name_en             text not null,
  name_km             text not null,
  abbreviation        text,
  type                university_type not null,
  supervising_ministry supervising_ministry,
  province_id         uuid not null references provinces(id) on delete restrict,
  founded_year        smallint check (founded_year between 1800 and 2100),
  website             text check (website ~* '^https?://'),
  email               text,
  phone               text,
  address_en          text,
  address_km          text,
  intro_en            text,
  intro_km            text,
  history_en          text,
  history_km          text,
  logo_url            text,
  cover_url           text,
  gallery_urls        text[] not null default '{}',
  is_featured         boolean not null default false,
  source_url          text,
  verification_status verification_status not null default 'unverified',
  last_verified_at    date,
  academic_year       text,
  verified_by         text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint universities_verified_has_source check (verification_status <> 'verified' or source_url is not null)
);
create index universities_province_idx on universities(province_id);
create index universities_type_idx on universities(type);
create index universities_featured_idx on universities(is_featured) where is_featured;
create trigger universities_updated before update on universities for each row execute function set_updated_at();

create table campuses (
  id                  uuid primary key default gen_random_uuid(),
  university_id       uuid not null references universities(id) on delete cascade,
  name_en             text not null,
  name_km             text not null,
  is_main             boolean not null default false,
  province_id         uuid references provinces(id) on delete restrict,
  -- Null when no citable location exists yet: the campus is listed but not mapped.
  lat                 numeric(9,6) check (lat between 9 and 15),
  lng                 numeric(9,6) check (lng between 102 and 108),
  coordinate_accuracy coordinate_accuracy not null default 'approximate',
  address_en          text,
  address_km          text,
  source_url          text,
  verification_status verification_status not null default 'unverified',
  last_verified_at    date,
  academic_year       text,
  verified_by         text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint campuses_coords_pair check ((lat is null) = (lng is null))
);
create index campuses_university_idx on campuses(university_id);
create index campuses_province_idx on campuses(province_id);
-- At most one main campus per university
create unique index campuses_one_main_idx on campuses(university_id) where is_main;
create trigger campuses_updated before update on campuses for each row execute function set_updated_at();

-- Buildings, entrances, nearby landmarks and transport. Only verified rows are public.
create table campus_points (
  id         uuid primary key default gen_random_uuid(),
  campus_id  uuid not null references campuses(id) on delete cascade,
  kind       campus_point_kind not null,
  name_en    text not null,
  name_km    text not null,
  lat        numeric(9,6) not null,
  lng        numeric(9,6) not null,
  verified   boolean not null default false,
  source_url text,
  created_at timestamptz not null default now()
);
create index campus_points_campus_idx on campus_points(campus_id);

create table faculties (
  id            uuid primary key default gen_random_uuid(),
  university_id uuid not null references universities(id) on delete cascade,
  name_en       text not null,
  name_km       text not null,
  unique (university_id, name_en)
);
create index faculties_university_idx on faculties(university_id);

create table departments (
  id         uuid primary key default gen_random_uuid(),
  faculty_id uuid not null references faculties(id) on delete cascade,
  name_en    text not null,
  name_km    text not null,
  unique (faculty_id, name_en)
);
create index departments_faculty_idx on departments(faculty_id);

create table majors (
  id                     uuid primary key default gen_random_uuid(),
  slug                   text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category               major_category not null,
  name_en                text not null,
  name_km                text not null,
  description_en         text not null,
  description_km         text not null,
  learn_en               text[] not null default '{}',
  learn_km               text[] not null default '{}',
  skills_en              text[] not null default '{}',
  skills_km              text[] not null default '{}',
  careers_en             text[] not null default '{}',
  careers_km             text[] not null default '{}',
  industries_en          text[] not null default '{}',
  industries_km          text[] not null default '{}',
  typical_duration_years smallint not null check (typical_duration_years between 1 and 10),
  interest_tags          text[] not null default '{}'
);

-- Many-to-many: universities ⟷ majors, with programme details.
create table programs (
  id                  uuid primary key default gen_random_uuid(),
  university_id       uuid not null references universities(id) on delete cascade,
  major_id            uuid not null references majors(id) on delete restrict,
  faculty_id          uuid references faculties(id) on delete set null,
  department_id       uuid references departments(id) on delete set null,
  name_en             text,
  name_km             text,
  degree_level        degree_level not null default 'bachelor',
  duration_years      numeric(3,1) check (duration_years between 1 and 10),
  description_en      text,
  description_km      text,
  source_url          text,
  verification_status verification_status not null default 'unverified',
  last_verified_at    date,
  academic_year       text,
  verified_by         text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  unique (university_id, major_id, degree_level, name_en)
);
create index programs_university_idx on programs(university_id);
create index programs_major_idx on programs(major_id);
create trigger programs_updated before update on programs for each row execute function set_updated_at();

create table tuition_fees (
  id                  uuid primary key default gen_random_uuid(),
  university_id       uuid not null references universities(id) on delete cascade,
  program_id          uuid references programs(id) on delete cascade,
  fee_type            fee_type not null default 'tuition',
  label_en            text not null,
  label_km            text not null,
  amount_usd          numeric(10,2) check (amount_usd >= 0),
  period              fee_period not null default 'year',
  notes_en            text,
  notes_km            text,
  source_url          text,
  verification_status verification_status not null default 'unverified',
  last_verified_at    date,
  academic_year       text,
  verified_by         text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint tuition_verified_has_source check (verification_status <> 'verified' or source_url is not null)
);
create index tuition_university_idx on tuition_fees(university_id);
create trigger tuition_updated before update on tuition_fees for each row execute function set_updated_at();

create table admission_requirements (
  id                  uuid primary key default gen_random_uuid(),
  university_id       uuid not null references universities(id) on delete cascade,
  program_id          uuid references programs(id) on delete cascade,
  requirements_en     text[] not null default '{}',
  requirements_km     text[] not null default '{}',
  documents_en        text[] not null default '{}',
  documents_km        text[] not null default '{}',
  process_en          text[] not null default '{}',
  process_km          text[] not null default '{}',
  entrance_exam_en    text,
  entrance_exam_km    text,
  application_url     text check (application_url ~* '^https?://'),
  source_url          text,
  verification_status verification_status not null default 'unverified',
  last_verified_at    date,
  academic_year       text,
  verified_by         text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index admission_req_university_idx on admission_requirements(university_id);
create trigger admission_req_updated before update on admission_requirements for each row execute function set_updated_at();

create table admission_periods (
  id                  uuid primary key default gen_random_uuid(),
  university_id       uuid not null references universities(id) on delete cascade,
  label_en            text not null,
  label_km            text not null,
  opens_on            date,
  closes_on           date,
  source_url          text,
  verification_status verification_status not null default 'unverified',
  last_verified_at    date,
  academic_year       text,
  verified_by         text,
  created_at          timestamptz not null default now(),
  check (opens_on is null or closes_on is null or opens_on <= closes_on)
);
create index admission_periods_university_idx on admission_periods(university_id);
create index admission_periods_closes_idx on admission_periods(closes_on);

create table scholarships (
  id                      uuid primary key default gen_random_uuid(),
  slug                    text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  university_id           uuid references universities(id) on delete cascade,
  provider_en             text not null,
  provider_km             text not null,
  name_en                 text not null,
  name_km                 text not null,
  eligibility_en          text,
  eligibility_km          text,
  academic_requirement_en text,
  academic_requirement_km text,
  coverage_en             text,
  coverage_km             text,
  amount_text             text,
  deadline                date,
  documents_en            text[] not null default '{}',
  documents_km            text[] not null default '{}',
  application_url         text check (application_url ~* '^https?://'),
  source_url              text,
  verification_status     verification_status not null default 'unverified',
  last_verified_at        date,
  academic_year           text,
  verified_by             text,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now()
);
create index scholarships_university_idx on scholarships(university_id);
create index scholarships_deadline_idx on scholarships(deadline);
create trigger scholarships_updated before update on scholarships for each row execute function set_updated_at();

create table ranking_sources (
  id             uuid primary key default gen_random_uuid(),
  name           text not null unique,
  url            text check (url ~* '^https?://'),
  kind           ranking_source_kind not null,
  methodology_en text,
  methodology_km text
);

create table university_rankings (
  id                  uuid primary key default gen_random_uuid(),
  university_id       uuid not null references universities(id) on delete cascade,
  source_id           uuid not null references ranking_sources(id) on delete cascade,
  year                smallint not null check (year between 2000 and 2100),
  rank                integer check (rank > 0),
  rank_label          text,
  subject             text,
  source_url          text,
  verification_status verification_status not null default 'unverified',
  last_verified_at    date,
  academic_year       text,
  verified_by         text,
  created_at          timestamptz not null default now(),
  check (rank is not null or rank_label is not null)
);
create unique index rankings_unique_idx on university_rankings(university_id, source_id, year, coalesce(subject, ''));
create index rankings_source_year_idx on university_rankings(source_id, year);

create table facilities (
  id                  uuid primary key default gen_random_uuid(),
  university_id       uuid not null references universities(id) on delete cascade,
  campus_id           uuid references campuses(id) on delete set null,
  kind                facility_kind not null,
  name_en             text not null,
  name_km             text not null,
  description_en      text,
  description_km      text,
  source_url          text,
  verification_status verification_status not null default 'unverified',
  last_verified_at    date,
  academic_year       text,
  verified_by         text,
  created_at          timestamptz not null default now()
);
create index facilities_university_idx on facilities(university_id);

create table student_reviews (
  id            uuid primary key default gen_random_uuid(),
  university_id uuid not null references universities(id) on delete cascade,
  user_id       uuid not null references auth.users(id) on delete cascade,
  author_name   text,
  rating        smallint not null check (rating between 1 and 5),
  title         text check (char_length(title) <= 120),
  comment       text not null check (char_length(comment) between 20 and 2000),
  status        review_status not null default 'pending',
  moderated_at  timestamptz,
  created_at    timestamptz not null default now(),
  unique (university_id, user_id)
);
create index reviews_university_status_idx on student_reviews(university_id, status);

create table news (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category      news_category not null,
  title_en      text not null,
  title_km      text not null,
  summary_en    text not null,
  summary_km    text not null,
  body_en       text not null,
  body_km       text not null,
  university_id uuid references universities(id) on delete set null,
  published_at  timestamptz not null default now(),
  source_url    text,
  is_demo       boolean not null default false,
  created_at    timestamptz not null default now()
);
create index news_published_idx on news(published_at desc);

-- ─── Student-owned data ──────────────────────────────────────────────────────
create table saved_universities (
  user_id       uuid not null references auth.users(id) on delete cascade,
  university_id uuid not null references universities(id) on delete cascade,
  created_at    timestamptz not null default now(),
  primary key (user_id, university_id)
);

create table saved_scholarships (
  user_id        uuid not null references auth.users(id) on delete cascade,
  scholarship_id uuid not null references scholarships(id) on delete cascade,
  created_at     timestamptz not null default now(),
  primary key (user_id, scholarship_id)
);

create table saved_comparisons (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references auth.users(id) on delete cascade,
  name           text not null check (char_length(name) <= 200),
  university_ids uuid[] not null check (cardinality(university_ids) between 1 and 3),
  created_at     timestamptz not null default now()
);
create index saved_comparisons_user_idx on saved_comparisons(user_id);

create table applications (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  university_id uuid not null references universities(id) on delete cascade,
  program_label text not null check (char_length(program_label) <= 120),
  status        application_status not null default 'planning',
  deadline      date,
  notes         text check (char_length(notes) <= 1000),
  updated_at    timestamptz not null default now()
);
create index applications_user_idx on applications(user_id);
create trigger applications_updated before update on applications for each row execute function set_updated_at();

create table notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  title      text not null check (char_length(title) <= 140),
  body       text,
  link       text check (link is null or link like '/%'),
  read_at    timestamptz,
  created_at timestamptz not null default now()
);
create index notifications_user_idx on notifications(user_id, created_at desc);
