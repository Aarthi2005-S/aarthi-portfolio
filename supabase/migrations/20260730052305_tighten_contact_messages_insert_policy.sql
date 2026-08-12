/*
# Tighten contact_messages INSERT policy

1. Security changes
- Drop the overly permissive `anon_insert_contact_messages` policy whose `WITH CHECK (true)` allowed unrestricted inserts.
- Replace it with `anon_insert_contact_messages_strict` that validates the submitted fields:
  - `name` is non-empty and within a reasonable length (<= 120 chars)
  - `email` is non-empty, within length, and matches a basic email pattern
  - `subject` is non-empty and within length (<= 200 chars)
  - `message` is non-empty and within length (<= 5000 chars)
- This restricts anon/authenticated inserts to well-formed contact messages only, so RLS is no longer bypassed by arbitrary rows.
2. Notes
- This is a single-tenant public contact form (no sign-in), so the role stays `anon, authenticated`.
- SELECT policy is unchanged.
*/

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;

CREATE POLICY "anon_insert_contact_messages_strict"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  name IS NOT NULL
  AND length(btrim(name)) BETWEEN 1 AND 120
  AND email IS NOT NULL
  AND length(email) BETWEEN 3 AND 254
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND subject IS NOT NULL
  AND length(btrim(subject)) BETWEEN 1 AND 200
  AND message IS NOT NULL
  AND length(btrim(message)) BETWEEN 1 AND 5000
);
