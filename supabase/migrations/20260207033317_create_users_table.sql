/*
  # Create users table for CRUD application

  1. New Tables
    - `users`
      - `id` (uuid, primary key, auto-generated)
      - `first_name` (text, required) - User's first name
      - `last_name` (text, required) - User's last name
      - `phone_number` (text, required) - User's phone number
      - `email` (text, required, unique) - User's email address
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record last update timestamp

  2. Security
    - Enable RLS on `users` table
    - Add policy for public read access (anyone can view users)
    - Add policy for public insert access (anyone can create users)
    - Add policy for public update access (anyone can update users)
    - Add policy for public delete access (anyone can delete users)

  Note: Public access is enabled for this demo application. In production,
  you would restrict these policies based on authentication.
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  phone_number text NOT NULL,
  email text NOT NULL UNIQUE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view users"
  ON users
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create users"
  ON users
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update users"
  ON users
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete users"
  ON users
  FOR DELETE
  USING (true);