UPDATE recipe_ingredient
SET qty = $3, unit_id = $4
WHERE recipe_id = $1 AND name = $2
RETURNING *;
