DELETE FROM recipe_step WHERE id = $1 RETURNING *;
