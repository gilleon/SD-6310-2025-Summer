CREATE TABLE games (
  id SERIAL PRIMARY KEY,
  title VARCHAR(100),
  description TEXT
);

INSERT INTO games (title, description) VALUES
('Alpha Game', 'An exciting strategy game set in a futuristic world.'),
('Beta Game', 'A thrilling adventure game with multiple quests.'),
('Gamma Game', 'A fast-paced action game with intense battles.'),
('Delta Game', 'A complex simulation game with deep mechanics.'),
('Epsilon Game', 'A casual game with simple rules and fun gameplay.');