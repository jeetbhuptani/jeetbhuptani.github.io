/**
 * Rejects browser requests sent from another site.
 *
 * Supabase's cookies are SameSite=Lax, which already stops most cross-site
 * writes; this covers sibling subdomains and any future cookie change. Browsers
 * always send Origin on POST and DELETE, so a missing one is refused too.
 */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
