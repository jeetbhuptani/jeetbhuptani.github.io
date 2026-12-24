/**
 * Committed fallback content, used whenever Supabase is not configured.
 *
 * This is a real, complete dataset — not placeholder text — so the site is
 * fully presentable before the DB exists and stays presentable if Supabase is
 * ever paused or unreachable. Once /admin is live, Supabase becomes the source
 * of truth and these rows are only a safety net.
 *
 * The work entries are distilled from daily notes (Jun–Dec 2026) and
 * deliberately sanitised: no client or vendor names, no ticket ids, no internal
 * service names, no incidents, nothing unreleased, and no business volumes or
 * results. Those figures belong to the employer; engineering measurements stay.
 */
import type { BookOverride, LifeEntry, Skill, WorkEntry } from "./types";

export const SEED_WORK: WorkEntry[] = [
  {
    id: "seed-dialer",
    title: "Auto Dialing System",
    track: "Integrations",
    period_start: "2026-06",
    period_end: null,
    summary: "Owned the human-calling dialer integration, from campaign setup to the agent's screen.",
    highlights: [
      "Campaigns, bulk lead import, agent provisioning, the calling screen, post-call reconciliation.",
      "Automatic and predictive pacing chosen per campaign, and split tests that still run as one campaign.",
      "Shared queues ordered so a customer reaches the agent who already knows them first.",
    ],
    metrics: [],
    tech: ["Spring Boot", "Call-Events", "Webhooks"],
    sort_order: 10,
    published: true,
  },
  {
    id: "seed-voice",
    title: "AI voice calling pipeline",
    track: "AI",
    period_start: "2026-06",
    period_end: null,
    summary: "Shipped across the speech → LLM → speech path the AI callers run on.",
    highlights: [
      "Call orchestration and retries, recording, transcription, disposition mapping.",
      "Amounts spoken naturally in 19 Indian languages, after finding a number library that silently fell back to English.",
      "Replaced word tables with compact ICU spell-out rules, short enough for a native speaker to review.",
    ],
    metrics: ["19 Indian languages", "46 rules in place of 419 table entries (Telugu)"],
    tech: ["Voice AI", "LLMs", "Real-time speech", "ICU4J", "Java", "Spring Boot"],
    sort_order: 20,
    published: true,
  },
  {
    id: "seed-numbers",
    title: "Caller-number lifecycle",
    track: "Integrations",
    period_start: "2026-07",
    period_end: null,
    summary: "Automated the lifecycle that keeps outbound caller numbers healthy.",
    highlights: [
      "Health checks, provider sync, replacement and scheduled rotation.",
      "A number the provider rejects is dropped and the call retried on another one.",
      "Tested against a real provider account, which showed that a success reply can still carry a partial failure.",
    ],
    metrics: [],
    tech: ["Java", "Spring Boot", "Schedulers", "Redis", "Telephony"],
    sort_order: 30,
    published: true,
  },
  {
    id: "seed-config",
    title: "Per-client configuration without a deploy",
    track: "Backend",
    period_start: "2026-05",
    period_end: null,
    summary: "Moved per-client behaviour out of releases and into validated runtime settings.",
    highlights: [
      "Existing call sites routed through a single configuration seam.",
      "An allow-listed catalog gives each setting a type, a range and a format, checked before it is saved.",
      "Built the catalog from what the code actually reads: a setting nothing reads is not a setting.",
    ],
    metrics: [],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Liquibase", "Multi-tenancy"],
    sort_order: 40,
    published: true,
  },
  {
    id: "seed-query-cost",
    title: "Query cost, measured rather than guessed",
    track: "Backend",
    period_start: "2026-09",
    period_end: null,
    summary: "Made search, paging and dashboards cheaper by benchmarking each change before keeping it.",
    highlights: [
      "Trigram and composite indexes for search and deep paging in PostgreSQL.",
      "Dashboard queries rewritten to prune partitions, and kept only when results matched and cost fell.",
      "Turned an index down when it would have cost more than it saved.",
    ],
    metrics: ["102 ms → 2 ms phone search, on a 1M-row benchmark"],
    tech: ["PostgreSQL", "ClickHouse", "SQL", "Liquibase", "Python"],
    sort_order: 50,
    published: true,
  },
  {
    id: "seed-frontend",
    title: "Replacing a legacy frontend in place",
    track: "Frontend",
    period_start: "2026-10",
    period_end: "2026-12",
    summary: "Moved an operations console to a new React app page by page, with no big-bang switch.",
    highlights: [
      "The old app held the live call connection, so it stayed mounted in one persistent frame while pages moved out around it.",
      "Split a 194-file branch into stacked merge requests, each one green on its own.",
      "Browser end-to-end tests caught integration bugs that hundreds of unit tests had missed.",
    ],
    metrics: ["194-file branch split into stacked reviews"],
    tech: ["React", "TypeScript", "Vite", "Playwright", "Vitest", "Spring Boot"],
    sort_order: 55,
    published: true,
  },
  {
    id: "seed-observability",
    title: "Collections analytics and alerting",
    track: "Data & Observability",
    period_start: "2026-07",
    period_end: null,
    summary: "Dashboards the team runs its day on, and alerts people can trust.",
    highlights: [
      "Redesigned alert rules one at a time, replaying each against history before it went live.",
      "Runbooks and dashboard panels written alongside the rules, and versioned in git.",
      "Compared each series with its own past instead of one fixed threshold for everything.",
    ],
    metrics: [],
    tech: ["ClickHouse", "Grafana", "SQL", "Prometheus", "Dashboards-as-code"],
    sort_order: 60,
    published: true,
  },
  {
    id: "seed-jobs",
    title: "Scheduled work, correct under concurrency",
    track: "Backend",
    period_start: "2026-06",
    period_end: null,
    summary: "Made background jobs safe to retry, and safe to run on more than one host.",
    highlights: [
      "Long jobs hold a lease they renew as they run, so a second host cannot pick up the same work.",
      "After an upstream rate limit, retries pause and then spread out at random instead of all returning in the same minute.",
      "Prioritisation made deterministic: newest record wins, with no mutable column for two jobs to race on.",
    ],
    metrics: [],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Concurrency", "Schedulers"],
    sort_order: 70,
    published: true,
  },
  {
    id: "seed-craft",
    title: "Review discipline as a system",
    track: "Craft",
    period_start: "2026-08",
    period_end: "2026-09",
    summary: "Turned past merge-request feedback into a pre-push checklist.",
    highlights: [
      "123 reviewer comments across 154 MRs distilled into 64 cited rules.",
      "Every rule quotes the original comment, so it can be argued with rather than obeyed.",
      "The finding behind it: fixing the flagged line instead of the pattern was buying a second review round.",
    ],
    metrics: ["154 MRs analysed", "123 review comments", "64 rules distilled"],
    tech: ["Code review", "Static analysis", "Technical writing"],
    sort_order: 80,
    published: true,
  },
];

export const SEED_SKILLS: Skill[] = [
  // Languages
  { id: "s1", name: "Java", category: "Languages", weight: 3, sort_order: 10 },
  { id: "s2", name: "TypeScript", category: "Languages", weight: 3, sort_order: 20 },
  { id: "s3", name: "Python", category: "Languages", weight: 2, sort_order: 30 },
  { id: "s4", name: "SQL", category: "Languages", weight: 3, sort_order: 40 },
  { id: "s5", name: "C++", category: "Languages", weight: 1, sort_order: 50 },
  { id: "s6", name: "C#", category: "Languages", weight: 1, sort_order: 60 },
  // Backend
  { id: "s10", name: "Spring Boot", category: "Backend", weight: 3, sort_order: 10 },
  { id: "s11", name: "JPA / Hibernate", category: "Backend", weight: 3, sort_order: 20 },
  { id: "s12", name: "REST & API design", category: "Backend", weight: 3, sort_order: 30 },
  { id: "s13", name: "Microservices", category: "Backend", weight: 2, sort_order: 40 },
  { id: "s14", name: "Multi-tenancy", category: "Backend", weight: 3, sort_order: 50 },
  { id: "s15", name: "Concurrency", category: "Backend", weight: 2, sort_order: 60 },
  { id: "s16", name: "Node / Express", category: "Backend", weight: 2, sort_order: 70 },
  // Data
  { id: "s20", name: "PostgreSQL", category: "Data", weight: 3, sort_order: 10 },
  { id: "s21", name: "ClickHouse", category: "Data", weight: 3, sort_order: 20 },
  { id: "s22", name: "MongoDB", category: "Data", weight: 2, sort_order: 30 },
  { id: "s23", name: "Redis", category: "Data", weight: 2, sort_order: 40 },
  { id: "s24", name: "Partitioning & query cost", category: "Data", weight: 3, sort_order: 50 },
  { id: "s25", name: "Liquibase", category: "Data", weight: 2, sort_order: 60 },
  // Cloud & Infra
  { id: "s30", name: "AWS", category: "Cloud & Infra", weight: 2, sort_order: 10 },
  { id: "s31", name: "GCP", category: "Cloud & Infra", weight: 2, sort_order: 20 },
  { id: "s32", name: "Docker", category: "Cloud & Infra", weight: 2, sort_order: 30 },
  { id: "s33", name: "Grafana", category: "Cloud & Infra", weight: 3, sort_order: 40 },
  { id: "s34", name: "Prometheus", category: "Cloud & Infra", weight: 2, sort_order: 50 },
  { id: "s35", name: "Sentry", category: "Cloud & Infra", weight: 2, sort_order: 60 },
  { id: "s36", name: "GitLab CI", category: "Cloud & Infra", weight: 2, sort_order: 70 },
  // AI
  { id: "s40", name: "LLM app design", category: "AI", weight: 3, sort_order: 10 },
  { id: "s41", name: "Agentic systems", category: "AI", weight: 3, sort_order: 20 },
  { id: "s42", name: "Voice AI", category: "AI", weight: 2, sort_order: 30 },
  { id: "s43", name: "Claude Code", category: "AI", weight: 3, sort_order: 40 },
  { id: "s44", name: "LLM evaluation", category: "AI", weight: 2, sort_order: 50 },
  // Frontend
  { id: "s50", name: "React", category: "Frontend", weight: 3, sort_order: 10 },
  { id: "s51", name: "Next.js", category: "Frontend", weight: 3, sort_order: 20 },
  { id: "s52", name: "Tailwind CSS", category: "Frontend", weight: 3, sort_order: 30 },
  { id: "s53", name: "Flutter", category: "Frontend", weight: 1, sort_order: 40 },
  { id: "s54", name: "Playwright", category: "Frontend", weight: 2, sort_order: 50 },
  { id: "s55", name: "Vitest", category: "Frontend", weight: 2, sort_order: 60 },
];

/** Order the /work and /skills pages render categories in. Anything not listed
 *  falls to the end, alphabetically — so a new category added from /admin still
 *  appears without a code change. */
export const TRACK_ORDER = ["Integrations", "AI", "Backend", "Frontend", "Data & Observability", "Craft"];

/**
 * The three numbers at the top of /work. Engineering measurements only: money,
 * recovery rates and call volumes are the employer's to publish.
 *
 * Deliberately not a database table: these change once or twice a year, and
 * adding a twelfth collection (plus a migration) to hold three strings would
 * cost more than it saves. If they start changing per quarter, promote them.
 */
export const SEED_IMPACT = [
  { value: "19", label: "Indian languages the AI callers speak amounts in" },
  { value: "102 → 2 ms", label: "phone search, on a 1M-row benchmark" },
  { value: "64", label: "review rules distilled from past feedback" },
];
export const SKILL_CATEGORY_ORDER = [
  "Languages",
  "Backend",
  "Data",
  "Cloud & Infra",
  "AI",
  "Frontend",
];

/** Empty by design — the /life page renders its own invitation state until
 *  entries are added from /admin with real photos. */
export const SEED_LIFE: LifeEntry[] = [];

/** Empty by design — Hardcover currently returns rating: null for every book,
 *  so ratings only appear once they are set here or in Supabase. */
export const SEED_BOOK_OVERRIDES: BookOverride[] = [];
