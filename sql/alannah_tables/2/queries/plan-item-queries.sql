-- CREATE
INSERT INTO plan_item (week_id, week_day_id, meal_id, recipe_id, note)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- READ (by PK)
SELECT * FROM plan_item WHERE week_id = $1 AND week_day_id = $2 AND meal_id = $3 AND recipe_id = $4;

-- UPDATE (by PK)
UPDATE plan_item
SET note = $5
WHERE week_id = $1 AND week_day_id = $2 AND meal_id = $3 AND recipe_id = $4
RETURNING *;

-- DELETE (by PK)
DELETE FROM plan_item WHERE week_id = $1 AND week_day_id = $2 AND meal_id = $3 AND recipe_id = $4 RETURNING *;
