/*
  # Create one-time purchase requests table

  1. New Tables
    - `one_time_purchase_requests`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `email` (text, required)
      - `phone` (text, optional)
      - `business_name` (text, optional)
      - `product_type` (text, required) - graphics pack, video editing, etc.
      - `project_description` (text, required)
      - `timeline` (text, optional)
      - `budget_range` (text, optional)
      - `created_at` (timestamptz)
      - `status` (text) - pending, contacted, completed

  2. Security
    - Enable RLS on `one_time_purchase_requests` table
    - Add policy for anyone to insert their purchase request
    - Add policy for authenticated admins to view all requests
*/

CREATE TABLE IF NOT EXISTS one_time_purchase_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  business_name text,
  product_type text NOT NULL,
  project_description text NOT NULL,
  timeline text,
  budget_range text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE one_time_purchase_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert one-time purchase requests"
  ON one_time_purchase_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view their own purchase requests"
  ON one_time_purchase_requests
  FOR SELECT
  TO authenticated
  USING (email = (SELECT email FROM auth.users WHERE id = auth.uid()));