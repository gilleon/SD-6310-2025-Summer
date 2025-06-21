-- CREATE
INSERT INTO category (name, type)
VALUES ($1, $2)
RETURNING *;

-- READ (by id)
SELECT * FROM category WHERE id = $1;

-- UPDATE (by id)
UPDATE category
SET name = $2, type = $3
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM category WHERE id = $1 RETURNING *;
