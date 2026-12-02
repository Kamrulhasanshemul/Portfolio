# shemul.dev portfolio

Personal portfolio + blog + admin CMS for Kamrul Hasan Shemul (Data Analyst, Brisbane).
Full spec: docs/SPEC.md. Read it before starting any task.

## Stack (do not change without asking)
- Next.js App Router, TypeScript strict, React Server Components by default
- Tailwind CSS + shadcn/ui + lucide-react
- Neon Postgres + Drizzle ORM (schema: src/db/schema.ts, migrations via drizzle-kit)
- Auth.js v5, GitHub provider, JWT sessions; only ADMIN_GITHUB_USERNAME may sign in
- Vercel Blob for uploads; Resend for contact email; Zod for all validation
- Deployed on Vercel

## Structure
- src/app/(site)/...   public pages
- src/app/admin/...    admin pages (protected by middleware + requireAdmin())
- src/server/actions/  Server Actions, one file per entity
- src/server/queries/  read functions for public pages
- src/db/              schema, client, seed.ts
- src/components/ui    shadcn components; src/components/site, src/components/admin

## Rules
- Never hard-code personal content in components; read it from the DB.
- Never swallow errors. If a DB call fails, throw; use error.tsx boundaries.
- No fallback env values. Validate env at startup with Zod (src/env.ts).
- Every mutation: requireAdmin() -> Zod parse -> DB write -> revalidatePath().
- Public queries filter status='published' and visible=true.
- Use next/image for images; alt text required.
- Keep components small; no file over ~250 lines.
- After each task: run `npm run lint`, `npm run typecheck`, `npm run build` and fix errors before saying done.
- Commit after each working step with a clear message.

## Commands
npm run dev | npm run build | npm run lint | npm run typecheck
npm run db:generate | npm run db:migrate | npm run db:seed | npm run db:studio
