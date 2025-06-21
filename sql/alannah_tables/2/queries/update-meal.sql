UPDATE meal
SET name = $2, slot = $3
WHERE id = $1
RETURNING *;
