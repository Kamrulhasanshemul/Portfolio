import "dotenv/config";
import { config } from "dotenv";
config({ path: ".env.local", override: false });

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { count, eq } from "drizzle-orm";
import * as schema from "./schema";

async function seed() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required to run db:seed");
  }

  const sql = neon(databaseUrl);
  const db = drizzle(sql, { schema });

  const [{ value: profileCount }] = await db
    .select({ value: count() })
    .from(schema.profile);

  if (profileCount === 0) {
    await db.insert(schema.profile).values({
      name: "Kamrul Hasan Shemul",
      headline: "Data Analyst · Power BI · Python · SQL",
      bioShort:
        "Data Analyst in Brisbane turning messy operational data into clear Power BI dashboards, automated pipelines, and practical machine learning models.",
      bioLong:
        "I am a Master of Data Science (Professional) graduate from James Cook University Brisbane with hands-on analytics experience across agriculture, logistics, and environmental research.\n\nPreviously a Data Analyst Intern at Stanbroke and co-founder of DeliveryHobe and Ajke, I specialise in Power BI, DAX, SQL, Python, and applied machine learning.",
      location: "Brisbane, Australia",
      email: "kamrulhasanshemul@gmail.com",
      available: true,
      socials: {
        github: "https://github.com/Kamrulhasanshemul",
        linkedin: "https://www.linkedin.com/in/kamrulhasanshemul",
      },
    });
  }

  const existingExperience = await db.select().from(schema.experience);
  if (existingExperience.length === 0) {
    await db.insert(schema.experience).values([
      {
        role: "Data Analyst Intern",
        company: "Stanbroke",
        location: "Brisbane, Australia",
        startDate: "2024",
        endDate: "2024",
        summary:
          "Built executive and operational Power BI reporting solutions over multi-source agricultural and supply chain datasets.",
        bullets: [
          "Designed interactive Power BI dashboards and DAX measures for operational KPIs and performance tracking.",
          "Cleaned, modelled, and validated structured datasets in SQL and Python to ensure reporting accuracy.",
          "Collaborated with stakeholders to translate operational questions into self-service analytics views.",
        ],
        sortOrder: 0,
        visible: true,
      },
      {
        role: "Co-Founder",
        company: "DeliveryHobe & Ajke",
        location: "Dhaka, Bangladesh",
        startDate: "2020",
        endDate: "2023",
        summary:
          "Co-founded and scaled quick-commerce and last-mile logistics operations driven by unit-economics and rider telemetry analysis.",
        bullets: [
          "Analysed order cohorts, delivery SLA adherence, and zone-level unit economics to guide expansion decisions.",
          "Built operational tracking metrics covering fulfilment speed, order volume, and merchant retention.",
        ],
        sortOrder: 1,
        visible: true,
      },
    ]);
  }

  const existingEducation = await db.select().from(schema.education);
  if (existingEducation.length === 0) {
    await db.insert(schema.education).values([
      {
        degree: "Master of Data Science (Professional)",
        institution: "James Cook University Brisbane",
        location: "Brisbane, Australia",
        startDate: "2023",
        endDate: "2025",
        details:
          "Focus on statistical modelling, machine learning, cloud computing, and applied capstone research.",
        sortOrder: 0,
        visible: true,
      },
      {
        degree: "Bachelor of Science",
        institution: "Daffodil International University",
        location: "Dhaka, Bangladesh",
        startDate: "2016",
        endDate: "2020",
        details:
          "Undergraduate foundation in computing, mathematics, and analytical problem solving.",
        sortOrder: 1,
        visible: true,
      },
    ]);
  }

  const skillSeed: Array<{ name: string; category: string; sortOrder: number }> = [
    { name: "Python", category: "Programming", sortOrder: 0 },
    { name: "R", category: "Programming", sortOrder: 1 },
    { name: "SQL", category: "Databases", sortOrder: 2 },
    { name: "Power BI", category: "BI & Viz", sortOrder: 3 },
    { name: "DAX", category: "BI & Viz", sortOrder: 4 },
    { name: "NLP", category: "ML/AI", sortOrder: 5 },
    { name: "Machine Learning", category: "ML/AI", sortOrder: 6 },
    { name: "Statistical Modelling", category: "ML/AI", sortOrder: 7 },
    { name: "AWS", category: "Cloud & Tools", sortOrder: 8 },
  ];

  for (const item of skillSeed) {
    const existing = await db
      .select()
      .from(schema.skills)
      .where(eq(schema.skills.name, item.name));
    if (existing.length === 0) {
      await db.insert(schema.skills).values({
        name: item.name,
        category: item.category,
        sortOrder: item.sortOrder,
        visible: true,
      });
    }
  }

  const projectSeed = [
    {
      slug: "stanbroke-power-bi-dashboards",
      title: "Stanbroke Power BI Operational Dashboards",
      summary:
        "Anonymised case study of enterprise Power BI reporting and star-schema DAX modelling built during my Data Analyst internship.",
      body: "## Problem\nOperational stakeholders needed unified visibility across production and supply chain KPIs without manual spreadsheet reconciliation.\n\n## Data & Approach\nModeled relational tables into a clean star schema, authored reusable DAX time-intelligence measures, and designed drill-through report pages with row-level clarity.\n\n## Result\nDelivered consistent weekly KPI visibility and reduced manual reporting turnaround.",
      tags: ["Power BI", "SQL"],
      tech: ["Power BI", "DAX", "Power Query", "SQL"],
      featured: true,
      status: "draft",
      sortOrder: 0,
    },
    {
      slug: "jcu-capstone-cnn-on-aws",
      title: "JCU Capstone: Computer Vision CNN Pipeline on AWS",
      summary:
        "End-to-end convolutional neural network training and inference workflow deployed on AWS for automated image classification.",
      body: "## Problem\nManual visual inspection does not scale cleanly across large image batches.\n\n## Data & Approach\nBuilt a reproducible preprocessing and CNN training pipeline in Python, evaluated precision/recall across validation splits, and packaged inference on AWS.\n\n## Result\nDemonstrated reliable automated classification with documented cloud deployment architecture.",
      tags: ["Python", "ML", "Computer Vision"],
      tech: ["Python", "PyTorch", "AWS", "Docker"],
      featured: true,
      status: "draft",
      sortOrder: 1,
    },
    {
      slug: "propel-marine-kpi-dashboard-proposal",
      title: "Propel Marine KPI Dashboard Proposal",
      summary:
        "Commercial KPI framework and Power BI architecture proposal covering fleet utilisation, maintenance cycles, and revenue metrics.",
      body: "## Problem\nMarine operations require tight alignment between asset uptime, maintenance cost, and utilisation KPIs.\n\n## Data & Approach\nDefined core operational metrics, semantic model entities, and executive dashboard wireframes tailored to decision makers.\n\n## Result\nCreated a ready-to-implement BI blueprint connecting operational logs to executive reporting.",
      tags: ["Power BI", "SQL"],
      tech: ["Power BI", "DAX", "SQL"],
      featured: true,
      status: "draft",
      sortOrder: 2,
    },
    {
      slug: "pfas-electrochemical-degradation-analysis",
      title: "PFAS Electrochemical Degradation Data Analysis",
      summary:
        "Statistical modelling and exploratory data analysis of PFAS electrochemical water-treatment experiments.",
      body: "## Problem\nQuantifying how operating parameters influence PFAS degradation efficiency across experimental runs.\n\n## Data & Approach\nPerformed data cleaning, hypothesis testing, regression modelling, and diagnostic visualisations in Python and R.\n\n## Result\nIdentified key parameter relationships and surfaced clean visual evidence for experimental optimisation.",
      tags: ["Python", "ML"],
      tech: ["Python", "R", "Statistical Modelling", "pandas"],
      featured: false,
      status: "draft",
      sortOrder: 3,
    },
  ];

  for (const proj of projectSeed) {
    await db
      .insert(schema.projects)
      .values(proj)
      .onConflictDoNothing({ target: schema.projects.slug });
  }

  await db
    .insert(schema.settings)
    .values({
      key: "site",
      value: {
        siteTitle: "Kamrul Hasan Shemul — Data Analyst",
        siteDescription:
          "Data Analyst portfolio of Kamrul Hasan Shemul in Brisbane. Power BI, Python, SQL, and machine learning case studies.",
        vercelAnalyticsEnabled: true,
      },
    })
    .onConflictDoNothing({ target: schema.settings.key });

  const counts = {
    profile: (await db.select({ value: count() }).from(schema.profile))[0]?.value ?? 0,
    experience: (await db.select({ value: count() }).from(schema.experience))[0]?.value ?? 0,
    education: (await db.select({ value: count() }).from(schema.education))[0]?.value ?? 0,
    skills: (await db.select({ value: count() }).from(schema.skills))[0]?.value ?? 0,
    certifications: (await db.select({ value: count() }).from(schema.certifications))[0]?.value ?? 0,
    resumeFiles: (await db.select({ value: count() }).from(schema.resumeFiles))[0]?.value ?? 0,
    projects: (await db.select({ value: count() }).from(schema.projects))[0]?.value ?? 0,
    posts: (await db.select({ value: count() }).from(schema.posts))[0]?.value ?? 0,
    messages: (await db.select({ value: count() }).from(schema.messages))[0]?.value ?? 0,
    settings: (await db.select({ value: count() }).from(schema.settings))[0]?.value ?? 0,
  };

  console.log("Seed complete. Row counts:", counts);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
