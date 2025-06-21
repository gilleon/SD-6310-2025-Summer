-- CREATE
INSERT INTO meal (name, slot)
VALUES ($1, $2)
RETURNING *;

-- READ (by id)
SELECT * FROM meal WHERE id = $1;

-- UPDATE (by id)
UPDATE meal
SET name = $2, slot = $3
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM meal WHERE id = $1 RETURNING *;
