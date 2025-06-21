UPDATE category
SET name = $2, type = $3
WHERE id = $1
RETURNING *;
