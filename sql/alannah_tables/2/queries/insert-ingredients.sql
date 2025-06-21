INSERT INTO recipe_ingredient (recipe_id, name, qty, unit_id)
VALUES ($1, $2, $3, $4)
RETURNING *;
