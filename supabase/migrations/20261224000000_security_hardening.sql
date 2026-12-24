-- The profile table is publicly readable, so a phone number stored in it is
-- published to anyone holding the anon key. Nothing on the site renders it.
update public.profile set tel = null where tel is not null;

-- Writes only ever go through the service role. RLS already blocks the public
-- roles for lack of a write policy; removing the grants as well means one
-- mistaken policy cannot open a table on its own.
revoke insert, update, delete, truncate, references, trigger
  on public.work_entries, public.life_entries, public.skills, public.book_overrides,
     public.profile, public.social_links, public.nav_items, public.timeline_entries,
     public.projects, public.hackathons, public.certificates, public.posts
  from anon, authenticated;

-- A trigger function without a fixed search_path resolves names through the
-- caller's, which Supabase's own linter flags.
alter function public.touch_updated_at() set search_path = '';
