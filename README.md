# shemul.dev

Personal portfolio, case studies, blog, and admin CMS for **Kamrul Hasan Shemul** (Data Analyst, Brisbane).

## Stack

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS + shadcn/ui + lucide-react
- **Database**: Neon Postgres + Drizzle ORM (`src/db/schema.ts`)
- **Auth**: Auth.js v5 (GitHub OAuth locked to `ADMIN_GITHUB_USERNAME`)
- **Storage**: Vercel Blob
- **Email**: Resend
- **Hosting**: Vercel

## Local Development

1. Copy `.env.example` to `.env.local` and fill in every variable:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run migrations and seed the database:
   ```bash
   npm run db:migrate
   npm run db:seed
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript compiler check
- `npm run db:generate` — Generate Drizzle migrations
- `npm run db:migrate` — Apply Drizzle migrations
- `npm run db:seed` — Seed initial portfolio content (idempotent)
- `npm run db:studio` — Open Drizzle Studio
