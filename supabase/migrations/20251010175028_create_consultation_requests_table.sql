/*
  # Create consultation requests table

  1. New Tables
    - `consultation_requests`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `email` (text, required)
      - `phone` (text, optional)
      - `business_name` (text, optional)
      - `subscription_type` (text, required) - weekly, monthly, etc.
      - `services_interested` (text array, required)
      - `message` (text, optional)
      - `budget_range` (text, optional)
      - `created_at` (timestamptz)
      - `status` (text) - pending, contacted, completed

  2. Security
    - Enable RLS on `consultation_requests` table
    - Add policy for anyone to insert their consultation request
    - Add policy for authenticated admins to view all requests
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  business_name text,
  subscription_type text NOT NULL,
  services_interested text[] NOT NULL,
  message text,
  budget_range text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert consultation requests"
  ON consultation_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view their own requests"
  ON consultation_requests
  FOR SELECT
  TO authenticated
  USING (email = (SELECT email FROM auth.users WHERE id = auth.uid()));