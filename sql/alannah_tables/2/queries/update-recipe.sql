UPDATE recipe
SET name = $2, photo_id = $3, cat_id = $4
WHERE id = $1
RETURNING *;
