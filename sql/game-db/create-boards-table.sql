CREATE TABLE boards (
  id SERIAL PRIMARY KEY,
  game_id INT,
  size_x INT,
  size_y INT,
  FOREIGN KEY (game_id) REFERENCES games(id)
);

INSERT INTO boards (game_id, size_x, size_y) VALUES
(1, 10, 10),
(2, 12, 12),
(3, 8, 8),
(4, 25, 25),
(5, 10, 15);