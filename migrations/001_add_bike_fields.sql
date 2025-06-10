-- Add bike-specific columns to existing gear table
ALTER TABLE gear 
ADD COLUMN bike_type VARCHAR(20) CHECK (bike_type IN ('road', 'mountain', 'hybrid', 'electric')),
ADD COLUMN brand VARCHAR(100) NOT NULL DEFAULT 'Generic',
ADD COLUMN model VARCHAR(100) NOT NULL DEFAULT 'Standard',
ADD COLUMN image_url TEXT,
ADD COLUMN price_per_week NUMERIC(8,2) NOT NULL DEFAULT 0,
ADD COLUMN price_per_month NUMERIC(8,2) NOT NULL DEFAULT 0,
ADD COLUMN available BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN features JSONB DEFAULT '[]'::jsonb,
ADD COLUMN specifications JSONB DEFAULT '{}'::jsonb,
ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Update existing data to have bike-appropriate values
UPDATE gear SET 
  bike_type = 'hybrid',
  brand = 'Generic',
  model = 'Standard',
  available = true,
  price_per_week = price_per_day * 6,
  price_per_month = price_per_day * 25,
  image_url = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop&auto=format',
  features = '["Basic bike", "Standard features"]'::jsonb,
  specifications = '{"frameSize": "Medium", "weight": "12 kg", "gears": 7, "brakes": "Standard brakes"}'::jsonb
WHERE bike_type IS NULL;

-- Remove defaults after data update to enforce proper values going forward
ALTER TABLE gear 
ALTER COLUMN bike_type SET NOT NULL,
ALTER COLUMN brand DROP DEFAULT,
ALTER COLUMN model DROP DEFAULT;

-- Add indexes for performance
CREATE INDEX idx_gear_bike_type ON gear(bike_type);
CREATE INDEX idx_gear_available ON gear(available);
CREATE INDEX idx_gear_brand ON gear(brand);
CREATE GIN INDEX idx_gear_features ON gear USING GIN(features);
CREATE GIN INDEX idx_gear_specifications ON gear USING GIN(specifications);

-- Add trigger for updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_gear_updated_at 
    BEFORE UPDATE ON gear 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();