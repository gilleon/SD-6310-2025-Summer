-- CREATE
INSERT INTO recipe (name, photo_id, cat_id)
VALUES ($1, $2, $3)
RETURNING *;

-- READ (by id)
SELECT * FROM recipe WHERE id = $1;

-- UPDATE (by id)
UPDATE recipe
SET name = $2, photo_id = $3, cat_id = $4
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM recipe WHERE id = $1 RETURNING *;
