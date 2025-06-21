INSERT INTO plan_item (week_id, week_day_id, meal_id, recipe_id, note)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;
