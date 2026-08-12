/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key)
  - `name` (text, not null) - sender's name
  - `email` (text, not null) - sender's email
  - `subject` (text, not null) - message subject
  - `message` (text, not null) - message body
  - `read` (boolean, default false) - whether Aarthi has read it
  - `created_at` (timestamptz, default now()) - submission timestamp
2. Security
- Enable RLS on `contact_messages`.
- Allow anon + authenticated INSERT so the public contact form can submit without sign-in.
- Allow anon + authenticated SELECT so the owner can later view messages (single-tenant public data).
- No update/delete needed from the client.
3. Notes
- This is a public contact form with no sign-in screen, so policies are scoped to `anon, authenticated`.
- Only INSERT is exposed from the frontend; SELECT is allowed for future admin viewing.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_contact_messages" ON contact_messages;
CREATE POLICY "anon_select_contact_messages"
ON contact_messages FOR SELECT
TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
ON contact_messages (created_at DESC);
