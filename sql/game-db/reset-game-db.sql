DROP TABLE IF EXISTS factions;
DROP TABLE IF EXISTS units;
DROP TABLE IF EXISTS players;
DROP TABLE IF EXISTS boards;
DROP TABLE IF EXISTS games;

\i sql/game-db/create-games-table.sql
\i sql/game-db/create-boards-table.sql
\i sql/game-db/create-players-table.sql
\i sql/game-db/create-units-table.sql
\i sql/game-db/create-factions-table.sql