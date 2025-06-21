-- CREATE
INSERT INTO week_day (name, slot)
VALUES ($1, $2)
RETURNING *;

-- READ (by id)
SELECT * FROM week_day WHERE id = $1;

-- UPDATE (by id)
UPDATE week_day
SET name = $2, slot = $3
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM week_day WHERE id = $1 RETURNING *;
