UPDATE recipe_highlight
SET text = $2, position = $3
WHERE id = $1
RETURNING *;
