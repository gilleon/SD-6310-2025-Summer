-- CREATE
INSERT INTO week (name)
VALUES ($1)
RETURNING *;

-- READ (by id)
SELECT * FROM week WHERE id = $1;

-- UPDATE (by id)
UPDATE week
SET name = $2
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM week WHERE id = $1 RETURNING *;
