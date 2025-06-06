DROP TABLE IF EXISTS boards;

CREATE TABLE boards (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  game_id INT,
  grid_size INT,
  FOREIGN KEY (game_id) REFERENCES games(id)
);

INSERT INTO boards (name, game_id, grid_size) VALUES
('Board Alpha', 1, 10),
('Board Beta', 2, 10),
('Board Gamma', 3, 10),
('Board Delta', 4, 25),
('Board Epsilon', 5, 10);