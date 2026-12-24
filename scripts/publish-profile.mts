/**
 * Applies the reviewed work content to a database that already has rows.
 *
 *   pnpm publish:profile            # prints what would change, writes nothing
 *   pnpm publish:profile --apply    # writes, after saving the old rows locally
 *
 * `pnpm seed --force` deletes a whole table first, which would discard rows and
 * ordering edited from /admin. This updates matching rows in place, adds the
 * missing ones, and never deletes.
 */
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";

import { RESUME_PROJECTS, RESUME_TIMELINE } from "../src/lib/content/from-resume.ts";
import { SEED_SKILLS, SEED_WORK } from "../src/lib/content/seed.ts";

const apply = process.argv.includes("--apply");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY. Run via `pnpm publish:profile`.");
  process.exit(1);
}
const supabase = createClient(new URL(url).origin, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

type Row = Record<string, unknown>;

/** Titles that changed, so a renamed thread updates its row instead of adding one. */
const PREVIOUS_TITLES: Record<string, string[]> = {
  "Auto Dialing System": ["Predictive dialer, end to end"],
  "Caller-number lifecycle": ["Phone-number rotation and deliverability"],
};

const backup: Record<string, Row[]> = {};
const writes: (() => PromiseLike<{ error: { message: string } | null }>)[] = [];

async function plan(
  table: string,
  desired: Row[],
  matches: (row: Row, want: Row) => boolean,
  fields: string[],
  insertMissing: boolean
) {
  const { data, error } = await supabase.from(table).select("*");
  if (error) throw new Error(`${table}: ${error.message}`);
  const rows = data as Row[];
  backup[table] = rows;
  console.log(`\n${table}`);

  for (const want of desired) {
    const name = String(want.title ?? want.name ?? want.role);
    const row = rows.find((r) => matches(r, want));
    if (!row) {
      if (!insertMissing) continue;
      const { id, ...values } = want;
      console.log(`  + ${name}`);
      writes.push(() => supabase.from(table).insert(values));
      continue;
    }
    const patch: Row = {};
    for (const f of fields) {
      if (JSON.stringify(row[f]) === JSON.stringify(want[f])) continue;
      patch[f] = want[f];
      console.log(`  ~ ${name} · ${f}\n      - ${JSON.stringify(row[f])}\n      + ${JSON.stringify(want[f])}`);
    }
    if (Object.keys(patch).length) {
      writes.push(() => supabase.from(table).update(patch).eq("id", row.id));
    }
  }
}

await plan(
  "work_entries",
  SEED_WORK,
  (r, w) => r.title === w.title || (PREVIOUS_TITLES[String(w.title)] ?? []).includes(String(r.title)),
  ["title", "period_end", "summary", "highlights", "metrics", "tech"],
  true
);
await plan("skills", SEED_SKILLS, (r, w) => r.name === w.name && r.category === w.category, ["weight"], true);
await plan(
  "timeline_entries",
  RESUME_TIMELINE.filter((t) => t.kind === "work"),
  (r, w) => r.kind === w.kind && r.org === w.org && r.role === w.role,
  ["description"],
  false
);
await plan(
  "projects",
  RESUME_PROJECTS.filter((p) => p.kind === "showcase"),
  (r, w) => r.kind === w.kind && r.title === w.title,
  ["description"],
  false
);

if (!writes.length) {
  console.log("\nNothing to change.");
} else if (!apply) {
  console.log(`\n${writes.length} writes planned, none made. Re-run with --apply to publish.`);
} else {
  const file = `profile-backup-${Date.now()}.local.json`;
  fs.writeFileSync(file, JSON.stringify(backup, null, 2));
  console.log(`\nPrevious rows saved to ${file}`);
  for (const write of writes) {
    const { error } = await write();
    if (error) throw new Error(error.message);
  }
  console.log(`${writes.length} writes applied. Pages refresh within an hour, or on the next deploy.`);
}
