UPDATE nutrition
SET calories = $2, carbs = $3, fats = $4, proteins = $5
WHERE recipe_id = $1
RETURNING *;
