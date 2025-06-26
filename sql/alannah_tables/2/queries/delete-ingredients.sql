DELETE FROM recipe_ingredient WHERE recipe_id = $1 AND name = $2 RETURNING *;
