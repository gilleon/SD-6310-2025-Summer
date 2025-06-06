DROP TABLE IF EXISTS units;

CREATE TABLE units (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  player_id INT,
  position_x INT,
  position_y INT,
  FOREIGN KEY (player_id) REFERENCES players(id)
);

INSERT INTO units (name, player_id, position_x, position_y) VALUES
('Elite Guards', 1, 0, 0),
('Veteran Soldiers', 1, 4, 6),
('Special Forces', 2, 4, 5),
('Rangers', 2, 1, 8),
('Hover Tank', 4, 3, 7);