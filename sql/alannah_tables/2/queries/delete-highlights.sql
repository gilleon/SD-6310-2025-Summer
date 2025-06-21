DELETE FROM recipe_highlight WHERE id = $1 RETURNING *;
