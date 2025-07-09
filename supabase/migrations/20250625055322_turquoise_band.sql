/*
  # Create vendor applications table

  1. New Tables
    - `vendor_applications`
      - `id` (uuid, primary key)
      - `name` (text)
      - `service_type` (text)
      - `city_zone` (text)
      - `phone_number` (text)
      - `email_address` (text)
      - `experience` (text)
      - `live_availability` (boolean)
      - `aadhaar_url` (text, optional)
      - `gst_certificate_url` (text, optional)
      - `status` (text, default 'pending')
      - `admin_notes` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Storage
    - Create bucket for vendor documents
    - Set up RLS policies for file access

  3. Security
    - Enable RLS on `vendor_applications` table
    - Add policies for public insert and admin access
*/

-- Create vendor applications table
CREATE TABLE IF NOT EXISTS vendor_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  service_type text NOT NULL,
  city_zone text NOT NULL,
  phone_number text NOT NULL,
  email_address text NOT NULL,
  experience text,
  live_availability boolean DEFAULT false,
  aadhaar_url text,
  gst_certificate_url text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  admin_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE vendor_applications ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can insert vendor applications"
  ON vendor_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all vendor applications"
  ON vendor_applications
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can update vendor applications"
  ON vendor_applications
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create storage bucket for vendor documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('vendor-documents', 'vendor-documents', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies
CREATE POLICY "Anyone can upload vendor documents"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'vendor-documents');

CREATE POLICY "Anyone can view vendor documents"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'vendor-documents');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
CREATE TRIGGER update_vendor_applications_updated_at
  BEFORE UPDATE ON vendor_applications
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();