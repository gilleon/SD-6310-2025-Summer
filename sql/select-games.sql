SELECT
  games.name AS game_name,
  boards.name AS board_name,
  players.name AS player_name,
  units.name AS unit_name,
  units.position_x,
  units.position_y
FROM games
LEFT JOIN boards ON games.id = boards.game_id
LEFT JOIN players ON games.id = players.game_id
INNER JOIN units ON players.id = units.player_id