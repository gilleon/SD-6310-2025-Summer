DROP TABLE IF EXISTS locations;

CREATE TABLE locations (
  id SERIAL PRIMARY KEY,
  board_id INT NOT NULL,
  tile_x INT NOT NULL,
  tile_y INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  faction_id INT,
  favorite BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (board_id) REFERENCES boards(id),
  FOREIGN KEY (faction_id) REFERENCES factions(id)
);

INSERT INTO locations (board_id, tile_x, tile_y, name, description, faction_id) VALUES
(1, 0, 0, 'Central Plaza', 'The bustling heart of the board, where all factions meet.', 1),
(1, 2, 3, 'Red Keep', 'A fortified stronghold controlled by the Red Faction.', 2),
(1, 5, 5, 'Blue Outpost', 'A remote outpost on the edge of the board.', 3),
(2, 1, 1, 'Forest Glade', 'A peaceful clearing surrounded by dense forest.', 4),
(2, 4, 2, 'Mountain Pass', 'A narrow pass through treacherous mountains.', 1),
(3, 7, 7, 'Ancient Ruins', 'Crumbling ruins from a forgotten civilization.', 5),
(4, 10, 10, 'Crystal Lake', 'A shimmering lake said to have magical properties.', 3),
(5, 3, 8, 'Shadow Valley', 'A dark valley where few dare to travel.', 6);