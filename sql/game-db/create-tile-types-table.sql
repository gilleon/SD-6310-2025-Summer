CREATE TABLE tile_types (
  id SERIAL PRIMARY KEY,
  tile_name VARCHAR(50) NOT NULL,
  color VARCHAR(7) NOT NULL, -- hex color, e.g. #00FF00
  unit_capacity INT CHECK (unit_capacity >= 0)
);

INSERT INTO tile_types (tile_name, color, unit_capacity) VALUES
('Grassland', '#4CAF50', 5),
('Mountain', '#757575', 2),
('Water', '#2196F3', 0),
('Forest', '#388E3C', 4),
('Desert', '#FFEB3B', 3);