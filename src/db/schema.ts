import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export type SocialLinks = {
  github?: string;
  linkedin?: string;
  x?: string;
  kaggle?: string;
  website?: string;
};

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
};

export const profile = pgTable("profile", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  headline: text("headline").notNull(),
  bioShort: text("bio_short").notNull(),
  bioLong: text("bio_long").notNull(),
  location: text("location").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  avatarUrl: text("avatar_url"),
  available: boolean("available").default(true).notNull(),
  socials: jsonb("socials").$type<SocialLinks>().default({}).notNull(),
  ...timestamps,
});

export const experience = pgTable("experience", {
  id: uuid("id").defaultRandom().primaryKey(),
  role: text("role").notNull(),
  company: text("company").notNull(),
  location: text("location").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  summary: text("summary").default("").notNull(),
  bullets: text("bullets")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  visible: boolean("visible").default(true).notNull(),
  ...timestamps,
});

export const education = pgTable("education", {
  id: uuid("id").defaultRandom().primaryKey(),
  degree: text("degree").notNull(),
  institution: text("institution").notNull(),
  location: text("location").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  details: text("details").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  visible: boolean("visible").default(true).notNull(),
  ...timestamps,
});

export const skills = pgTable("skills", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  level: integer("level"),
  sortOrder: integer("sort_order").default(0).notNull(),
  visible: boolean("visible").default(true).notNull(),
  ...timestamps,
});

export const certifications = pgTable("certifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  issuer: text("issuer").notNull(),
  issuedOn: text("issued_on").default("").notNull(),
  credentialUrl: text("credential_url"),
  sortOrder: integer("sort_order").default(0).notNull(),
  visible: boolean("visible").default(true).notNull(),
  ...timestamps,
});

export const resumeFiles = pgTable("resume_files", {
  id: uuid("id").defaultRandom().primaryKey(),
  blobUrl: text("blob_url").notNull(),
  fileName: text("file_name").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  isCurrent: boolean("is_current").default(false).notNull(),
  uploadedAt: timestamp("uploaded_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  ...timestamps,
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  body: text("body").notNull(),
  coverUrl: text("cover_url"),
  gallery: text("gallery")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  tags: text("tags")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  tech: text("tech")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  githubUrl: text("github_url"),
  liveUrl: text("live_url"),
  featured: boolean("featured").default(false).notNull(),
  status: text("status").default("draft").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  ...timestamps,
});

export const posts = pgTable(
  "posts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    excerpt: text("excerpt").notNull(),
    body: text("body").notNull(),
    coverUrl: text("cover_url"),
    tags: text("tags")
      .array()
      .default(sql`'{}'::text[]`)
      .notNull(),
    status: text("status").default("draft").notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    readingMinutes: integer("reading_minutes").default(1).notNull(),
    views: integer("views").default(0).notNull(),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    ...timestamps,
  },
  (table) => [index("posts_status_published_at_idx").on(table.status, table.publishedAt)],
);

export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  body: text("body").notNull(),
  read: boolean("read").default(false).notNull(),
  ipHash: text("ip_hash").notNull(),
  ...timestamps,
});

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").$type<Record<string, unknown>>().default({}).notNull(),
  ...timestamps,
});

export type Profile = typeof profile.$inferSelect;
export type Experience = typeof experience.$inferSelect;
export type Education = typeof education.$inferSelect;
export type Skill = typeof skills.$inferSelect;
export type Certification = typeof certifications.$inferSelect;
export type ResumeFile = typeof resumeFiles.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Setting = typeof settings.$inferSelect;
