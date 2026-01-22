/*
  # Vehicle Profit Tracker Schema

  1. New Tables
    - `vehicles`
      - `id` (uuid, primary key)
      - `marque` (text) - Vehicle brand
      - `modele` (text) - Vehicle model
      - `annee` (integer) - Year
      - `cv_fiscaux` (integer) - Fiscal horsepower for registration calculation
      - `prix_achat` (numeric) - Purchase price
      - `prix_vente` (numeric) - Sale price
      - `prix_carte_grise` (numeric) - Registration cost
      - `statut` (text) - Status: 'en_stock', 'vendu', 'en_preparation'
      - `user_id` (uuid) - Owner reference
      - `created_at` (timestamptz)
      - `sold_at` (timestamptz) - Date of sale
    
    - `vehicle_repairs`
      - `id` (uuid, primary key)
      - `vehicle_id` (uuid, foreign key)
      - `element_name` (text) - Name of the element (e.g., 'Pare-choc avant', 'Portière gauche')
      - `repair_type` (text) - Type: 'repaint' (80€) or 'repair' (100€)
      - `cost` (numeric) - Repair cost
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage their own data
*/

CREATE TABLE IF NOT EXISTS vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  marque text NOT NULL,
  modele text NOT NULL,
  annee integer NOT NULL,
  cv_fiscaux integer NOT NULL,
  prix_achat numeric NOT NULL,
  prix_vente numeric NOT NULL,
  prix_carte_grise numeric NOT NULL DEFAULT 0,
  statut text NOT NULL DEFAULT 'en_stock',
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  sold_at timestamptz
);

CREATE TABLE IF NOT EXISTS vehicle_repairs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id uuid REFERENCES vehicles(id) ON DELETE CASCADE NOT NULL,
  element_name text NOT NULL,
  repair_type text NOT NULL CHECK (repair_type IN ('repaint', 'repair')),
  cost numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_repairs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own vehicles"
  ON vehicles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own vehicles"
  ON vehicles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vehicles"
  ON vehicles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own vehicles"
  ON vehicles FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view repairs for own vehicles"
  ON vehicle_repairs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vehicles
      WHERE vehicles.id = vehicle_repairs.vehicle_id
      AND vehicles.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert repairs for own vehicles"
  ON vehicle_repairs FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM vehicles
      WHERE vehicles.id = vehicle_repairs.vehicle_id
      AND vehicles.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update repairs for own vehicles"
  ON vehicle_repairs FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vehicles
      WHERE vehicles.id = vehicle_repairs.vehicle_id
      AND vehicles.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM vehicles
      WHERE vehicles.id = vehicle_repairs.vehicle_id
      AND vehicles.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete repairs for own vehicles"
  ON vehicle_repairs FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vehicles
      WHERE vehicles.id = vehicle_repairs.vehicle_id
      AND vehicles.user_id = auth.uid()
    )
  );

CREATE INDEX IF NOT EXISTS idx_vehicles_user_id ON vehicles(user_id);
CREATE INDEX IF NOT EXISTS idx_vehicle_repairs_vehicle_id ON vehicle_repairs(vehicle_id);