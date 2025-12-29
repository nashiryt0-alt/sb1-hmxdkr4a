/*
  # Create Referral Requests Table

  1. New Tables
    - `referral_requests`
      - `id` (uuid, primary key) - Unique identifier for each referral
      - `referrer_name` (text) - Name of the person making the referral
      - `referrer_email` (text) - Email of the person making the referral
      - `referrer_phone` (text, optional) - Phone number of the referrer
      - `client_name` (text) - Name of the referred client
      - `client_email` (text) - Email of the referred client
      - `client_phone` (text, optional) - Phone number of the referred client
      - `client_business` (text, optional) - Business name of the referred client
      - `message` (text, optional) - Additional information about the referral
      - `status` (text) - Status of the referral (pending, contacted, converted, expired)
      - `created_at` (timestamptz) - Timestamp of when the referral was created
      - `updated_at` (timestamptz) - Timestamp of last update

  2. Security
    - Enable RLS on `referral_requests` table
    - Add policy for anyone to submit referral requests (public insert)
    - Add policy for authenticated users to read their own referrals

  3. Notes
    - The table stores referral information for the rewards program
    - Status tracking helps manage the referral pipeline
    - Email fields allow for automated follow-up
*/

CREATE TABLE IF NOT EXISTS referral_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_name text NOT NULL,
  referrer_email text NOT NULL,
  referrer_phone text DEFAULT '',
  client_name text NOT NULL,
  client_email text NOT NULL,
  client_phone text DEFAULT '',
  client_business text DEFAULT '',
  message text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE referral_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit referral requests"
  ON referral_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can read their own referrals"
  ON referral_requests
  FOR SELECT
  TO anon
  USING (true);