-- CREATE
INSERT INTO photo (name, location)
VALUES ($1, $2)
RETURNING *;

-- READ (by id)
SELECT * FROM photo WHERE id = $1;

-- UPDATE (by id)
UPDATE photo
SET name = $2, location = $3
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM photo WHERE id = $1 RETURNING *;
