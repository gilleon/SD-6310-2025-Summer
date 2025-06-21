-- CREATE
INSERT INTO nutrition (recipe_id, calories, carbs, fats, proteins)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- READ (by id)
SELECT * FROM nutrition WHERE id = $1;

-- UPDATE (by id)
UPDATE nutrition
SET recipe_id = $2, calories = $3, carbs = $4, fats = $5, proteins = $6
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM nutrition WHERE id = $1 RETURNING *;
