-- CREATE
INSERT INTO recipe_ingredient (recipe_id, name, qty, unit_id)
VALUES ($1, $2, $3, $4)
RETURNING *;

-- READ (by PK)
SELECT * FROM recipe_ingredient WHERE recipe_id = $1 AND name = $2;

-- UPDATE (by PK)
UPDATE recipe_ingredient
SET qty = $3, unit_id = $4
WHERE recipe_id = $1 AND name = $2
RETURNING *;

-- DELETE (by PK)
DELETE FROM recipe_ingredient WHERE recipe_id = $1 AND name = $2 RETURNING *;
