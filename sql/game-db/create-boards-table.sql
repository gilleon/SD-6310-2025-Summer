CREATE TABLE boards (
  id SERIAL PRIMARY KEY,
  game_id INT,
  size_x INT CHECK (size_x >= 5 AND size_x <= 50),
  size_y INT CHECK (size_y >= 5 AND size_y <= 50),
  FOREIGN KEY (game_id) REFERENCES games(id)
);

INSERT INTO boards (game_id, size_x, size_y) VALUES
(1, 10, 10),
(2, 12, 12),
(3, 8, 8),
(4, 25, 25),
(5, 10, 15);