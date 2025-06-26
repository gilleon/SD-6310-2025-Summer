INSERT INTO recipe (name, photo_id, cat_id)
VALUES ($1, $2, $3)
RETURNING *;
