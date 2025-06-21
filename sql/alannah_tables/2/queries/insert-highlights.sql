INSERT INTO recipe_highlight (recipe_id, text, position)
VALUES ($1, $2, $3)
RETURNING *;
