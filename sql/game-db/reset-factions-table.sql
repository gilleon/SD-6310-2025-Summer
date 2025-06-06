DROP TABLE IF EXISTS factions;

CREATE TABLE factions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT
);

INSERT INTO factions (name, description) VALUES
('Neutral', 'No allegiance to any side.'),
('Red', 'The Red Faction, known for strength.'),
('Blue', 'The Blue Faction, masters of strategy.'),
('Green', 'The Green Faction, defenders of nature.'),
('Yellow', 'The Yellow Faction, seekers of knowledge.'),
('Black', 'The Black Faction, shrouded in mystery.');