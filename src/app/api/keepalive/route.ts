import { NextResponse, type NextRequest } from "next/server";

import { getPublicClient } from "@/lib/supabase/server";

/**
 * Keeps the Supabase project awake.
 *
 * The free tier pauses a project after 7 consecutive days with no database
 * activity, and an un-pausing project fails reads — which would drop the whole
 * site back to seed content until someone noticed. A single cheap query a day
 * resets that timer. Wired to Vercel Cron in vercel.json.
 *
 * The content adapter already falls back to seed data on failure, so this is
 * belt-and-braces rather than the only defence.
 */

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  // Vercel Cron sends this header automatically once CRON_SECRET is set. Without
  // it the route stays open: it only runs one cheap count, and refusing would
  // silently stop the keepalive and let the database pause.
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = getPublicClient();
  if (!supabase) {
    return NextResponse.json({ ok: true, skipped: "supabase not configured" });
  }

  // head:true sends no rows back — the point is only to touch the database.
  const { error } = await supabase
    .from("skills")
    .select("id", { count: "exact", head: true });

  if (error) {
    // The detail goes to the logs; this endpoint is public.
    console.error("keepalive failed:", error.message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
