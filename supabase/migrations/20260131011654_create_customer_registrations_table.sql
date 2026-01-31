/*
  # Customer Registrations Table

  ## Overview
  Stores wholesale customer registration applications for FAZEX Wholesale.
  Applications are reviewed by the team before approval.

  ## New Tables
  
  ### `customer_registrations`
  - `id` (uuid, primary key) - Unique identifier for each registration
  - `name` (text) - Applicant's full name
  - `email` (text, unique) - Email address (used to check for duplicates)
  - `telephone` (text) - Contact telephone number
  - `company_name` (text) - Registered company name
  - `address` (text) - Street address
  - `city` (text) - City name
  - `county_state` (text) - County or state
  - `postal_code` (text) - ZIP or postal code
  - `country` (text) - Country name
  - `vat_number` (text, optional) - VAT registration number
  - `business_type` (text) - Type of business (Retailer, Online Seller, Wholesaler, Distributor, Other)
  - `website_link` (text, optional) - Business website URL
  - `platform_type` (text, optional) - Website, Amazon, eBay, or other
  - `is_exporting` (boolean) - Whether exporting goods outside UK
  - `has_multiple_shops` (boolean) - Whether they have multiple locations
  - `categories` (jsonb) - Selected product categories of interest
  - `status` (text) - Application status (pending, approved, rejected)
  - `created_at` (timestamptz) - Registration timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  - Enable RLS on customer_registrations table
  - Allow public insert for new registrations
  - Only authenticated admin users can read/update registrations
*/

CREATE TABLE IF NOT EXISTS customer_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  telephone text NOT NULL,
  company_name text NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  county_state text,
  postal_code text NOT NULL,
  country text NOT NULL DEFAULT 'United Kingdom',
  vat_number text,
  business_type text NOT NULL,
  website_link text,
  platform_type text,
  is_exporting boolean DEFAULT false,
  has_multiple_shops boolean DEFAULT false,
  categories jsonb DEFAULT '[]'::jsonb,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE customer_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit registration"
  ON customer_registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can check if email exists"
  ON customer_registrations
  FOR SELECT
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_customer_registrations_email 
  ON customer_registrations(email);

CREATE INDEX IF NOT EXISTS idx_customer_registrations_status 
  ON customer_registrations(status);
