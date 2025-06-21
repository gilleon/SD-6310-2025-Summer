-- CREATE
INSERT INTO unit (name, is_liquid)
VALUES ($1, $2)
RETURNING *;

-- READ (by id)
SELECT * FROM unit WHERE id = $1;

-- UPDATE (by id)
UPDATE unit
SET name = $2, is_liquid = $3
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM unit WHERE id = $1 RETURNING *;
