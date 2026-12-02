# shemul.dev Portfolio — Specification

## 1. Features (scope for v1)

The site is a Data Analyst portfolio for Kamrul Hasan Shemul, Brisbane. Every piece of text on the public site comes from the database and is editable in `/admin`; nothing personal is hard-coded.

### Public pages

| Route | What it shows |
| --- | --- |
| `/` | Hero (name, headline, location, availability badge, CTA buttons: View projects, Download CV), about, featured projects (3), skills grouped by category, latest 3 blog posts, contact |
| `/projects` | All published projects, filter by tag (Power BI, Python, ML, NLP, SQL, Computer Vision) |
| `/projects/[slug]` | Case study: problem, data, approach, result, tech stack, images, GitHub + live/dashboard links |
| `/resume` | Web resume rendered from DB (summary, experience, education, skills, certifications) + Download PDF button |
| `/blog` | Post list with tags, reading time, search |
| `/blog/[slug]` | Post with cover image, syntax-highlighted code, table of contents, share links |
| `/contact` | Form (name, email, message) → email via Resend + saved to DB; honeypot + rate limit |
| `/rss.xml`, `/sitemap.xml`, `/robots.txt` | SEO basics |

### Admin panel (`/admin`, GitHub login, only owner account)

- **Dashboard**: counts (posts, projects, messages), last updated, quick links
- **Profile**: name, headline, short + long bio, location, email, phone (optional), social links, avatar upload, availability toggle
- **Resume**: CRUD + drag-to-reorder for Experience, Education, Skills (with category), Certifications; upload resume PDF (replaces the current file, keeps old versions in Blob); "show on site" toggle per item
- **Projects**: CRUD, markdown case-study body, cover + gallery images, tags, featured flag, draft/published, sort order
- **Blog**: CRUD, markdown editor with live preview, image upload into the post, tags, excerpt, cover, SEO title/description, draft / published / scheduled date
- **Messages**: inbox of contact-form submissions, mark read, delete
- **Site settings**: SEO defaults, OG image, Google Analytics / Vercel Analytics toggle

### Seed content

- Headline: Data Analyst · Power BI · Python · SQL, Brisbane
- Education: Master of Data Science (Professional), James Cook University Brisbane; Bachelor's, Daffodil International University
- Experience: Data Analyst Intern, Stanbroke (Power BI dashboards); co-founder, DeliveryHobe and Ajke (logistics / quick commerce)
- Skills: Python, R, SQL, Power BI, DAX, NLP, machine learning, statistical modelling
- Projects to write up: Stanbroke Power BI dashboards (anonymised), JCU capstone CNN on AWS, Propel Marine KPI dashboard proposal, PFAS electrochemical degradation data analysis

## 2. Data model

Ten tables, all IDs `uuid` (default random), all tables get `created_at` / `updated_at` (`src/db/schema.ts` in Drizzle):

| Table | Key columns | Notes |
| --- | --- | --- |
| `profile` | name, headline, bio_short, bio_long (md), location, email, phone, avatar_url, available (bool), socials (jsonb: github, linkedin, etc.) | Exactly one row |
| `experience` | role, company, location, start_date, end_date (null = present), summary, bullets (text[]), sort_order, visible | |
| `education` | degree, institution, location, start_date, end_date, details, sort_order, visible | |
| `skills` | name, category (Programming, BI & Viz, ML/AI, Databases, Cloud & Tools), level (1-5, optional), sort_order, visible | No fake percentages |
| `certifications` | name, issuer, issued_on, credential_url, sort_order, visible | |
| `resume_files` | blob_url, file_name, size_bytes, is_current (bool), uploaded_at | Only one `is_current = true` |
| `projects` | slug (unique), title, summary, body (md), cover_url, gallery (text[]), tags (text[]), tech (text[]), github_url, live_url, featured, status (draft/published), sort_order, published_at | |
| `posts` | slug (unique), title, excerpt, body (md), cover_url, tags (text[]), status (draft/published/scheduled), published_at, reading_minutes, views, seo_title, seo_description | Index on (status, published_at) |
| `messages` | name, email, body, read (bool), ip_hash | From contact form |
| `settings` | key (pk), value (jsonb) | SEO defaults, analytics toggles |

Rules:
- Public pages only ever read `status = 'published'` and `visible = true`.
- Every write goes through a Server Action that first calls `requireAdmin()`.
- Validate every form with Zod.
