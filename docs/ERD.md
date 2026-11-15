# Database ERD

Source of truth: [`supabase/migrations`](../supabase/migrations). Every table has Row Level Security enabled.

```mermaid
erDiagram
    provinces ||--o{ universities : "located in"
    provinces ||--o{ profiles : "home province"
    universities ||--o{ campuses : has
    campuses ||--o{ campus_points : "map points"
    universities ||--o{ faculties : has
    faculties ||--o{ departments : has
    universities ||--o{ programs : offers
    majors ||--o{ programs : "taught as"
    faculties |o--o{ programs : "runs"
    departments |o--o{ programs : "runs"
    universities ||--o{ tuition_fees : charges
    programs |o--o{ tuition_fees : "fee for"
    universities ||--o{ admission_requirements : requires
    programs |o--o{ admission_requirements : "for"
    universities ||--o{ admission_periods : opens
    universities |o--o{ scholarships : offers
    ranking_sources ||--o{ university_rankings : publishes
    universities ||--o{ university_rankings : "ranked in"
    universities ||--o{ facilities : has
    campuses |o--o{ facilities : "located at"
    universities ||--o{ student_reviews : receives
    universities |o--o{ news : "mentioned in"

    auth_users ||--|| profiles : "1:1"
    auth_users ||--o{ student_reviews : writes
    auth_users ||--o{ saved_universities : saves
    universities ||--o{ saved_universities : "saved as"
    auth_users ||--o{ saved_scholarships : saves
    scholarships ||--o{ saved_scholarships : "saved as"
    auth_users ||--o{ saved_comparisons : saves
    auth_users ||--o{ applications : tracks
    universities ||--o{ applications : "applied to"
    auth_users ||--o{ notifications : receives

    universities {
        uuid id PK
        text slug UK
        text name_en
        text name_km
        university_type type
        uuid province_id FK
        text website
        verification_status verification_status
        text source_url
        date last_verified_at
        text academic_year
        text verified_by
    }
    campuses {
        uuid id PK
        uuid university_id FK
        bool is_main "unique per university"
        numeric lat
        numeric lng
        coordinate_accuracy coordinate_accuracy
    }
    programs {
        uuid id PK
        uuid university_id FK
        uuid major_id FK
        degree_level degree_level
        numeric duration_years
    }
    tuition_fees {
        uuid id PK
        uuid university_id FK
        fee_type fee_type
        numeric amount_usd "nullable = not published"
        fee_period period
    }
    university_rankings {
        uuid id PK
        uuid university_id FK
        uuid source_id FK
        smallint year
        int rank
        text rank_label
        text subject
    }
    ranking_sources {
        uuid id PK
        text name UK
        ranking_source_kind kind "official | third_party | platform"
    }
    student_reviews {
        uuid id PK
        uuid university_id FK
        uuid user_id FK
        smallint rating "1-5"
        review_status status "pending | approved | rejected"
    }
    profiles {
        uuid id PK "= auth.users.id"
        user_role role "student | editor | admin"
    }
    applications {
        uuid id PK
        uuid user_id FK
        uuid university_id FK
        application_status status
        date deadline
    }
```

## Relationship notes

| Relationship | Kind | Implementation |
|---|---|---|
| universities ⟷ majors | many-to-many | `programs` (with degree level, duration, faculty) |
| users ⟷ universities (saved) | many-to-many | `saved_universities` (composite PK) |
| users ⟷ scholarships (saved) | many-to-many | `saved_scholarships` (composite PK) |
| universities ⟷ ranking sources | many-to-many | `university_rankings` (unique per university/source/year/subject) |
| university → campuses → campus_points | one-to-many chains | `on delete cascade` |

## Data-quality ("trust") columns

`universities, campuses, programs, tuition_fees, admission_requirements, admission_periods, scholarships, university_rankings, facilities` carry:

| Column | Meaning |
|---|---|
| `source_url` | Official page the information came from |
| `verification_status` | `verified` · `unverified` · `demo` |
| `last_verified_at` | Date an editor last checked it (set automatically on verify) |
| `academic_year` | Year the information applies to, e.g. `2026-2027` |
| `verified_by` | Responsible administrator (set automatically on verify) |

Database checks enforce that verified universities and tuition fees have a `source_url`.

## Security model (RLS)

| Data | Anonymous | Student | Editor / Admin |
|---|---|---|---|
| Catalogue tables | read | read | read + write |
| `campus_points` | verified only | verified only | all |
| `news` | published only | published only | all |
| `student_reviews` | approved via `public_reviews` view (no `user_id`) | insert own (forced `pending`), read own | moderate |
| `profiles` | — | read/update own (role change blocked) | read all; admins change roles |
| saved_*, applications | — | own rows only | own rows only |
| `notifications` | — | read own, update `read_at` only | broadcast via `broadcast_notification()` |
| Storage `university-media` | read | read | upload |
