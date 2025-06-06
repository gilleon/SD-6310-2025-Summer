CREATE TABLE tiles (
  id SERIAL PRIMARY KEY,
  board_id INT NOT NULL,
  tile_type_id INT NOT NULL,
  x INT NOT NULL,
  y INT NOT NULL,
  FOREIGN KEY (board_id) REFERENCES boards(id),
  FOREIGN KEY (tile_type_id) REFERENCES tile_types(id)
);

INSERT INTO tiles (board_id, tile_type_id, x, y)
SELECT
  b.id AS board_id,
  (FLOOR(RANDOM() * 5) + 1)::INT AS tile_type_id,
  x,
  y
FROM boards b,
     generate_series(0, b.size_x - 1) AS x,
     generate_series(0, b.size_y - 1) AS y;