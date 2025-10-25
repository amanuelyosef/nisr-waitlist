/*
  # Create waitlist table

  1. New Tables
    - `waitlist`
      - `id` (uuid, primary key) - Unique identifier for each waitlist entry
      - `email` (text, unique, not null) - Email address of the subscriber
      - `created_at` (timestamptz) - Timestamp when the email was added
      - `notified` (boolean) - Track if the user has been notified about launch
  
  2. Security
    - Enable RLS on `waitlist` table
    - Add policy for public insert (anyone can join waitlist)
    - No select/update/delete policies needed (admin only operations)
  
  3. Notes
    - Email addresses must be unique to prevent duplicate signups
    - Default notified to false
    - Public can only insert, not view other emails
*/

CREATE TABLE IF NOT EXISTS waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  notified boolean DEFAULT false
);

ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can join waitlist"
  ON waitlist
  FOR INSERT
  TO anon
  WITH CHECK (true);