UPDATE plan_item
SET note = $5
WHERE week_id = $1 AND week_day_id = $2 AND meal_id = $3 AND recipe_id = $4
RETURNING *;
