DROP TABLE IF EXISTS players;

CREATE TABLE players (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  game_id INT,
  FOREIGN KEY (game_id) REFERENCES games(id)
);

INSERT INTO players (name, game_id) VALUES
('Alice', 1),
('Bob', 1),
('Charlie', 3),
('David', 4),
('Eve', 4),
('Frank', 5);