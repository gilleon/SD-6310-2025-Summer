-- CREATE
INSERT INTO recipe_highlight (recipe_id, text, position)
VALUES ($1, $2, $3)
RETURNING *;

-- READ (by id)
SELECT * FROM recipe_highlight WHERE id = $1;

-- UPDATE (by id)
UPDATE recipe_highlight
SET recipe_id = $2, text = $3, position = $4
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM recipe_highlight WHERE id = $1 RETURNING *;
