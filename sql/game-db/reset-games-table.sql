DROP TABLE IF EXISTS games;

CREATE TABLE games (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100)
);

INSERT INTO games (name) VALUES
('Alpha Game'),
('Beta Game'),
('Gamma Game'),
('Delta Game'),
('Epsilon Game');